import { Page, Locator, expect } from "@playwright/test";
import { invoiceInfo, testCards } from '@constants/constants';
import { OmdBasePage } from "@pages/omd/omd-base-page";

export class InvoiceBasePage extends OmdBasePage {
  readonly newInvBtn: Locator;
  readonly surgeon: Locator;
  readonly editChangePaymentBtn: Locator;
  readonly saveContinueLink: Locator;
  readonly editProseduresBtn: Locator;
  readonly editPatientBtn: Locator;
  readonly editPartnersBtn: Locator;
  readonly saveCloseLink: Locator;
  readonly saveContinueBtn: Locator;
  readonly saveCloseBtn: Locator;
  readonly saveReviewBtn: Locator;
  readonly saveReviewLink: Locator;
  readonly coManagingOD: Locator;
  readonly facility: Locator;
  readonly anesthesia: Locator;
  readonly partnerSelectDropdown: Locator;

  readonly cardNumberField: Locator;
  readonly expiryField: Locator;
  readonly cvvField: Locator;
  readonly zipField: Locator;

  readonly processPaymentBtn: Locator;
  readonly selectPaymentMethodHeading: Locator;
  readonly payWithCardBtn: Locator;
  readonly payWithTwoCardsBtn: Locator;
  readonly payByCheckBtn: Locator;

  readonly payWithCardOpt: Locator;
  readonly payWithCard1Opt: Locator;
  readonly payWithCard2Opt: Locator;
  readonly payWithCheckOpt: Locator;
  readonly payNowBtn: Locator;
  readonly savePaymentInfoBtn: Locator;
  readonly payWithSavedInfoLnk: Locator;
  readonly filterTextBox: Locator;
  readonly partnersOnlyCheckbox: Locator;
  readonly paidColumnList: Locator;
  readonly datepaidColumnList: Locator;
  readonly invoiceDate: Locator;
  readonly refundEntirePaymentButton: Locator;
  readonly refundReasonTextBox: Locator;
  readonly confirmRefundButton: Locator;
  readonly refundInitiatedText: Locator;
  readonly dismissModalButton: Locator;
  readonly invoiceStatus: Locator;
  readonly headers: Locator;
  readonly invoiceTotal: Locator;
  readonly row: Locator;

  constructor(page: Page) {
    super(page);
    this.newInvBtn = page.getByRole('link', { name: 'New Invoice' });
    this.surgeon = page.getByTestId('invoice_rendering_physician_id');
    this.editChangePaymentBtn = page.getByRole('link', { name: 'Edit Invoice / Change Payment Method' });
    this.saveContinueLink = page.getByRole('link', { name: 'Save & Continue' });
    this.editProseduresBtn = page.getByRole('link', { name: 'Edit Procedure(s)' });
    this.saveCloseLink = page.getByRole('link', { name: 'Save & Complete Later' });
    this.saveContinueBtn = page.getByRole('button', { name: 'Save & Continue' });
    this.editPartnersBtn = page.getByRole('link', { name: 'Edit Partners' });
    this.editPatientBtn = page.getByRole('link', { name: 'Edit Patient' });
    this.saveCloseBtn = page.getByRole('button', { name: 'Save & Complete Later' });
    this.saveReviewBtn = page.getByRole('button', { name: 'Save & Review' });
    this.saveReviewLink = page.getByRole('link', { name: 'Save & Review' });

    this.coManagingOD = page.getByTestId('invoice_referring_od_id');
    this.facility = page.getByTestId('invoice_asc_id');
    this.anesthesia = page.getByTestId('invoice_anesthesia_provider_id');

    // Payments
    this.cardNumberField = page.locator('#bluesnap-hosted-iframe-ccn').contentFrame().getByRole('textbox', { name: 'Card number input' });
    this.expiryField = page.locator('#bluesnap-hosted-iframe-exp').contentFrame().getByRole('textbox', { name: 'Card expiration date input' });
    this.cvvField = page.locator('#bluesnap-hosted-iframe-cvv').contentFrame().getByRole('textbox', { name: 'Card CVC/CVV input' });
    this.zipField = page.locator('#cardholder-zip');

    // Invoice
    this.invoiceTotal = page.locator('.total');


    //Partner
    this.partnerSelectDropdown = page.locator("#invoice_referring_od_id");


    this.processPaymentBtn = page.getByRole('link', { name: 'Process Payment' });
    this.selectPaymentMethodHeading = page.getByRole('heading', { name: 'Select Payment Method' });
    this.payWithCardBtn = page.getByRole('link', { name: /Pay with( \d+)? Card/ });
    this.payWithTwoCardsBtn = page.getByRole('link', { name: 'two-cards-for-split-paySplit' });
    this.payByCheckBtn = page.getByRole('link', { name: 'Pay by Check' });

    this.payWithCardOpt = page.getByText('Paid with Card', { exact: true });
    this.payWithCard1Opt = page.getByText('Paid with Card 1', { exact: true });
    this.payWithCard2Opt = page.getByText('Paid with Card 2', { exact: true });
    this.payWithCheckOpt = page.getByText('Paid with Check/ACH', { exact: true }).first();
    this.payNowBtn = page.getByRole('button', { name: 'Pay Now' });
    this.savePaymentInfoBtn = page.getByRole('button', { name: 'Save Payment Info' });
    this.payWithSavedInfoLnk = page.getByRole('link', { name: 'Pay with Saved Info' })

    this.partnersOnlyCheckbox = page.locator('#partners_only').first();

    // Table
    this.headers = this.page.locator("tr th");
    this.row = this.page.locator('.a-filterable-row').first()

    // Filter 
    this.filterTextBox = page.locator(".form-control");


    //Refund
    this.refundEntirePaymentButton = page.getByRole('button', { name: 'Refund Entire Payment' });
    this.refundReasonTextBox = page.locator("#custom_reason");
    this.confirmRefundButton = page.locator("#confirm_refund_btn");
    this.refundInitiatedText = page.locator('#exampleModalLabel:visible');
    this.dismissModalButton = page.getByRole('button', { name: 'Got It' })
    this.invoiceStatus = page.locator('div.col-6.invoice-card-status.pending:visible')
  }

