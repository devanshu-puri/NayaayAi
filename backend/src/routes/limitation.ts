import { Router, Request, Response } from 'express';
import { calculateLimitation } from '../utils/limitation';
import { authenticate } from '../middleware/auth';

const limitationRouter = Router();

limitationRouter.post('/calculate', authenticate, (req: Request, res: Response) => {
    try {
        const { case_type, date_of_cause_of_action } = req.body;
        const result = calculateLimitation(case_type, new Date(date_of_cause_of_action));
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Calculation failed' });
    }
});

export default limitationRouter;
