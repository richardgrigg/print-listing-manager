import { Router, Request, Response } from 'express';
import { ListingService } from '../services/listing.service';
import { prisma } from '../db/client';

const router = Router();
const service = new ListingService(prisma);

router.get('/', async (_req: Request, res: Response) => {
  const listings = await service.findAll();
  res.json({ data: listings });
});

router.get('/:id', async (req: Request, res: Response) => {
  const listing = await service.findById(req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  return res.json({ data: listing });
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const listing = await service.create(req.body);
    res.status(201).json({ data: listing });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.patch('/:id', async (req: Request, res: Response) => {
  try {
    const listing = await service.update(req.params.id, req.body);
    res.json({ data: listing });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.post('/:id/publish', async (req: Request, res: Response) => {
  try {
    const { externalUrl } = req.body as { externalUrl: string };
    const listing = await service.publish(req.params.id, externalUrl ?? '');
    res.json({ data: listing });
  } catch (err: unknown) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.post('/:id/archive', async (req: Request, res: Response) => {
  try {
    const listing = await service.archive(req.params.id);
    res.json({ data: listing });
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
