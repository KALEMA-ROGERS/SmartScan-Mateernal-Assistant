import express from 'express';
import cors from 'cors';
import prisma from './db';
import authRouter from './routes/auth';
import patientsRouter from './routes/patients';

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', ts: new Date() }));

app.use('/api/auth', authRouter);
app.use('/api/patients', patientsRouter);

// Basic seed on startup (creates default users if none exists)
async function ensureSeed() {
  const count = await prisma.user.count();
  if (count === 0) {
    await prisma.user.createMany({
      data: [
        { username: 'admin', password: 'admin123', role: 'admin' },
        { username: 'clinician', password: 'clinician123', role: 'clinician' },
      ],
    });
    console.log('Seeded default users');
  }
}

app.listen(PORT, async () => {
  console.log(`SmartScan server listening on http://localhost:${PORT}`);
  try {
    await ensureSeed();
  } catch (err) {
    console.error('Seed error', err);
  }
});
