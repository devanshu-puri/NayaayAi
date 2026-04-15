import { Router, Request, Response } from 'express';
import { checkConstitutionalRights } from '../ai/rights-checker';
import { authenticate } from '../middleware/auth';

const rightsRouter = Router();

rightsRouter.post('/check', authenticate, async (req: Request, res: Response) => {
    try {
        const { situation, language } = req.body;
        const result = await checkConstitutionalRights(situation, language || 'en-IN');
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Rights check failed' });
    }
});

export default rightsRouter;
