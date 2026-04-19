import { expect, Page, Locator } from '@playwright/test';
import { testUser } from '@constants/constants';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';

export class Patient {
    readonly page: Page;
    readonly invoiceBase: InvoiceBasePage;
    
    readonly newInvHeading: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly patientEmail: Locator;
    readonly dateOfBirth: Locator;
    readonly patientId: Locator;
    readonly surgeryDate: Locator;
    readonly creditCardCheckbox: Locator;
    readonly careCredCofiLogo: Locator;
    readonly cancelBtn: Locator;
    readonly editPatientBtn: Locator;

    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase;
        this.newInvHeading = page.getByRole('heading', { name: 'Create a new invoice.' });
        this.firstName = page.getByLabel('First Name');
        this.lastName = page.getByLabel('Last Name');
        this.patientEmail = page.getByLabel('Email');
        this.dateOfBirth = page.locator('#invoice_dob_formatted');
        this.patientId = page.getByLabel('Patient ID');
        
        this.surgeryDate = page.getByLabel('Surgery Date');
        this.creditCardCheckbox = page.getByRole('checkbox', { name: 'Patient is paying with credit' });
        this.careCredCofiLogo = page.locator('#invoice_create_header').filter({ has: page.locator('#care_credit_cofi_logo') });
        this.cancelBtn = page.getByRole('link', { name: 'Cancel' });
        this.editPatientBtn = page.getByRole('link', { name: 'Edit Patient' });
    }

    async updatePatientInfo(invoiceId: string): Promise<void> {
        await this.invoiceBase.goToInv(invoiceId);
        await this.editPatientBtn.click();
        await this.fillPatientForm('withReqFields');
        await this.invoiceBase.saveReviewBtn.click();
    }

    async fillPatientForm(settings: 'withReqFields' | 'withoutReqFields'): Promise<void> {
        await this.firstName.fill(testUser.firstName);
        await this.lastName.fill(testUser.lastName);
        if (settings === 'withReqFields') {
            await this.dateOfBirth.fill(testUser.DOB);
            await this.patientId.fill(testUser.patientID);
        }
        await this.invoiceBase.selectDropDown('surgeon');
    }
    
    async saveContinuePatientInfo(settings: 'withoutReqFields' | 'withReqFields'): Promise<void> {
        await this.fillPatientForm(settings);
        await this.invoiceBase.saveContinueBtn.click();
    }
    
    async addCreditCard(): Promise<void> {
        await this.creditCardCheckbox.click();
        await expect(this.careCredCofiLogo).toBeVisible();
    }

    async saveClosePatientInfo(): Promise<void> {
        await this.dateOfBirth.fill(testUser.DOB);
        await this.patientId.fill(testUser.patientID);
        await this.invoiceBase.saveCloseBtn.click();
    }
}