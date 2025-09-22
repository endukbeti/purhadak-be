import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'super@purhadak.com';
  const password = 'Purhadak#2025';
  const hash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: {
      password: hash,
      role: 'SUPERUSER',
      status: 'ACTIVE',
    },
    create: {
      email,
      password: hash,
      role: 'SUPERUSER',
      status: 'ACTIVE',
    },
  });

  console.log('✅ Seeded superuser:', email);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
