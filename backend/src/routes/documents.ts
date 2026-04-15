import { Router, Request, Response } from 'express';
import multer from 'multer';
import { prisma } from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';
import { uploadToIPFS, generateFileHash, registerDocumentOnChain } from '../blockchain/registry';
import { generateDocument } from '../ai/document-generator';

const docRouter = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 } }); // 50MB

// Upload and register to blockchain
docRouter.post('/register', authenticate, upload.single('document'), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file || !req.user) return res.status(400).json({ error: 'File and auth required' });
    const { document_type, case_id } = req.body;

    const fileHash = generateFileHash(req.file.buffer);
    const ipfsHash = await uploadToIPFS(req.file.buffer, req.file.originalname);
    const txHash = await registerDocumentOnChain(fileHash, ipfsHash, document_type || 'generic', {
      fileName: req.file.originalname,
      timestamp: new Date().toISOString()
    });

    const newDoc = await prisma.documents.create({
      data: {
        user_id: req.user.id,
        case_id: case_id || null,
        document_type: document_type || 'generic',
        file_name: req.file.originalname,
        file_size: req.file.size,
        mime_type: req.file.mimetype,
        ipfs_hash: ipfsHash,
        blockchain_hash: fileHash,
        blockchain_tx: txHash,
        is_encrypted: false
      }
    });

    res.status(201).json({ status: 'success', document: newDoc });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Document upload failed' });
  }
});

docRouter.get('/vault', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const docs = await prisma.documents.findMany({ where: { user_id: req.user.id } });
    res.json(docs);
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

docRouter.post('/generate', authenticate, async (req: AuthRequest, res: Response) => {
    try {
        const { templateType, variables } = req.body;
        const markdown = await generateDocument(templateType, variables);
        
        // Return markdown, frontend typically renders and prints to PDF
        res.json({ status: 'success', markdown, templateType });
    } catch(err) {
        console.error(err);
        res.status(500).json({error: 'Generation failed'});
    }
});

export default docRouter;
