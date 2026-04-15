import { Router, Request, Response } from 'express';
import { processRAGQuery } from '../ai/rag-engine';
import { prisma } from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';
import { z } from 'zod';
import { validate } from '../middleware/validator';

const chatRouter = Router();

const chatSchema = z.object({
  body: z.object({
    message: z.string().min(1),
    language: z.string().default('en-IN'),
    sessionId: z.string().uuid()
  })
});

// POST /api/chat
chatRouter.post('/', authenticate, validate(chatSchema), async (req: AuthRequest, res: Response) => {
  try {
    const { message, language, sessionId } = req.body;
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const userId = req.user.id;

    const ragResult = await processRAGQuery(message, language);

    // Save history
    await prisma.chat_history.create({
      data: {
        user_id: userId,
        session_id: sessionId,
        message,
        response: ragResult.answer,
        sources: ragResult.sources || {},
        language,
        intent: 'legal_query'
      }
    });

    res.json(ragResult);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to process chat query' });
  }
});

// GET /api/chat/history/:sessionId
chatRouter.get('/history/:sessionId', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const history = await prisma.chat_history.findMany({
      where: { session_id: req.params.sessionId, user_id: req.user.id },
      orderBy: { created_at: 'asc' }
    });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// DELETE /api/chat/history/:sessionId
chatRouter.delete('/history/:sessionId', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    await prisma.chat_history.deleteMany({
      where: { session_id: req.params.sessionId, user_id: req.user.id }
    });
    res.json({ status: 'success' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete history' });
  }
});

export default chatRouter;
