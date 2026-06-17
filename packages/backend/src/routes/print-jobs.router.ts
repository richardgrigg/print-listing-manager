import { Router, Request, Response } from 'express';
import { PrintJobService } from '../services/print-job.service';
import { prisma } from '../db/client';

const router = Router();
const service = new PrintJobService(prisma);

router.get('/', async (_req: Request, res: Response) => {
  const jobs = await service.findAll();
  res.json({ data: jobs });
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const job = await service.create(req.body);
    res.status(201).json({ data: job });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.post('/generate-suggested', async (_req: Request, res: Response) => {
  try {
    const jobs = await service.generateSuggestedJobs();
    res.status(201).json({ data: jobs, message: `${jobs.length} suggested job(s) created` });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.patch('/:id/status', async (req: Request, res: Response) => {
  try {
    const job = await service.updateStatus(req.params.id, req.body);
    res.json({ data: job });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.post('/:id/confirm', async (req: Request, res: Response) => {
  try {
    const job = await service.confirmSuggestedJob(req.params.id);
    res.json({ data: job });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

export default router;
