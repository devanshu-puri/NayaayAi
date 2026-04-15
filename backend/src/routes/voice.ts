import { Router, Request, Response } from 'express';
import multer from 'multer';
import { handleVoiceQuery } from '../ai/voice-handler';
import { authenticate, AuthRequest } from '../middleware/auth';
import { prisma } from '../config/database';

const voiceRouter = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB

// POST /api/voice
voiceRouter.post('/', authenticate, upload.single('audio'), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { language } = req.body;
    const langCode = language || 'en-IN';
    const audioBuffer = req.file.buffer.toString('base64');
    
    const result = await handleVoiceQuery(audioBuffer, langCode);

    // Optionally save to chat history if sessionId provided
    if (req.body.sessionId) {
      await prisma.chat_history.create({
        data: {
          user_id: req.user.id,
          session_id: req.body.sessionId,
          message: result.transcript,
          response: result.text,
          sources: result.sources || {},
          language: langCode,
          intent: 'voice_legal_query'
        }
      });
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Voice processing failed' });
  }
});

export default voiceRouter;
