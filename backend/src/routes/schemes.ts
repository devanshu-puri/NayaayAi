import { Router, Request, Response } from 'express';
import { prisma } from '../config/database';
import { authenticate } from '../middleware/auth';

const schemesRouter = Router();

schemesRouter.get('/', authenticate, async (req: Request, res: Response) => {
    try {
        const { category, state } = req.query;
        const where: any = { is_active: true };
        if (category) where.category = category;
        if (state) where.state = state;
        
        const schemes = await prisma.government_schemes.findMany({ where });
        res.json(schemes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch schemes' });
    }
});

export default schemesRouter;
