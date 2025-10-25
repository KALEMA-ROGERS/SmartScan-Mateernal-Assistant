import { Router } from 'express';
import prisma from '../db';

const router = Router();

// Create patient
router.post('/', async (req, res) => {
  const { name, dob, number } = req.body;
  const patient = await prisma.patient.create({ data: { name, dob: dob ? new Date(dob) : undefined, number } });
  res.status(201).json(patient);
});

// List patients
router.get('/', async (_req, res) => {
  const patients = await prisma.patient.findMany({ include: { scans: true } });
  res.json(patients);
});

// Get patient
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const patient = await prisma.patient.findUnique({ where: { id }, include: { scans: true } });
  if (!patient) return res.status(404).json({ error: 'Not found' });
  res.json(patient);
});

export default router;
