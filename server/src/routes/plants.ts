import { Router, Request, Response } from 'express';
import Plant from '../models/Plant';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const plants = await Plant.find().sort({ createdAt: -1 });
    res.json(plants);
  } catch {
    res.status(500).json({ error: 'Failed to fetch plants' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const plant = new Plant({
      name: req.body.name,
      description: req.body.description,
    });
    await plant.save();
    res.status(201).json(plant);
  } catch {
    res.status(400).json({ error: 'Failed to create plant' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await Plant.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch {
    res.status(500).json({ error: 'Failed to delete plant' });
  }
});

export default router;
