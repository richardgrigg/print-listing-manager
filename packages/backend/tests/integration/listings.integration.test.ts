import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import app from '../../src/app';

const prisma = new PrismaClient();

let modelId: string;

beforeAll(async () => {
  const model = await prisma.model.create({
    data: {
      name: 'Test Bracket',
      sku: 'TEST-001',
      stock: { create: { onHand: 0, target: 5 } },
    },
  });
  modelId = model.id;
});

afterAll(async () => {
  await prisma.listing.deleteMany();
  await prisma.model.deleteMany();
  await prisma.$disconnect();
});

describe('GET /api/listings', () => {
  it('returns 200 with empty array when no listings', async () => {
    const res = await request(app).get('/api/listings');
    expect(res.status).toBe(200);
    expect(res.body.data).toBeInstanceOf(Array);
  });
});

describe('POST /api/listings', () => {
  it('creates a draft listing', async () => {
    const res = await request(app)
      .post('/api/listings')
      .send({
        modelId,
        title: 'Voron Bracket',
        description: 'A sturdy bracket',
        price: 4.99,
        category: '3D Printer Parts',
        tags: ['voron', 'bracket'],
        platform: 'Both',
      });

    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe('Draft');
    expect(res.body.data.title).toBe('Voron Bracket');
  });

  it('returns 400 when required fields are missing', async () => {
    const res = await request(app).post('/api/listings').send({ title: 'No model' });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/listings/:id/publish', () => {
  it('marks listing as Published', async () => {
    const created = await request(app)
      .post('/api/listings')
      .send({
        modelId,
        title: 'To Publish',
        description: 'desc',
        price: 5.0,
        category: 'Parts',
      });

    const id = created.body.data.id;
    const res = await request(app)
      .post(`/api/listings/${id}/publish`)
      .send({ externalUrl: 'https://etsy.com/listing/123' });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('Published');
    expect(res.body.data.externalUrl).toBe('https://etsy.com/listing/123');
  });
});
