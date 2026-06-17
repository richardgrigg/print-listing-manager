import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const model = await prisma.model.upsert({
    where: { sku: 'VOC-BRACKET-001' },
    update: {},
    create: {
      name: 'Voron Cable Bracket',
      sku: 'VOC-BRACKET-001',
      description: 'Cable management bracket for Voron 2.4',
      stock: { create: { onHand: 0, target: 5 } },
    },
  });

  await prisma.listing.upsert({
    where: { id: 'seed-listing-001' },
    update: {},
    create: {
      id: 'seed-listing-001',
      modelId: model.id,
      title: 'Voron 2.4 Cable Management Bracket – 3D Printed in ABS',
      description:
        'Precision-printed cable management bracket for the Voron 2.4 3D printer. Printed in ABS on a Voron printer for maximum strength and heat resistance.',
      price: 4.99,
      currency: 'GBP',
      category: '3D Printer Parts',
      tags: JSON.stringify(['voron', '3d printing', 'cable management', 'ABS']),
      status: 'Draft',
      platform: 'Both',
    },
  });

  console.log('Seed complete');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
