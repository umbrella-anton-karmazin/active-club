import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const envDir = resolveEnvDir();
  const env = loadEnv(mode, envDir, '');

  return {
    plugins: [react()],
    envDir,
    server: {
      port: resolvePort(env),
    },
  };
});

function resolvePort(env: Record<string, string>) {
  const rawPort = env.WEB_PORT;
  const port = rawPort ? Number(rawPort) : NaN;

  if (!port) {
    throw new Error('WEB_PORT is required');
  }

  return port;
}

function resolveEnvDir() {
  const root = process.env.INIT_CWD ?? process.cwd();
  return path.resolve(root);
}
