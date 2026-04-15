import { Router, Request, Response } from 'express';
import { prisma } from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';
import { recordEmergencyIncidentOnChain } from '../blockchain/registry';
import { randomBytes } from 'crypto';

const emergencyRouter = Router();

// Record incident (sends to polygon too)
emergencyRouter.post('/record', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
        const { incident_type, location, description, evidence_ipfs } = req.body;
        
        // Generate a random incident hash
        const incidentHash = '0x' + randomBytes(32).toString('hex');
        
        const txHash = await recordEmergencyIncidentOnChain(
            incidentHash,
            incident_type || 'general_emergency',
            evidence_ipfs || []
        );

        const incident = await prisma.emergency_incidents.create({
            data: {
                user_id: req.user.id,
                incident_type,
                incident_timestamp: new Date(),
                location,
                description,
                evidence_ipfs,
                blockchain_hash: incidentHash,
                blockchain_tx: txHash,
                status: 'recorded'
            }
        });

        res.status(201).json({ status: 'success', incident });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to record emergency' });
    }
});

// List incidents
emergencyRouter.get('/', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
        const incidents = await prisma.emergency_incidents.findMany({
            where: { user_id: req.user.id },
            orderBy: { incident_timestamp: 'desc' }
        });
        res.json(incidents);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch' });
    }
});

// Mark FIR
emergencyRouter.post('/mark-fir', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        const { incident_id, fir_number, police_station } = req.body;
        const updated = await prisma.emergency_incidents.update({
            where: { id: incident_id },
            data: { fir_generated: true, fir_number, police_station, status: 'fir_filed' }
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Update failed' });
    }
});

export default emergencyRouter;
