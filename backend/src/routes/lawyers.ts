import { Router, Request, Response } from 'express';
import { prisma } from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const lawyersRouter = Router();

// List all lawyers
lawyersRouter.get('/', async (req: Request, res: Response) => {
    try {
        const lawyers = await prisma.lawyers.findMany({
            include: { user: { select: { name: true, email: true, phone: true } } }
        });
        res.json(lawyers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch lawyers' });
    }
});

// Single lawyer
lawyersRouter.get('/:id', async (req: Request, res: Response) => {
    try {
        const lawyer = await prisma.lawyers.findUnique({
            where: { id: req.params.id },
            include: { 
                user: { select: { name: true, email: true } },
                lawyer_reviews: true 
            }
        });
        if (!lawyer) return res.status(404).json({ error: 'Lawyer not found' });
        res.json(lawyer);
    } catch (error) {
        res.status(500).json({ error: 'Fetch failed' });
    }
});

// Post review
lawyersRouter.post('/review', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
        const { lawyer_id, case_id, rating, comment } = req.body;
        
        const review = await prisma.lawyer_reviews.create({
            data: {
                user_id: req.user.id,
                lawyer_id,
                case_id,
                rating,
                comment
            }
        });
        
        // Trigger rating recalculation (simple async)
        prisma.lawyer_reviews.aggregate({
            where: { lawyer_id },
            _avg: { rating: true },
            _count: true
        }).then(agg => {
            if(agg._avg.rating) {
                prisma.lawyers.update({
                    where: { id: lawyer_id },
                    data: { rating: agg._avg.rating, total_reviews: agg._count }
                }).catch(e=>console.error('Failed to update avg rating',e));
            }
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ error: 'Review failed' });
    }
});

// Verify lawyer (admin only hypothetically)
lawyersRouter.post('/verify', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin only' });
        }
        const { lawyer_id } = req.body;
        const updated = await prisma.lawyers.update({
            where: { id: lawyer_id },
            data: { verified: true }
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Verify failed' });
    }
});

export default lawyersRouter;
