import { expect, Page, Locator, test } from '@playwright/test';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';

export class PaytWithSplitCard {
    readonly page: Page;
    readonly invoiceBase: InvoiceBasePage;

    // Pay with split card 
    readonly card1Amount: Locator;
    readonly addCardTwoBtn: Locator;
    readonly processPaymentCard2Heading: Locator;


    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase;

        this.processPaymentCard2Heading = page.getByRole('heading', { name: 'two-cards-for-split-pay' });
        this.card1Amount = page.getByRole('textbox', { name: 'Card 1 Amount' });
        this.addCardTwoBtn = page.getByRole('button', { name: 'Confirm Amounts, Add Card' });
    }

    async processPaymentWithSplitCard(invoiceId: string): Promise<void> {
        await test.step("Navigate to Invoice & Select Split Payment Method", async () => {
            await this.invoiceBase.goToInv(invoiceId);
            await this.invoiceBase.selectPaymentMethod('split');
        });
    
        await test.step("Fill Card 1 Details & Verify Amount Info", async () => {
            await this.invoiceBase.fillCardInfo();
            await this.card1Amount.fill('300');
            await this.verifyCardsAmountText();
        });
    
        await test.step("Add Second Card & Fill Details", async () => {
            await this.addCardTwoBtn.click();
            await expect(this.page.getByText('Card 1:', { exact: true })).toBeVisible();
            await this.invoiceBase.fillCardInfo();
            await this.processPaymentCard2Heading.click();
        });
        await this.invoiceBase.payNowBtn.click();
        await this.invoiceBase.verifyPaymentProcessing();
    }

    async verifyCardsAmountText() {
        await this.processPaymentCard2Heading.click();
        await expect(this.page.getByText('Card 1 Amount:', { exact: true })).toBeVisible();
        await expect(this.page.getByText('Card 2 Amount:', { exact: true })).toBeVisible();
    }
    
}