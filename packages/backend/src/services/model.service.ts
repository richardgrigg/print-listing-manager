import { PrismaClient } from '@prisma/client';
import { CreateModelDto } from '../types';

export class ModelService {
  constructor(private readonly db: PrismaClient) {}

  async findAll() {
    return this.db.model.findMany({
      include: { stock: true },
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string) {
    return this.db.model.findUnique({
      where: { id },
      include: { stock: true, listings: true, printJobs: true },
    });
  }

  async create(dto: CreateModelDto) {
    return this.db.model.create({
      data: {
        name: dto.name,
        sku: dto.sku,
        description: dto.description,
        stock: { create: { onHand: 0, target: 5 } },
      },
      include: { stock: true },
    });
  }

  async update(id: string, dto: Partial<CreateModelDto>) {
    return this.db.model.update({
      where: { id },
      data: dto,
      include: { stock: true },
    });
  }

  async delete(id: string) {
    return this.db.model.delete({ where: { id } });
  }
}
