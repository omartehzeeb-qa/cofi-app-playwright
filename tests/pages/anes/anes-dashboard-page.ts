import { Page, Locator } from '@playwright/test';
import { AnesBasePage } from '@pages/anes/anes-base-page';

export class AnesDashboardPage extends AnesBasePage {
  readonly page: Page;
  readonly cardViewScheduledProcedures: Locator;
  readonly cardPostDeposits: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.cardViewScheduledProcedures = page.getByText('View scheduled procedures.', { exact: true });
    this.cardPostDeposits = page.getByText('Post deposits.', { exact: true });
  }

  async clickViewScheduledProcedures(): Promise<void> {
    await this.cardViewScheduledProcedures.click();
  }

  async clickPostDeposits(): Promise<void> {
    await this.cardPostDeposits.click();
  }
}