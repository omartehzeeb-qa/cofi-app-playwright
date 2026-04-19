import { expect, Page, Locator, test } from '@playwright/test';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';
import { testCards } from '@constants/constants';

export class PayWithOneCard {
    readonly page: Page;
    readonly invoiceBase: InvoiceBasePage;

    readonly processPaymentHeading: Locator;

    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase;

        // Pay with one card
        this.processPaymentHeading = page.getByRole('heading', { name: 'Process Payment' });
    }

    async processPaymentWithCard(invoiceId: string): Promise<void> {
        await this.invoiceBase.goToInv(invoiceId);
        await this.invoiceBase.selectPaymentMethod('card');
        await this.invoiceBase.fillCardInfo();
        await this.processPaymentHeading.click();
        await this.invoiceBase.payNowBtn.click();
        await this.invoiceBase.verifyPaymentProcessing();
    }

    async SaveprocessPaymentWithCardInfo(invoiceId: string): Promise<void> {
        await this.invoiceBase.goToInv(invoiceId);
        await this.invoiceBase.selectPaymentMethod('card');
        await this.invoiceBase.fillCardInfo();
        await this.processPaymentHeading.click();
        await Promise.all([
            this.page.waitForResponse(response =>
              response.url().includes('/save_info_credit') &&
              response.status() === 200
            ),
            this.invoiceBase.savePaymentInfoBtn.click()
          ]);
        // await this.invoiceBase.verifyPaymentProcessing();
    }

    async PaybySavedCardInfo() {
        await this.invoiceBase.payWithSavedInfoLnk.click();
        // await this.invoiceBase.verifyPaymentProcessing();
    }

    async payByCardEmailLink(): Promise<void> {
        await this.page.getByRole('tab', { name: 'Pay By Card' }).click();
        await this.page.getByRole('textbox', { name: 'Cardholder\'s Name' }).fill('Abdul');
        await this.invoiceBase.fillCardInfo();
        await this.page.getByRole('button', { name: 'Pay $' }).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.getByText('Payment In Progress', { exact: true }).waitFor();
        await this.page.getByText('Payment In Progress', { exact: true }).waitFor({ state: 'hidden' });
    }
}