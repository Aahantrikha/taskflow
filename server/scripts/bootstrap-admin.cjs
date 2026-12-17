const { PrismaClient, Prisma } = require('@prisma/client');

async function bootstrapAdmin(prisma, email) {
  if (typeof email !== 'string' || !email.trim()) {
    throw new Error('Pass the email of an existing signup account');
  }

  return prisma.$transaction(async tx => {
    const existingAdmins = await tx.user.count({ where: { role: 'admin' } });
    if (existingAdmins) throw new Error('An admin already exists; no account was changed');

    const user = await tx.user.findUnique({ where: { email: email.trim() } });
    if (!user) throw new Error('Account not found; sign up through the app first');

    return tx.user.update({
      where: { id: user.id },
      data: { role: 'admin' },
      select: { id: true, email: true, role: true },
    });
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}

if (require.main === module) {
  const email = process.argv[2];
  if (!email || process.argv.length !== 3) {
    console.error('Usage: npm run db:bootstrap-admin -- <existing-account-email>');
    process.exit(1);
  }
  const prisma = new PrismaClient();
  bootstrapAdmin(prisma, email)
    .then(user => console.log(`Promoted ${user.email} to admin`))
    .catch(error => { console.error(error.message); process.exitCode = 1; })
    .finally(() => prisma.$disconnect());
}

module.exports = { bootstrapAdmin };
