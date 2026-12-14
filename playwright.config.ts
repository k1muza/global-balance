import { defineConfig, devices } from '@playwright/test';

const executablePath = process.env['CHROME_PATH'];
const port = Number(process.env['PORT'] ?? 4321);
const baseURL = process.env['BASE_URL'] ?? `http://localhost:${port}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 3,
  reporter: [['list']],
  use: {
    baseURL,
    ...(executablePath ? { launchOptions: { executablePath } } : {}),
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npx next start --port ${port}`,
    url: baseURL,
    reuseExistingServer: true,
  },
});
