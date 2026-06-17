import { PrismaClient } from '@prisma/client';

export class StockService {
  constructor(private readonly db: PrismaClient) {}

  async getAll() {
    return this.db.stockLevel.findMany({
      include: { model: true },
      orderBy: { model: { name: 'asc' } },
    });
  }

  async getByModelId(modelId: string) {
    return this.db.stockLevel.findUnique({
      where: { modelId },
      include: { model: true },
    });
  }

  async setTarget(modelId: string, target: number) {
    return this.db.stockLevel.update({
      where: { modelId },
      data: { target },
    });
  }

  async increment(modelId: string, quantity: number) {
    return this.db.stockLevel.update({
      where: { modelId },
      data: { onHand: { increment: quantity } },
    });
  }

  async decrement(modelId: string, quantity: number) {
    const current = await this.db.stockLevel.findUnique({ where: { modelId } });
    if (!current) throw new Error(`No stock record for model ${modelId}`);
    if (current.onHand - quantity < 0) {
      throw new Error('Insufficient stock: would result in negative on-hand quantity');
    }
    return this.db.stockLevel.update({
      where: { modelId },
      data: { onHand: { decrement: quantity } },
    });
  }

  async getBelowTarget() {
    const levels = await this.db.stockLevel.findMany({ include: { model: true } });
    return levels.filter((s) => s.onHand < s.target);
  }
}
