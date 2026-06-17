import fs from 'fs';
import path from 'path';

const TEST_DB = path.resolve(__dirname, '../../prisma/test.db');

module.exports = async () => {
  if (fs.existsSync(TEST_DB)) fs.unlinkSync(TEST_DB);
  const journal = `${TEST_DB}-journal`;
  if (fs.existsSync(journal)) fs.unlinkSync(journal);
};
