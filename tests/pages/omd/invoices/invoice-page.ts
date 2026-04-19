import { expect, Page, Locator } from '@playwright/test';
import { OmdBasePage } from '@pages/omd/omd-base-page';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';
import { Patient } from './components/patient-info';
import { Partners } from './components/partners';
import { Procedures } from './components/procedures';
import { Adjustments } from './components/adjustments';
import { PayWithOneCard } from './components/payments/paytWithOneCard';
import { PaytWithSplitCard } from './components/payments/payWithSplitCard';
import { PaytWithAch } from './components/payments/payWithCheck';
import { testUser } from '@constants/constants';

export class InvoicePage extends OmdBasePage {
  readonly page: Page;
  readonly invoiceBase: InvoiceBasePage;
  readonly patient: Patient;
  readonly partners: Partners;
  readonly procedures: Procedures;
  readonly adjustments: Adjustments;
  readonly payWithOneCard: PayWithOneCard;
  readonly paytWithSplitCard: PaytWithSplitCard;
  readonly paytWithAch: PaytWithAch;

  invoiceId: string | null;

  readonly newInvBtn: Locator;
  readonly invoiceNoteBtn: Locator;

  // Edit buttons
  readonly deleteInvoiceBtn: Locator;
  readonly confirmDeleteBtn: Locator;

  // Invoice page elements
  readonly printBtn: Locator;
  readonly sendInvBtn: Locator;
  readonly sendEmail: Locator;
  readonly sendBtn: Locator;
  readonly sendReminder: Locator;
  readonly lastSent: Locator;
  readonly patientID: Locator;
  fullName: RegExp;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.invoiceBase = new InvoiceBasePage(page);
    this.patient = new Patient(page, this.invoiceBase);
    this.partners = new Partners(page, this.invoiceBase);
    this.procedures = new Procedures(page, this.invoiceBase);
    this.adjustments = new Adjustments(page, this.invoiceBase);

    // Process Payment
    this.payWithOneCard = new PayWithOneCard(page, this.invoiceBase);
    this.paytWithSplitCard = new PaytWithSplitCard(page, this.invoiceBase);
    this.paytWithAch = new PaytWithAch(page, this.invoiceBase);

    this.fullName = new RegExp(`${testUser.firstName}.*${testUser.lastName}|${testUser.lastName}.*${testUser.firstName}`, 'i');

    // Edit invoice locators
    this.deleteInvoiceBtn = page.getByRole('link', { name: 'Delete Invoice' });
    this.confirmDeleteBtn = page.getByRole('button', { name: 'Confirm' });


    // Invoice page
    this.printBtn = page.getByRole('link', { name: 'Print' });
    this.sendInvBtn = page.getByRole('button', { name: 'Send Invoice' });
    this.sendEmail = page.locator('#invoice_patient_email');
    this.sendBtn = page.getByRole('button', { name: 'Send', exact: true });
    this.sendReminder = page.getByRole('button', { name: 'Send Reminder' });
    this.invoiceNoteBtn = page.getByRole('button', { name: 'Add Invoice Note' });
    this.patientID = page.getByText('Patient ID'), { exact: true, visible: true };

    this.lastSent = page.getByText(`Last sent on ${this.invoiceBase.utcDate}`);
    
  }

  async createInvoice(settings: 'withoutReqFields' | 'withReqFields'): Promise<string> {
    if (!this.invoiceId) {
      await this.invoiceBase.goToNewInvPage();
      await this.patient.saveContinuePatientInfo(settings);
      await this.partners.savePartnersInfo();
      await this.procedures.addProcedure();
      await this.adjustments.saveAdjustments(false);
      await this.verifyInvoicePage();
      this.invoiceId = this.page.url();
    }
    return this.invoiceId;
  }

  async createInvoiceforPOAccount(settings: 'withoutReqFields' | 'withReqFields'): Promise<string> {
    if (!this.invoiceId) {
      await this.invoiceBase.goToNewInvPage();
      await this.patient.saveContinuePatientInfo(settings);
      await this.partners.AddandsavePartnersInfo();
      await this.procedures.addManualProcedure('Cataract');
      await this.verifyInvoicePage();
      this.invoiceId = this.page.url();
    }
    return this.invoiceId;
  };


  async printInvoice(invoiceId: string): Promise<void> {
    await this.invoiceBase.goToInv(invoiceId);
    const [pdfPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.printBtn.click()
    ]);

    await pdfPage.waitForLoadState('domcontentloaded');
    await pdfPage.waitForURL(new RegExp(`${invoiceId}.*\.pdf`));
    await pdfPage.close();
  }

  async verifyInvoicePdf(invoiceId: string, invoiceData: string): Promise<void> {
    const pdfData = await this.invoiceBase.invoiceData(invoiceId, 'unpaid');
    expect(pdfData.text).toContain(invoiceData);
  }

  async copyLinkEmail(invoiceId: string): Promise<string> {
    await this.invoiceBase.goToInv(invoiceId);
    await this.page.waitForLoadState('domcontentloaded');
    await this.sendInvBtn.click();
    await this.page.getByRole('link', { name: 'Copy Link' }).click();
    await this.page.getByRole('link', { name: 'Copied' }).waitFor();
    const copyLink = await this.page.evaluate(async () => {
      return await navigator.clipboard.readText();
    });
    return copyLink;
  }

  async gotoCopiedLink(invoiceId: string, copyLink: string): Promise<void> {
    const invoiceNum = await this.invoiceBase.getInvoiceNum(invoiceId, 'unpaid');
    await this.page.goto(copyLink);
    await this.page.waitForURL(copyLink);
    expect(this.page.getByText(`Invoice # ${invoiceNum}`, { exact: true })).toBeVisible();
  }

  async verifySendInvoice(invoiceId: string): Promise<void> {
    await this.invoiceBase.goToInv(invoiceId);
    await this.page.waitForLoadState('domcontentloaded');
    await this.sendInvBtn.click();
    await this.sendEmail.pressSequentially('mail.abdulwahab3@gmail.com');
    await this.sendBtn.click();
    await this.sendReminder.click();
    await expect(this.lastSent).toBeVisible();
  }

  async verifyPatientInfo(invoiceId: string, info: 'fullName' | 'patientID'): Promise<void> {
    await this.page.waitForURL(new RegExp(`${invoiceId}.*`))
    if(info === 'fullName') {
    await expect(this.page.getByText(this.fullName, { exact: true })).toBeVisible();
    }
    else if(info === 'patientID') {
      await expect(this.patientID).toContainText(testUser.patientID);
    }
  }

  async verifyInvoicePage(): Promise<void> {
    await this.page.waitForURL(/invoices/);
    await expect(this.page.getByText('Invoice Created:')).toBeVisible();
    await expect(this.page.getByText('Invoice #:')).toBeVisible();
  }

  async deleteInvoice(invoiceId: string): Promise<void> {
    
    // Dynamically fetch CSRF token and cookies
    const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content');
    const cookies = await this.page.context().cookies();
    const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');

    // Define headers
    const headers = {
      accept: 'application/json, text/javascript, */*; q=0.01',
      'content-type': 'application/json',
      cookie: cookieHeader, // Dynamically fetched cookies
      'user-agent': await this.page.evaluate(() => navigator.userAgent),
      'x-csrf-token': csrfToken,
      'x-requested-with': 'XMLHttpRequest'
    };

    const response = await this.page.request.delete(invoiceId, { headers });
    if (!response.ok()) {
      console.error('Failed to delete invoice:', response.status(), await response.text());
    }
  }
}