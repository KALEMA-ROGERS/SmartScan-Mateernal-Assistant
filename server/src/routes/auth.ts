import { Router } from 'express';
import prisma from '../db';

const router = Router();

// Simple login endpoint (for demo/testing only)
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });

  // In a real app, hash passwords and use proper auth
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user || user.password !== password) return res.status(401).json({ error: 'Invalid credentials' });

  // Return a simple session-like object (replace with JWT in production)
  return res.json({ id: user.id, username: user.username, role: user.role });
});

export default router;
