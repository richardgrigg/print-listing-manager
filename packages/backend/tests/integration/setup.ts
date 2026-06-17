import { execSync } from 'child_process';
import path from 'path';

const TEST_DB = path.resolve(__dirname, '../../prisma/test.db');

module.exports = async () => {
  process.env.DATABASE_URL = `file:${TEST_DB}`;
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: `file:${TEST_DB}` },
    stdio: 'inherit',
  });
};
