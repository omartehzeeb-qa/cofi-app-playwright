import { expect, Page, Locator } from "@playwright/test";
export class AdminBasePage {
    readonly page: Page;
    readonly omdPractices: Locator;
    readonly invoiceSearchBox: Locator;
    readonly homeIcon: Locator;

    constructor(page: Page) {
        this.page = page;
        this.omdPractices = page.getByRole('link', { name: 'OMD Practices' });
        this.invoiceSearchBox = page.getByRole('textbox', { name: 'search for invoice' })
        this.homeIcon = page.locator('.navbar-brand');
    }

    async goToOmdPractices(): Promise<void> {
        await this.page.goto('/admin/omd_practices?hub_type=ophthalmology');
    }

    async searchInvoice(invoiceNum: string) {
        await this.homeIcon.click();
        await this.page.waitForTimeout(3000);
        await this.invoiceSearchBox.fill(invoiceNum);
        await this.page.waitForTimeout(3000);
        await this.invoiceSearchBox.press('Enter');
    }
    async assertInvoiceTotalVisible(expectedTotal: string) {
        const invoiceTotalCell = this.page
          .locator('td')
          .filter({ hasText: expectedTotal })
          .first();
      
        await expect(invoiceTotalCell).toBeVisible();
        await expect(invoiceTotalCell).toHaveText(expectedTotal);
      }

}