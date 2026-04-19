import { expect, Page, Locator } from "@playwright/test";

export class AnesBasePage {
    readonly page: Page;
    readonly scheduledHeading: Locator;
    readonly depositsHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.scheduledHeading = page.getByRole('heading', { name: 'Scheduled (Unpaid)' });
        this.depositsHeading = page.getByRole('heading', { name: 'Deposits' });
    }

    async verifyScheduledNavigation(): Promise<void> {
        await this.page.waitForURL('service_provider/cases/active');
        await expect(this.scheduledHeading).toBeVisible();
    }

    async verifyDepositsNavigation(): Promise<void> {
        await this.page.waitForURL('service_provider/deposits');
        await expect(this.depositsHeading).toBeVisible();
    }
}