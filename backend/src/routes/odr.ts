import { Router, Request, Response } from 'express';
import { prisma } from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';
import { ChatAnthropic } from '@langchain/anthropic';
import dotenv from 'dotenv';
dotenv.config();

const odrRouter = Router();

odrRouter.post('/initiate', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
        const { claim_amount, claim_type, plaintiff_statement, defendant_id } = req.body;
        
        const odrCase = await prisma.odr_cases.create({
            data: {
                plaintiff_id: req.user.id,
                defendant_id,
                claim_amount,
                claim_type,
                plaintiff_statement,
                status: 'initiated'
            }
        });
        res.status(201).json(odrCase);
    } catch (error) {
        res.status(500).json({ error: 'Failed to initiate ODR' });
    }
});

odrRouter.post('/respond', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        const { odr_id, defendant_statement } = req.body;
        const updated = await prisma.odr_cases.update({
            where: { id: odr_id },
            data: { defendant_statement, status: 'responded' }
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Failed to respond' });
    }
});

odrRouter.post('/generate-award', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        const { odr_id } = req.body;
        const odrCase = await prisma.odr_cases.findUnique({ where: { id: odr_id } });
        if (!odrCase) return res.status(404).json({ error: 'ODR case not found' });

        const chat = new ChatAnthropic({
          anthropicApiKey: process.env.ANTHROPIC_API_KEY,
          modelName: "claude-sonnet-4-20250514",
        });

        const prompt = `Act as an impartial AI Arbitrator for this dispute.
Claim Type: ${odrCase.claim_type}
Claim Amount: ${odrCase.claim_amount}
Plaintiff Statement: ${odrCase.plaintiff_statement}
Defendant Statement: ${odrCase.defendant_statement}

Output JSON:
{
  "outcome": "plaintiff_favored | defendant_favored | neutral_settlement",
  "reasoning": "...",
  "recommended_award": <number>
}`;

        const response = await chat.invoke([
            ["system", "You are an AI Arbitrator."],
            ["human", prompt]
        ]);
        
        let aiDecisionStr = response.content.toString();
        if(aiDecisionStr.includes("```json")) aiDecisionStr = aiDecisionStr.split("```json")[1].split("```")[0];

        const aiDecision = JSON.parse(aiDecisionStr.trim());

        const updated = await prisma.odr_cases.update({
            where: { id: odr_id },
            data: {
                ai_decision: aiDecision,
                status: 'award_generated',
                final_outcome: aiDecision.outcome,
                final_award: aiDecision.recommended_award
            }
        });

        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Arbitration failed' });
    }
});

export default odrRouter;
