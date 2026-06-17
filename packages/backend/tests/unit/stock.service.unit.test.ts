import { StockService } from '../../src/services/stock.service';

const mockPrisma = {
  stockLevel: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
  },
} as any;

const service = new StockService(mockPrisma);

beforeEach(() => jest.clearAllMocks());

describe('StockService.getBelowTarget', () => {
  it('returns only models where onHand < target', async () => {
    mockPrisma.stockLevel.findMany.mockResolvedValue([
      { modelId: 'a', onHand: 2, target: 5, model: { name: 'A' } },
      { modelId: 'b', onHand: 5, target: 5, model: { name: 'B' } },
      { modelId: 'c', onHand: 0, target: 5, model: { name: 'C' } },
    ]);

    const result = await service.getBelowTarget();

    expect(result).toHaveLength(2);
    expect(result.map((r) => r.modelId)).toEqual(['a', 'c']);
  });

  it('returns empty array when all stock is at target', async () => {
    mockPrisma.stockLevel.findMany.mockResolvedValue([
      { modelId: 'a', onHand: 5, target: 5 },
    ]);
    const result = await service.getBelowTarget();
    expect(result).toHaveLength(0);
  });
});

describe('StockService.decrement', () => {
  it('throws when decrement would result in negative stock', async () => {
    mockPrisma.stockLevel.findUnique.mockResolvedValue({ onHand: 2 });
    await expect(service.decrement('model-1', 5)).rejects.toThrow(
      'Insufficient stock'
    );
  });

  it('decrements when sufficient stock exists', async () => {
    mockPrisma.stockLevel.findUnique.mockResolvedValue({ onHand: 5 });
    mockPrisma.stockLevel.update.mockResolvedValue({ onHand: 3 });

    const result = await service.decrement('model-1', 2);

    expect(mockPrisma.stockLevel.update).toHaveBeenCalledWith({
      where: { modelId: 'model-1' },
      data: { onHand: { decrement: 2 } },
    });
    expect(result.onHand).toBe(3);
  });
});
