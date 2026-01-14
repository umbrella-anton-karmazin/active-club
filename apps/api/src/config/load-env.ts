import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

const envFiles = ['.env', '.env.development', '.env.local'];

export function loadEnv() {
  const root = process.env.INIT_CWD ?? process.cwd();

  for (const file of envFiles) {
    const fullPath = path.resolve(root, file);

    if (fs.existsSync(fullPath)) {
      dotenv.config({ path: fullPath, override: true });
    }
  }

  if (!process.env.DATABASE_URL) {
    const host = process.env.DB_HOST;
    const port = process.env.DB_PORT ?? '5432';
    const name = process.env.DB_NAME;
    const user = process.env.DB_USER;
    const password = process.env.DB_PASSWORD;

    if (host && name && user && password) {
      process.env.DATABASE_URL = `postgresql://${user}:${password}@${host}:${port}/${name}`;
    }
  }
}
