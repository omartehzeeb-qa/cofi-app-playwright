import { test as base, Browser, BrowserContext, Page } from '@playwright/test';
import { FacDashboardPage } from '../pages/fac/fac-dashboard-page';

interface FacFixtures {
  facContext: BrowserContext;
  facPage: Page;
  facDashboardPage: FacDashboardPage;
}

export const test = base.extend<FacFixtures>({
  facContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'tests/utils/auth/.auth/asc.json'
    });
    await use(context);
    await context.close();
  },

  facPage: async ({ facContext }, use) => {
    const page = await facContext.newPage();
    const originalGoto = page.goto.bind(page);
    page.goto = async (url) => {
      return originalGoto(url, { waitUntil: 'commit' });
    };

    await page.goto('/');

    const originalWaitForURL = page.waitForURL.bind(page);
    page.waitForURL = async (url) => {
      return originalWaitForURL(url, { waitUntil: 'commit'});
    };
    await use(page);
    await page.close();
  },

  facDashboardPage: async ({ facPage }, use) => {
    const dashboardPage = new FacDashboardPage(facPage);
    await use(dashboardPage);
    await dashboardPage.page.close();
  },
});