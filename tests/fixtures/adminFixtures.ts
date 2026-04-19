import { test as base, BrowserContext, Page, expect } from '@playwright/test';
import { OmdPracticePage } from '@pages/admin/Omd-Practices/omd-practice-page';
import { AdminBasePage } from '@pages/admin/admin-base-page';

interface AdminFixtures {
  adminContext: BrowserContext;
  adminPage: Page;
  adminOmdPracticeWithPOSettings: OmdPracticePage;
  adminOmdPractices: OmdPracticePage;
  adminBasePage: AdminBasePage;
  
}

export const test = base.extend<AdminFixtures>({
adminContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'tests/utils/auth/.auth/admin.json'
    });
    await use(context);
    await context.close();
  },

  adminPage: async ({ adminContext }, use) => {
    const page = await adminContext.newPage();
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

  adminOmdPractices: async ({ adminPage }, use) => {
    const omdPractices = new OmdPracticePage(adminPage);
    await omdPractices.goToOmdPractices();
    await use(omdPractices);
    await adminPage.close();
  },

  adminOmdPracticeWithPOSettings: async ({ adminOmdPractices }, use) => {
    // ===== SETUP =====
    await adminOmdPractices.selectOmdPracticeAccount();
    await adminOmdPractices.detailsPage.editButton.click();
    
    await adminOmdPractices.detailsPage.changeAccountType('partner_only');
    await adminOmdPractices.settingsTab.enableSavedPaymentToggle();
  
    try {
      await use(adminOmdPractices);
    } finally {
      // ===== CLEANUP =====
      await adminOmdPractices.goToOmdPractices();
      await adminOmdPractices.selectOmdPracticeAccount();
      await adminOmdPractices.detailsPage.editButton.click();
      await adminOmdPractices.detailsPage.changeAccountType('hybrid');
    }
  },
});