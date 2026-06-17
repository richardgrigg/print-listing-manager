import { Router, Request, Response } from 'express';
import { ModelService } from '../services/model.service';
import { prisma } from '../db/client';

const router = Router();
const service = new ModelService(prisma);

router.get('/', async (_req: Request, res: Response) => {
  const models = await service.findAll();
  res.json({ data: models });
});

router.get('/:id', async (req: Request, res: Response) => {
  const model = await service.findById(req.params.id);
  if (!model) return res.status(404).json({ error: 'Model not found' });
  return res.json({ data: model });
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const model = await service.create(req.body);
    res.status(201).json({ data: model });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.patch('/:id', async (req: Request, res: Response) => {
  try {
    const model = await service.update(req.params.id, req.body);
    res.json({ data: model });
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
