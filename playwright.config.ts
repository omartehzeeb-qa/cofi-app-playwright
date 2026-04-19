import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import path from 'path';

// Load environment variables
config({ path: path.resolve(__dirname, '.env') });

// Auth state paths
export const AUTH_STATES = {
  OMD: path.join(__dirname, 'tests/utils/auth/.auth/omd.json'),
  omdNew: path.join(__dirname, 'tests/utils/auth/.auth/omdNew.json'),
  OD: path.join(__dirname, 'tests/utils/auth/.auth/od.json'),
  ASC: path.join(__dirname, 'tests/utils/auth/.auth/asc.json'),
  ANES: path.join(__dirname, 'tests/utils/auth/.auth/anes.json'),
  ADMIN: path.join(__dirname, 'tests/utils/auth/.auth/admin.json'),
  CORP: path.join(__dirname, 'tests/utils/auth/.auth/corp.json')
};

const COMMON_CONFIG = {
  ...devices['Desktop Chrome'],
  channel: 'chrome' as const,
  viewport: { width: 1440, height: 900 },
  launchOptions: {
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--disable-gpu',
      '--disable-web-security',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--disable-features=TranslateUI,BlinkGenPropertyTrees',
      '--memory-pressure-off',
      '--max_old_space_size=4096'
    ]
  }
};

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 30_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 3 : undefined,
  reporter: process.env.CI ? 'blob' : 'html',

  use: {
    screenshot: {
      mode: 'on' as const,
      fullPage: true
    },
    
    video: 'on' as const,

    baseURL: process.env.BASE_URL || 
         (process.env.STAGING === '1' 
           ? 'https://staging.cofimd.com'
           : process.env.QA === '1' 
             ? 'https://qa.cofimd.com'
             : 'http://localhost:3000'),
      
    testIdAttribute: 'data-id',
    trace: 'on-first-retry' as const,
  },

  projects: [
    {
      name: 'auth-setup',
      testMatch: '**/auth/auth.setup.ts',
      use: { ...COMMON_CONFIG }
    },

    {
      name: 'omd-pre-tests',
      testMatch: '**/specs/omd/omd-pre-tests/**/*.spec.ts',
      use: { ...COMMON_CONFIG  }
    },

    {
      name: 'omd-invoice-tests',
      testMatch: '**/specs/omd/invoices/invoicing.spec.ts',
      // dependencies: ['omd-pre-tests'],
      use: { ...COMMON_CONFIG },
    },

    {
      name: 'omd-other-tests',
      testMatch: '**/specs/omd/others/**/*spec.ts',
      use: { ...COMMON_CONFIG }
    },    

    {
      name: 'optometrist-tests',
      testMatch: '**/specs/optometrist/**/*spec.ts',
      use: { ...COMMON_CONFIG }
    },

    {
      name: 'facility-tests',
      testMatch: '**/specs/facility/**/*spec.ts',
      use: { ...COMMON_CONFIG }
    },

    {
      name: 'anes-tests',
      testMatch: '**/specs/anes/**/*spec.ts',
      use: { ...COMMON_CONFIG }
    },
  ],
});