  async goToNewInvPage(): Promise<void> {
    await this.newInvBtn.click();
    await this.verifyNewInvNavigation();
  }

  async selectDropDown(field: string): Promise<void> {
    await this[field].pressSequentially(invoiceInfo[field]);
    await this[field].press('Enter');
  }

  async goToInv(invoiceId: string): Promise<void> {
    await this.page.goto(invoiceId);
    if (await this.editChangePaymentBtn.isVisible()) {
      await this.editChangePaymentBtn.click();
    }
  }

  async selectPaymentMethod(paymentType: 'card' | 'split' | 'check') {
    await this.processPaymentBtn.click();
    await this.page.waitForURL(/payments/);
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.getByText('Select Payment Method')).toBeVisible();

    switch (paymentType) {
      case 'card':
        await this.payWithCardBtn.click();
        await this.page.waitForURL(/\/payments\/.*\/credit$/);
        break;
      case 'split':
        await this.payWithTwoCardsBtn.click();
        await this.page.waitForURL(/\/payments\/.*\/credit_multi$/);
        break;
      case 'check':
        await this.payByCheckBtn.click();
        await this.page.waitForURL(/\/payments\/.*\/ach$/);
        break;
      default:
        throw new Error(`Unsupported payment type: ${paymentType}`);
    }
  }

  async fillCardInfo() {
    await this.cardNumberField.fill(testCards.cardNumber);
    await this.cvvField.fill(testCards.cvv);
    await this.expiryField.fill(testCards.expiry);
    await this.zipField.fill(testCards.zip);
  }

  async verifyPaymentProcessing() {
    await this.page.waitForURL(/\/payments\/.*\/status$/);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyPaymentSuccess(paymentType: 'card' | 'split' | 'check') {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForURL(/\/payments\/.*\/complete$/);

    switch (paymentType) {
      case 'card':
        await expect(this.payWithCardOpt).toBeVisible();
        break;
      case 'split':
        await expect(this.payWithCard1Opt).toBeVisible();
        await expect(this.payWithCard2Opt).toBeVisible();
        break;
      case 'check':
        await expect(this.payWithCheckOpt).toBeVisible();
        break;
      default:
        throw new Error(`Unsupported payment type: ${paymentType}`);
    }
  }

  async filterSearchBy(input: string) {
    await this.filterTextBox.pressSequentially(input);
  }

  async refundEntirePayment() {
    await this.refundEntirePaymentButton.click();
    await this.refundReasonTextBox.fill('Test');
    await this.confirmRefundButton.click();
    await expect(this.confirmRefundButton).not.toBeVisible();
  }

  async verifyRefundInitiated() {
    await expect(this.refundInitiatedText).toBeVisible();
    await this.dismissModalButton.click();
    await expect(this.refundInitiatedText).not.toBeVisible();
    await expect(this.invoiceStatus).toHaveText("Refund In Process");
  }

  async getColumnIndex(headerText: string): Promise<number> {
    const count = await this.headers.count();

    for (let i = 0; i < count; i++) {
      const text = (await this.headers.nth(i).innerText()).trim();
      if (text === headerText) {
        return i;
      }
    }
    throw new Error(`Header '${headerText}' not found`);
  }

  async getCellValueFromRow(row: Locator, headerText: string): Promise<string> {
    const colIndex = await this.getColumnIndex(headerText);
    const cell = row.locator("td").nth(colIndex);
    return (await cell.innerText()).trim();
  }

  async verifyFilterResult(header: string, expectedValue: string) {
    await expect(this.row).toBeVisible();
    const actualValue = await this.getCellValueFromRow(this.row, header);
    expect(actualValue).toContain(expectedValue);
  }
  
  async getInvoiceTotal() {
    return await this.invoiceTotal.textContent();
  }

  async getInvoiceNumber(): Promise<string> {
    const text = await this.page.locator('.paidv2-button-bar-title').first().textContent();
    return text?.split('#')[1]?.trim() ?? '';
  }
  
  
}