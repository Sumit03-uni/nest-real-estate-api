import { PrismaClient, Role, PropertyStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@example.com',
      password,
      role: Role.ADMIN,
    },
  });

  await prisma.property.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Modern Vancouver Condo',
        address: '100 Main St',
        city: 'Vancouver',
        price: 799000,
        bedrooms: 2,
        bathrooms: 2,
        livingArea: 860,
        latitude: 49.2827,
        longitude: -123.1207,
        status: PropertyStatus.ACTIVE,
      },
      {
        title: 'Surrey Family Home',
        address: '200 King Rd',
        city: 'Surrey',
        price: 1199000,
        bedrooms: 4,
        bathrooms: 3,
        livingArea: 2200,
        latitude: 49.1913,
        longitude: -122.849,
        status: PropertyStatus.ACTIVE,
      },
      {
        title: 'Sold Burnaby Townhouse',
        address: '50 Lake Ave',
        city: 'Burnaby',
        price: 980000,
        bedrooms: 3,
        bathrooms: 2.5,
        livingArea: 1450,
        latitude: 49.2488,
        longitude: -122.9805,
        status: PropertyStatus.SOLD,
        soldDate: new Date('2025-01-10'),
      },
    ],
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
