const test = require('node:test');
const assert = require('node:assert/strict');
const { bootstrapAdmin } = require('./bootstrap-admin.cjs');

function fakePrisma(adminCount, user) {
  let updated = false;
  const tx = { user: {
    count: async () => adminCount,
    findUnique: async () => user,
    update: async ({ data }) => { updated = true; return { ...user, ...data }; },
  } };
  return {
    get updated() { return updated; },
    $transaction: (callback, options) => {
      assert.equal(options.isolationLevel, 'Serializable');
      return callback(tx);
    },
  };
}

test('promotes only a selected existing account in a fresh database', async () => {
  const db = fakePrisma(0, { id: 'owner-id', email: 'owner@example.com', role: 'tasker' });
  const user = await bootstrapAdmin(db, 'owner@example.com');
  assert.equal(user.role, 'admin');
  assert.equal(db.updated, true);
});

test('refuses to change an account when an admin already exists', async () => {
  const db = fakePrisma(1, { id: 'owner-id', email: 'owner@example.com', role: 'tasker' });
  await assert.rejects(bootstrapAdmin(db, 'owner@example.com'), /admin already exists/);
  assert.equal(db.updated, false);
});

test('refuses a missing account', async () => {
  const db = fakePrisma(0, null);
  await assert.rejects(bootstrapAdmin(db, 'missing@example.com'), /Account not found/);
  assert.equal(db.updated, false);
});
