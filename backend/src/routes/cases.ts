import { Router, Request, Response } from 'express';
import { prisma } from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';
import { calculateLimitation } from '../utils/limitation';
import { z } from 'zod';
import { validate } from '../middleware/validator';

const casesRouter = Router();

const createCaseSchema = z.object({
  body: z.object({
    case_type: z.string(),
    title: z.string(),
    description: z.string().optional(),
    court_type: z.string().optional(),
    filing_date: z.string().optional(), // ISODate
    date_of_cause_of_action: z.string() // ISODate
  })
});

// Create case
casesRouter.post('/', authenticate, validate(createCaseSchema), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const { case_type, title, description, court_type, filing_date, date_of_cause_of_action } = req.body;
    
    // Auto-calculate limitation
    const limitationData = calculateLimitation(case_type, new Date(date_of_cause_of_action));
    
    const newCase = await prisma.cases.create({
      data: {
        user_id: req.user.id,
        case_type,
        title,
        description,
        court_type,
        filing_date: filing_date ? new Date(filing_date) : undefined,
        limitation_date: new Date(limitationData.limitation_end_date),
      }
    });

    res.status(201).json({ status: 'success', case: newCase, limitation: limitationData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create case' });
  }
});

// Get cases logic
casesRouter.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const casesList = await prisma.cases.findMany({
      where: { user_id: req.user.id }
    });
    res.json(casesList);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cases' });
  }
});

casesRouter.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const caseItem = await prisma.cases.findFirst({
      where: { id: req.params.id, user_id: req.user.id },
      include: { documents: true }
    });
    if (!caseItem) return res.status(404).json({ error: 'Case not found' });
    res.json(caseItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch case' });
  }
});

casesRouter.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
      await prisma.cases.deleteMany({
        where: { id: req.params.id, user_id: req.user.id }
      });
      res.json({ status: 'success' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete case' });
    }
});

export default casesRouter;
