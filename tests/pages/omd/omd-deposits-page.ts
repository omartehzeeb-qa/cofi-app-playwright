import { Page, Locator, expect } from '@playwright/test';
import { OmdBasePage } from '@pages/omd/omd-base-page';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';

export class OmdDepositsPage extends OmdBasePage {

    readonly invoiceBase: InvoiceBasePage;
    readonly monthlyStatementsBtn: Locator;
    readonly monthlyStatementsHeading: Locator; 
    readonly downloadBtn: Locator;


    constructor(page: Page) {
        super(page);
        this.invoiceBase = new InvoiceBasePage(page);

        this.monthlyStatementsBtn = page.getByRole('link', { name: 'View Monthly Statements' });
        this.monthlyStatementsHeading = page.getByRole('heading', { name: 'Monthly Statements' });
    }

    async goToMonthlyStatments(): Promise<void> {
        await this.monthlyStatementsBtn.click();
        await this.page.waitForURL('omd/deposits?history=true');
        await expect(this.monthlyStatementsHeading).toBeVisible();
    }

}