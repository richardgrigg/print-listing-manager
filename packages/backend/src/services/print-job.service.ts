import { PrismaClient } from '@prisma/client';
import { CreatePrintJobDto, UpdatePrintJobDto } from '../types';
import { StockService } from './stock.service';

export class PrintJobService {
  private readonly stockService: StockService;

  constructor(private readonly db: PrismaClient) {
    this.stockService = new StockService(db);
  }

  async findAll() {
    return this.db.printJob.findMany({
      include: { model: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByModel(modelId: string) {
    return this.db.printJob.findMany({
      where: { modelId },
      include: { model: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: CreatePrintJobDto) {
    return this.db.printJob.create({
      data: {
        modelId: dto.modelId,
        quantity: dto.quantity,
        status: dto.status ?? 'Queued',
      },
      include: { model: true },
    });
  }

  async updateStatus(id: string, dto: UpdatePrintJobDto) {
    const job = await this.db.printJob.findUnique({ where: { id } });
    if (!job) throw new Error(`PrintJob ${id} not found`);

    const updated = await this.db.printJob.update({
      where: { id },
      data: {
        status: dto.status,
        failureNote: dto.failureNote,
        completedAt: dto.status === 'Complete' ? new Date() : undefined,
      },
      include: { model: true },
    });

    if (dto.status === 'Complete') {
      await this.stockService.increment(job.modelId, job.quantity);
    }

    return updated;
  }

  async generateSuggestedJobs() {
    const belowTarget = await this.stockService.getBelowTarget();
    const created = [];

    for (const stockLevel of belowTarget) {
      const needed = stockLevel.target - stockLevel.onHand;
      const job = await this.create({
        modelId: stockLevel.modelId,
        quantity: needed,
        status: 'Suggested',
      });
      created.push(job);
    }

    return created;
  }

  async confirmSuggestedJob(id: string) {
    return this.db.printJob.update({
      where: { id },
      data: { status: 'Queued' },
    });
  }

  async delete(id: string) {
    return this.db.printJob.delete({ where: { id } });
  }
}
