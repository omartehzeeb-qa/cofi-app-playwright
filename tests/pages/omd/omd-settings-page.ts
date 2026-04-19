import { Page, Locator, expect } from '@playwright/test';
import { OmdBasePage } from '@pages/omd/omd-base-page';
import { omdAccount, surgeon } from '@constants/constants';


export class OmdSettingsPage extends OmdBasePage {

    readonly omdAccountName: Locator;
    readonly businessDetailsTab: Locator;
    readonly businessAddress: Locator;

    readonly surgeonsTab: Locator;
    readonly omdSurgeonName: Locator;
    readonly accountName: string;
    readonly omdSurgeonTable: Locator;

    readonly bankDetailsTab: Locator;
    readonly omdBankDetailsAddress: Locator;

    readonly customSettingsTab: Locator;
    readonly reqInvFieldsHeading: Locator;

    readonly mnCareTaxHeading: Locator;
    readonly mnCareTaxForm: Locator;
    readonly mnCareTaxToggle: Locator;
    readonly enabledOnDate: Locator;

    readonly dobToggle: Locator;
    readonly patientIdToggle: Locator;
    readonly updateBtn: Locator;
    readonly updateSuccessMsg: Locator;
    invoiceId: string | null;


    constructor(page: Page) {
        super(page);
        this.accountName = omdAccount.qa;
        const surgeonName = surgeon.qa;
        
        //business details tab
        this.omdAccountName = page.locator('strong', { hasText: this.accountName });
        this.businessDetailsTab = page.getByRole('tab', { name: 'Business Details' });
        this.businessAddress = page.locator('#practice-content address');

        //surgeons tab
        this.surgeonsTab = page.getByRole('tab', { name: 'Surgeons' });
        this.omdSurgeonName = page.getByRole('gridcell', { name: surgeonName });
        this.omdSurgeonTable = page.locator('#surgeons-content');

        //bank details tab
        this.bankDetailsTab = page.getByRole('tab', { name: 'Bank Details' });
        this.omdBankDetailsAddress = page.locator('#bankDetails-content address');

        this.customSettingsTab = page.getByRole('tab', { name: 'Custom Settings' });

        this.mnCareTaxHeading = page.getByRole('heading', { name: 'MN Care Tax' });
        this.mnCareTaxForm = page.locator('#mn_care_tax_form_container');
        this.mnCareTaxToggle = this.mnCareTaxForm.locator('.payment-settings__toggle');
        this.enabledOnDate = this.mnCareTaxForm.getByText(`Enabled on ${this.utcDate}`);

        this.reqInvFieldsHeading = page.getByRole('heading', { name: 'Required Invoice Fields' });
        this.dobToggle = page.locator('#set_required_field_dob_toggle i');
        this.patientIdToggle = page.locator('#set_required_field_patient_id_toggle i');
        this.updateBtn = page.getByRole('button', { name: 'Update' });
        this.updateSuccessMsg = page.getByText('Settings successfully updated');
    }

    async getOmdBusinessDetails(): Promise<string> {
        await this.businessDetailsTab.click();
        await expect(this.page).toHaveURL('omd/settings#practice');
        await expect(this.omdAccountName).toBeVisible();
        const businessDetailsText = await this.businessAddress.innerText();
        const businessDetails = await this.extractBusinessDetails(businessDetailsText);
        return businessDetails;
    }

    async extractBusinessDetails(fullText: string): Promise<string> {
        return fullText
            .split('\n')
            .map(line => line.trim())
            .slice(fullText.split('\n').indexOf(this.accountName) + 1, fullText.split('\n').indexOf(''))
            .join('\n')
            .trim();
    }

    async getSurgeonsTabInfo(): Promise<string | object> {
        await this.surgeonsTab.click();
        await expect(this.page).toHaveURL('omd/settings#surgeons');
        const omdSurgeonData = await this.omdSurgeonTable.innerText();
        const surgeonDetails = await this.extractSurgeonDetails(omdSurgeonData);
        return surgeonDetails;
    }

    async extractSurgeonDetails(fullText: string): Promise<object[]> {
        const rows = fullText.split('\n').slice(3);
        const surgeons = rows
            .map(line => {
                const [name, phone, email] = line.split('\t').map(cell => cell.trim());
                return { name, phone, email };
            })
            .filter(surgeon => surgeon.name && surgeon.name.toLowerCase() !== 'edit'); // Exclude empty names and 'Edit'
        return surgeons;
    }

