import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../utils/auth/login-page';
interface BaseFixtures {
  loginPage: LoginPage;
}

export const test = base.extend<BaseFixtures>({
  page: async ({ page }, use) => {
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

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
    await page.close();
  },
  
});