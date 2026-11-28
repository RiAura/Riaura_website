import { execSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function repositoryName() {
  const fromActions = process.env.GITHUB_REPOSITORY?.split('/')[1];
  if (fromActions) return fromActions;
  try {
    const url = execSync('git config --get remote.origin.url', { encoding: 'utf8' }).trim();
    return url.match(/[:/]([^/:]+?)(?:\.git)?$/)?.[1] ?? '';
  } catch {
    return '';
  }
}

function siteBase() {
  if (process.env.GITHUB_PAGES !== 'true') return '/';
  const repo = repositoryName();
  if (!repo || repo.endsWith('.github.io')) return '/';
  return `/${repo}/`;
}

export default defineConfig({
  base: siteBase(),
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    open: false,
    host: true,
  },
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 1500,
  }
});
