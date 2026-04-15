import { Router, Request, Response } from 'express';
import { predictCaseOutcome } from '../ai/case-predictor';
import { authenticate } from '../middleware/auth';
import { z } from 'zod';
import { validate } from '../middleware/validator';

const predictRouter = Router();

const predictSchema = z.object({
  body: z.object({
    case_type: z.string(),
    acts: z.array(z.string()),
    facts: z.string(),
    court_level: z.string(),
    defendant_type: z.string(),
    state: z.string()
  })
});

predictRouter.post('/', authenticate, validate(predictSchema), async (req: Request, res: Response) => {
  try {
    const outcome = await predictCaseOutcome(req.body);
    res.json(outcome);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Case prediction failed' });
  }
});

export default predictRouter;
