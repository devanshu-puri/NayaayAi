import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { validate } from '../middleware/validator';
import { authenticate, AuthRequest } from '../middleware/auth';
import { prisma } from '../config/database';

const authRouter = Router();

const registerSchema = z.object({
  body: z.object({
    name: z.string(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    password: z.string().min(6),
    preferred_language: z.string().default('en')
  })
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email().optional(),
    phone: z.string().optional(),
    password: z.string()
  })
});

authRouter.post('/register', validate(registerSchema), async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password, preferred_language } = req.body;
    
    // Hash password (12 rounds)
    const salt = await bcrypt.genSalt(12);
    const password_hash = await bcrypt.hash(password, salt);

    const user = await prisma.users.create({
      data: { name, email, phone, password_hash, preferred_language }
    });

    res.status(201).json({ status: 'success', user: { id: user.id, name: user.name } });
  } catch (error) {
    res.status(400).json({ error: 'Registration failed' });
  }
});

authRouter.post('/login', validate(loginSchema), async (req: Request, res: Response) => {
  try {
    const { email, phone, password } = req.body;
    const user = await prisma.users.findFirst({
      where: { OR: [{ email: email || '' }, { phone: phone || '' }] }
    });

    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '24h' }
    );

    await prisma.users.update({ where: { id: user.id }, data: { last_login: new Date() } });

    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

authRouter.post('/refresh', authenticate, (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const token = jwt.sign(
    { id: req.user.id, role: req.user.role },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '24h' }
  );
  res.json({ token });
});

authRouter.get('/me', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    const user = await prisma.users.findUnique({ where: { id: req.user.id } });
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    const { password_hash, ...safeUser } = user;
    res.json({ user: safeUser });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

authRouter.put('/me', authenticate, async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) {
          return res.status(401).json({ error: 'Unauthorized' });
      }
      const updatedUser = await prisma.users.update({
        where: { id: req.user.id },
        data: req.body
      });
      const { password_hash, ...safeUser } = updatedUser;
      res.json({ user: safeUser });
    } catch (error) {
      res.status(500).json({ error: 'Update failed' });
    }
});

export default authRouter;
