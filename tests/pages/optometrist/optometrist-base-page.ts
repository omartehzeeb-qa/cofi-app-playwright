import { expect, Page, Locator } from "@playwright/test";

export class OptometristBasePage {
  readonly page: Page;
  readonly scheduledHeading: Locator;
  readonly depositsHeading: Locator;
  readonly paymentsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.scheduledHeading = page.getByRole('heading', { name: 'Scheduled (Unpaid)' });
    this.depositsHeading = page.getByRole('heading', { name: 'Deposits' });
    this.paymentsHeading = page.getByRole('heading', { name: 'Payments' });
  }

  async verifyScheduledNavigation(): Promise<void> {
    await this.page.waitForURL('od/cases/active');
    await expect(this.scheduledHeading).toBeVisible();
  }

  async verifyPaymentsNavigation(): Promise<void> {
    await this.page.waitForURL('od/cases/completed');
    await expect(this.paymentsHeading).toBeVisible();
  }

  async verifyDepositsNavigation(): Promise<void> {
    await this.page.waitForURL('od/deposits');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.depositsHeading).toBeVisible();
  }
}