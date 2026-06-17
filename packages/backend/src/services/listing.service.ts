import { PrismaClient } from '@prisma/client';
import { CreateListingDto, UpdateListingDto } from '../types';

export class ListingService {
  constructor(private readonly db: PrismaClient) {}

  async findAll() {
    return this.db.listing.findMany({
      include: { photos: { orderBy: { sortOrder: 'asc' } }, model: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    return this.db.listing.findUnique({
      where: { id },
      include: { photos: { orderBy: { sortOrder: 'asc' } }, model: true },
    });
  }

  async create(dto: CreateListingDto) {
    return this.db.listing.create({
      data: {
        modelId: dto.modelId,
        title: dto.title,
        description: dto.description,
        price: dto.price,
        currency: dto.currency ?? 'GBP',
        category: dto.category,
        tags: JSON.stringify(dto.tags ?? []),
        platform: dto.platform ?? 'Both',
        status: 'Draft',
      },
      include: { photos: true, model: true },
    });
  }

  async update(id: string, dto: UpdateListingDto) {
    const data: Record<string, unknown> = { ...dto };
    if (dto.tags !== undefined) {
      data.tags = JSON.stringify(dto.tags);
    }
    return this.db.listing.update({
      where: { id },
      data,
      include: { photos: true, model: true },
    });
  }

  async publish(id: string, externalUrl: string) {
    return this.db.listing.update({
      where: { id },
      data: { status: 'Published', externalUrl },
    });
  }

  async archive(id: string) {
    return this.db.listing.update({
      where: { id },
      data: { status: 'Archived' },
    });
  }

  async delete(id: string) {
    return this.db.listing.delete({ where: { id } });
  }
}
