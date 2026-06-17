import { Router, Request, Response } from 'express';
import { StockService } from '../services/stock.service';
import { prisma } from '../db/client';

const router = Router();
const service = new StockService(prisma);

router.get('/', async (_req: Request, res: Response) => {
  const levels = await service.getAll();
  res.json({ data: levels });
});

router.get('/below-target', async (_req: Request, res: Response) => {
  const levels = await service.getBelowTarget();
  res.json({ data: levels });
});

router.get('/:modelId', async (req: Request, res: Response) => {
  const level = await service.getByModelId(req.params.modelId);
  if (!level) return res.status(404).json({ error: 'Stock record not found' });
  return res.json({ data: level });
});

router.patch('/:modelId/target', async (req: Request, res: Response) => {
  try {
    const { target } = req.body as { target: number };
    const level = await service.setTarget(req.params.modelId, target);
    res.json({ data: level });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

export default router;