    async getBankDetails(): Promise<{bankNameType: string; nameOnAccount: string; accountNumber: string; routingNumber: string}> {
        await this.bankDetailsTab.click();
        await expect(this.page).toHaveURL('omd/settings#bankDetails');

        const omdBankDetailsText = await this.omdBankDetailsAddress.innerText();
        const omdBankDetails = await this.extractBankDetails(omdBankDetailsText);
        return omdBankDetails;
    }

    async extractBankDetails(fullText: string) {
        const getValue = (label: string) =>
            fullText
                .split('\n')
                .map(line => line.trim())
                .find(line => line.startsWith(label))?.split(':')[1].trim() || '';
    
        const bankNameType = fullText.split('\n').slice(0,1).join('\n').trim();
        return {
            bankNameType,
            nameOnAccount: getValue('Name On Account'),
            accountNumber: getValue('Account Number'),
            routingNumber: getValue('Routing Number')
        };
    }

    async verifyUpdateSetteings(): Promise<void> {
        await expect(this.updateSuccessMsg).toContainText('Settings successfully updated');
    }

    async goToCutomSettingsTab(settings: string): Promise<void> {
        await this.clickSettingsBtn();
        await this.customSettingsTab.click();
        if (settings === 'reqInvFields') {
            await this.reqInvFieldsHeading.click();
        }
        else if (settings === 'mnCareTax') {
            await this.mnCareTaxHeading.click();
        }
    }

    async verifyMnCareTaxToggle(): Promise<void> {
        const enabledText = this.mnCareTaxForm.getByText('Enabled', {exact: true});
        if (await enabledText.isVisible()) {
            await this.mnCareTaxToggle.click(); // disable toggle
            await this.mnCareTaxForm.getByText('Disabled', {exact: true}).waitFor();
            await this.mnCareTaxToggle.click(); // enable toggle
            await this.mnCareTaxForm.getByText('Enabled', {exact: true}).waitFor();
            await expect(this.enabledOnDate).toBeVisible();
        } else {
            await this.mnCareTaxToggle.click(); // enable toggle
            await this.mnCareTaxForm.getByText('Enabled', {exact: true}).waitFor();
            await expect(this.enabledOnDate).toBeVisible();
        }
    }

    async switchToggles(toggle: string):Promise<void>{
        if (toggle === 'all') {
            await this.dobToggle.click();
            await this.patientIdToggle.click();
        } else if (toggle === 'patientId') {
            await this.patientIdToggle.click();
        } else if (toggle === 'dob') {
            await this.dobToggle.click();
        }
    }

    async setRequiredFields(toggleVal: boolean): Promise<void>{
        const patientIdToggleValue = await this.page.locator('#omd_practice_set_required_field_patient_id').getAttribute('value');
        const dobToggleValue = await this.page.locator('#omd_practice_set_required_field_dob').getAttribute('value');

        //string values to booleans
        const patientIdToggleBool = patientIdToggleValue === 'true';
        const dobToggleBool = dobToggleValue === 'true';

        if ((dobToggleBool) != toggleVal && (patientIdToggleBool) != toggleVal) {
            await this.switchToggles('all');
        } else if ((dobToggleBool) === toggleVal && (patientIdToggleBool) !== toggleVal) {
            await this.switchToggles('patientId');
        } else if ((dobToggleBool) !== toggleVal && (patientIdToggleBool) === toggleVal) {
            await this.switchToggles('dob');
        }

        
    }

    async updateInvSettings( dob: boolean, patientID: boolean ): Promise<void> {
        const url = '/omd/omd_practices/dc59bd80-df68-4d12-afd3-c4c28c7f426e/default_invoice_type';
        const data  = `_method=put&omd_practice[set_required_field_dob]=${dob}&omd_practice[set_required_field_patient_id]=${patientID}&commit=Update`;
        // Dynamically fetch CSRF token and cookies
        const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content');
        const cookies = await this.page.context().cookies();
        const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');
    
        const headers = {
            accept: 'text/javascript, application/javascript, application/ecmascript, application/x-ecmascript, */*; q=0.01',
            'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
            cookie: cookieHeader, // Use dynamically fetched cookies
            'user-agent': await this.page.evaluate(() => navigator.userAgent), // Dynamically fetch user-agent
            'x-csrf-token': csrfToken, // Use dynamically fetched CSRF token
            'x-requested-with': 'XMLHttpRequest'
          };
        const response = await this.page.request.post(url, { data, headers });
        if (!response.ok()) {
            throw new Error(`Request related to invoice settings failed with status ${response.status()}: ${await response.text()}`);
        }
    }
};