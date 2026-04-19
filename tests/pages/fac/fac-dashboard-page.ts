import { Page, Locator, expect } from '@playwright/test';
import { FacBasePage } from '@pages/fac/fac-base-page';
export class FacDashboardPage extends FacBasePage {
  readonly page: Page;
  readonly cardViewScheduledProcedures: Locator;
  readonly cardPostDeposits: Locator;
  readonly paymentsLink: Locator;
  readonly firstInvoicefromRow: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.cardViewScheduledProcedures = page.getByText('View scheduled procedures.', { exact: true });
    this.cardPostDeposits = page.getByText('Post deposits.', { exact: true });
    this.paymentsLink = page.locator("#sidenav_paid_cases");
    this.firstInvoicefromRow = page.locator('.a-filterable-row a').first();
  }

  async clickViewScheduledProcedures(): Promise<void> {
    await this.cardViewScheduledProcedures.click();
  }

  async clickPostDeposits(): Promise<void> {
    await this.cardPostDeposits.click();
  }

  async clickPayments() {
    await this.paymentsLink.click();
  }

  async openAndVerifyInvoices() {
    
    await this.firstInvoicefromRow.click();
      // Verify all h5 headings are visible
        const headings = await this.page.locator('h5:visible');
        const headingCount = await headings.count();
        for (let j = 0; j < headingCount; j++) {
          await expect(headings.nth(j)).toBeVisible();
        }
    }

}