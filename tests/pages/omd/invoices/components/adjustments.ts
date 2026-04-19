import { expect, Page, Locator } from '@playwright/test';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';
import { proceduresInfo } from '@constants/constants';

export class Adjustments {
    readonly page: Page;
    readonly saveViewInvoice: Locator;
    readonly invoiceBase: InvoiceBasePage;
    readonly amountTextholder: Locator;
    readonly descriptionDropdown: Locator;
    readonly description: Locator;
    readonly adjustmentCell: Locator;
    readonly facilityAdjTab: Locator;
    readonly anesAdjTab: Locator;

    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase;
        this.saveViewInvoice = page.getByRole('button', { name: 'Save & View Invoice' });
        this.amountTextholder = page.getByRole('textbox', { name: 'Amount' }); // use this for all
        this.descriptionDropdown = page.getByRole('textbox', { name: 'Select a description' }); // use this for all
        this.description = page.getByRole('option', { name: 'test Adjustment' });

        this.adjustmentCell = page.getByText('test Adjustment:');
        this.facilityAdjTab = page.getByRole('tab', { name: 'Facility\'s Fees' });
        this.anesAdjTab = page.getByRole('tab', { name: 'Anesthesia Fees' });

        
    }

    async saveAdjustments(add_adjustment: boolean): Promise<void> {
        await this.page.waitForURL(/adjustments/);

        if (add_adjustment === true){
            await this.addOMDAdjustments();
            await this.addFacilityAdjustments();
            await this.addAnesthesiaAdjustments();
        }
        await this.saveViewInvoice.click();
    }

    async addOMDAdjustments(): Promise <void> {
        await this.amountTextholder.fill(proceduresInfo.adjustmentAmount);
        await this.descriptionDropdown.click();
        await this.description.click();
    }

    async addFacilityAdjustments(): Promise <void> {
        await this.facilityAdjTab.click();
        await this.addOMDAdjustments();
    }
    
    async addAnesthesiaAdjustments(): Promise <void> {
        await this.anesAdjTab.click();
        await this.addOMDAdjustments();
    }

    async verifyAdjustmentInfo(invoiceId: string): Promise<void> {
        await this.page.waitForURL(invoiceId);
        await expect(this.adjustmentCell).toBeVisible();
    }
      
}