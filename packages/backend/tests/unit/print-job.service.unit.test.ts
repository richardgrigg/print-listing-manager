import { PrintJobService } from '../../src/services/print-job.service';

const mockPrisma = {
  printJob: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  stockLevel: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
  },
} as any;

const service = new PrintJobService(mockPrisma);

beforeEach(() => jest.clearAllMocks());

describe('PrintJobService.updateStatus', () => {
  it('increments stock when job is marked Complete', async () => {
    mockPrisma.printJob.findUnique.mockResolvedValue({ id: 'j1', modelId: 'm1', quantity: 3 });
    mockPrisma.printJob.update.mockResolvedValue({ id: 'j1', status: 'Complete', model: {} });
    mockPrisma.stockLevel.findUnique.mockResolvedValue({ onHand: 2 });
    mockPrisma.stockLevel.update.mockResolvedValue({ onHand: 5 });

    await service.updateStatus('j1', { status: 'Complete' });

    expect(mockPrisma.stockLevel.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { onHand: { increment: 3 } },
      })
    );
  });

  it('does not touch stock when job fails', async () => {
    mockPrisma.printJob.findUnique.mockResolvedValue({ id: 'j2', modelId: 'm1', quantity: 2 });
    mockPrisma.printJob.update.mockResolvedValue({ id: 'j2', status: 'Failed', model: {} });

    await service.updateStatus('j2', { status: 'Failed', failureNote: 'Layer shift' });

    expect(mockPrisma.stockLevel.update).not.toHaveBeenCalled();
  });

  it('throws when job does not exist', async () => {
    mockPrisma.printJob.findUnique.mockResolvedValue(null);
    await expect(service.updateStatus('missing', { status: 'Complete' })).rejects.toThrow(
      'PrintJob missing not found'
    );
  });
});

describe('PrintJobService.generateSuggestedJobs', () => {
  it('creates one job per below-target model with the shortfall quantity', async () => {
    mockPrisma.stockLevel.findMany.mockResolvedValue([
      { modelId: 'mA', onHand: 2, target: 5, model: { name: 'A' } },
      { modelId: 'mB', onHand: 3, target: 5, model: { name: 'B' } },
    ]);
    mockPrisma.printJob.create.mockImplementation(({ data }: any) =>
      Promise.resolve({ ...data, id: 'new-job', model: {} })
    );

    const jobs = await service.generateSuggestedJobs();

    expect(jobs).toHaveLength(2);
    expect(mockPrisma.printJob.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ modelId: 'mA', quantity: 3 }) })
    );
    expect(mockPrisma.printJob.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ modelId: 'mB', quantity: 2 }) })
    );
  });
});
