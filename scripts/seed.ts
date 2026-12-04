import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Hidden test/admin account (do not change these credentials)
  const hashedPassword = await bcrypt.hash('06lyI#QBPN', 12);
  await prisma.user.upsert({
    where: { email: 'abacus-0a5f7f15@example.com' },
    update: {},
    create: {
      email: 'abacus-0a5f7f15@example.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'Forum',
      role: 'admin',
    },
  });

  console.log('Seed completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
