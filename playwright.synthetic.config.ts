import { defineConfig, devices } from '@playwright/test';
import { fileURLToPath } from 'node:url';
const path = fileURLToPath(new URL('./.synthetic-artifact/public', import.meta.url));
const base = process.env.GITHUB_ACTIONS === 'true' ? '/Akai/' : '/';
export default defineConfig({
  testDir: './e2e', testMatch: ['blog-loading.spec.ts', 'home.spec.ts', 'latest-tools.spec.ts', 'loading-progress.spec.ts', 'pwa-update-feedback.spec.ts', 'sticky-search.spec.ts', 'telemetry-startup.spec.ts', 'tool-detail.spec.ts', 'network-worker-loopback.spec.ts', 'network-status.spec.ts'], workers: 1, timeout: 60000, reporter: 'list',
  use: { baseURL: `http://localhost:4180${base}`, trace: 'off', screenshot: 'only-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: `npx vite preview --outDir ${path} --port 4180 --strictPort`, url: `http://localhost:4180${base}`, reuseExistingServer: false, timeout: 120000 },
});
