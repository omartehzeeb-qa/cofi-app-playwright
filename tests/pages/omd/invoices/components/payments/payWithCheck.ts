import { expect, Page, Locator, test } from '@playwright/test';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';
import { testAch } from '@constants/constants';

export class PaytWithAch {
    readonly page: Page;
    readonly invoiceBase: InvoiceBasePage;

    readonly enterCheckInfoHeading: Locator;
    readonly sampleCheck: Locator;

    readonly achAccNum: Locator;
    readonly achRoutingNum: Locator;
    readonly accType: Locator;
    readonly achZip: Locator;
    readonly achAuthMsg: Locator;

    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase;

        this.enterCheckInfoHeading = page.getByRole('heading', { name: 'Enter Check Information' });
        this.sampleCheck = page.getByRole('img', { name: 'sample-check' });

        // Pay with ACH
        this.achAccNum = page.locator('#ach_account_number');
        this.achRoutingNum = page.locator('#ach_routing_number');
        this.accType = page.getByRole('combobox', { name: 'Checking' });
        this.achZip = page.locator('#ach_zip');
        this.achAuthMsg = page.getByRole('checkbox', { name: 'I authorize this Electronic' });

    }

    async payByCheckEmailLink(): Promise<void> {
        await this.page.getByRole('tab', { name: 'Pay By Check' }).click();
        await this.page.getByRole('textbox', { name: 'Name On Account' }).fill('Abdul W');
        await this.page.getByRole('textbox', { name: 'Account #' }).fill(testAch.accountNumber);
        await this.page.getByRole('textbox', { name: 'Routing #' }).fill(testAch.routingNumber);
        await expect(this.page.locator('#ach_account_type')).toBeVisible();
        await this.page.getByRole('textbox', { name: 'ZIP' }).fill(testAch.zip);
        await this.page.locator('#ach_accept_terms').click();
        await this.page.getByRole('button', { name: 'Pay $' }).click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.getByText('Payment In Progress', { exact: true }).waitFor();
        await this.page.getByText('Payment In Progress', { exact: true }).waitFor({ state: 'hidden' });
    }

    async processPaymentWithACH(invoiceId: string): Promise<void> {
        await this.invoiceBase.goToInv(invoiceId);
        await this.invoiceBase.selectPaymentMethod('check');
        await this.enterCheckInfoHeading.waitFor({ state: 'visible'});
        await expect(this.sampleCheck).toBeVisible();
        await this.fillCheckInfo();
        await this.invoiceBase.payNowBtn.click();
        await this.invoiceBase.verifyPaymentProcessing();
    }

    async fillCheckInfo() {
        await this.achAccNum.click();
        await this.achAccNum.fill(testAch.accountNumber);
        await this.achRoutingNum.click();
        await this.achRoutingNum.fill(testAch.routingNumber);
        await expect(this.accType).toBeVisible();
        await this.achZip.click();
        await this.achZip.fill(testAch.zip);
        await this.achAuthMsg.check();
    } 
}
