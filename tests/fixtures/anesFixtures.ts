import { test as base, Browser, BrowserContext, Page } from '@playwright/test';
import { AnesDashboardPage } from '../pages/anes/anes-dashboard-page';

interface AnesFixtures {
  anesContext: BrowserContext;
  anesPage: Page;
  anesDashboardPage: AnesDashboardPage;
}

const test = base.extend<AnesFixtures>({
  anesContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'tests/utils/auth/.auth/anes.json'
    });
    await use(context);
    await context.close();
  },

  anesPage: async ({ anesContext }, use) => {
    const page = await anesContext.newPage();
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

  anesDashboardPage: async ({ anesPage }, use) => {
    const dashboardPage = new AnesDashboardPage(anesPage);
    await use(dashboardPage);
    await dashboardPage.page.close();
  },
});

export { test };