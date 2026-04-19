import { Page, Locator } from '@playwright/test';
import { OptometristBasePage } from '@pages/optometrist/optometrist-base-page';

export class OptometristDashboardPage extends OptometristBasePage {
  readonly page: Page;
  readonly cardViewScheduledPatients: Locator;
  readonly cardViewPayments: Locator;
  readonly cardPostDeposits: Locator;

  constructor(page: Page) {
    super(page)
    this.page = page;
    this.cardViewScheduledPatients = page.getByText('View scheduled patients.', { exact: true });
    this.cardViewPayments = page.getByText('View payments.', { exact: true });
    this.cardPostDeposits = page.getByText('Post deposits.', { exact: true });
  }

  async clickViewScheduledPatients(): Promise<void> {
    await this.cardViewScheduledPatients.click();
  }

  async clickViewPayments(): Promise<void> {
    await this.cardViewPayments.click();
  }

  async clickPostDeposits(): Promise<void> {
    await this.cardPostDeposits.click();
  }
}