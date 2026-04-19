import { test as base, Browser, BrowserContext, Page } from '@playwright/test';
import { OptometristDashboardPage } from '../pages/optometrist/optometrist-dashboard-page';
import { FacDashboardPage } from '../pages/fac/fac-dashboard-page';

interface OptometristFixtures {
  optometristContext: BrowserContext;
  optometristPage: Page;
  optometristDashboardPage: OptometristDashboardPage;
  facDashboardPage: FacDashboardPage;
}

export const test = base.extend<OptometristFixtures>({
  optometristContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'tests/utils/auth/.auth/od.json'
    });
    await use(context);
    await context.close();
  },

  optometristPage: async ({ optometristContext }, use) => {
    const page = await optometristContext.newPage();
    await page.goto('/', { waitUntil: 'commit' });
    const originalWaitForURL = page.waitForURL.bind(page);
    page.waitForURL = async (url) => {
      return originalWaitForURL(url, { waitUntil: 'commit'});
    };
    await use(page);
    await page.close();
  },

  optometristDashboardPage: async ({ optometristPage }, use) => {
    const dashboardPage = new OptometristDashboardPage(optometristPage);
    await use(dashboardPage);
    await dashboardPage.page.close();
  },
  facDashboardPage: async ({ optometristPage }, use) => {
    const dashboardPage = new FacDashboardPage(optometristPage);
    await use(dashboardPage);
    await dashboardPage.page.close();
  },
});

export { expect } from '@playwright/test';