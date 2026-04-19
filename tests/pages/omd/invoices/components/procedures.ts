import { expect, Page, Locator } from '@playwright/test';
import { invoiceInfo, proceduresInfo, omdAccount, env, odAccount, facility, anesthesia } from '@constants/constants';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';

export class Procedures {
    readonly page: Page;
    readonly invoiceBase: InvoiceBasePage;

    readonly procedure: Locator;
    readonly addProcedureBtn: Locator;
    readonly selectedProcedureHeading: Locator;
    readonly patientDueText: Locator;
    readonly invProcedureCell: Locator;
    readonly invoiceContent: Locator;
    readonly selectProecure: Locator;
    readonly deleteProcedureBtn: Locator;
    readonly confirmDeleteProcedureBtn: Locator;
    readonly selectProecure2: Locator;
    readonly amountChangeNoticeOkbtn: Locator;

    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase;
        this.procedure = page.getByText(proceduresInfo.procedureName, { exact: true });
        this.addProcedureBtn = page.getByRole('button', { name: 'Add' });
        this.selectedProcedureHeading = page.getByRole('heading', { name: 'Selected Procedure(s)' });
        this.patientDueText = page.getByText('Patient Due:', { exact: true });
        this.invProcedureCell = page.getByRole('cell', { name: new RegExp(`Procedure ${proceduresInfo.procedureName} -`) });
        this.deleteProcedureBtn = page.locator(".fa-trash-alt");
        this.amountChangeNoticeOkbtn = page.locator("#amount-due-changed-notice-ok-button");
        this.invoiceContent = this.page.locator('.invoice-content');
        this.confirmDeleteProcedureBtn = page.getByRole('button', { name: 'Confirm' });
    }

    async addProcedure(): Promise<void> {
        await this.page.waitForURL(/products/);
        await this.page.waitForLoadState('domcontentloaded');
        await this.procedure.first().click();
        await this.addProcedureBtn.click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.selectedProcedureHeading.waitFor();

        await this.invoiceBase.saveContinueLink.click();
    }

    async addManualProcedure(procedureName: string): Promise<void> {
        await this.page.waitForURL(/products/);
        await this.page.waitForLoadState('domcontentloaded');
        await this.getProcedure(procedureName).click();
        await this.addProcedureBtn.click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.selectedProcedureHeading.waitFor();
        await this.invoiceBase.saveReviewLink.click();
    }

    async removeAndAddProcedure(procedureName: string) {
        await this.invoiceBase.editProseduresBtn.click();
        await this.deleteProcedureBtn.click();
        await this.confirmDeleteProcedureBtn.click();
        await this.getProcedure(procedureName).click();
        await this.addProcedureBtn.click();
        await this.page.waitForLoadState('domcontentloaded');
        await this.selectedProcedureHeading.waitFor();
        await this.invoiceBase.saveReviewLink.click();
        await this.amountChangeNoticeOkbtn.click();

    }

    getProcedure(procedureName: string) {
    return this.page.getByText(procedureName, { exact: true });
}

    async verifyProceduresInfo(invoiceId: string): Promise<void> {
        await this.page.waitForURL(invoiceId);
        await expect(this.invProcedureCell).toBeVisible();
    }

    async addProcedureViaAPI(invoiceId: string, procedureUrl: string, odFeeGid: string): Promise<void> {
        const procedureId = procedureUrl.split('/').pop();
        if (!procedureId) {
            console.error('Invalid procedure URL:', procedureUrl);
            return;
        }

        const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content');
        const cookies = await this.page.context().cookies();
        const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');
        const payload = `authenticity_token=${csrfToken}&purchased_product[product_id]=${procedureId}&purchased_product[target_type]=bilateral&purchased_product[discount_amount_dollars]=${proceduresInfo.omd_discount}&purchased_product[fac_discount_amount_dollars]=${proceduresInfo.partner_discount}&purchased_product[anesthesia_provider_discount_amount_dollars]=${proceduresInfo.partner_discount}&purchased_product[final_surgeon_fee_cents]=39500&purchased_product[final_comanagement_fee_cents]=10000&purchased_product[comanagement_fee_gid]=${odFeeGid}&purchased_product[final_facility_fee_cents]=300&purchased_product[final_anesthesia_provider_fee_cents]=300&purchased_product[patient_price_dollars]=50100`;

        const headers = {
            'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
            'cookie': cookieHeader,
            'x-csrf-token': csrfToken,
            'x-requested-with': 'XMLHttpRequest',
            'referer': this.page.url(),
        };


        const response = await this.page.request.post(
            `${invoiceId}/add_product`,
            { data: payload, headers }
        );

        if (!response.ok()) {
            throw new Error(`Procedure add API failed: ${response.status()} - ${await response.text()}`);
        }
    }

    async updateInvoiceProcedure(invoiceId: string, procedureUrl: string, odFeeGid: string): Promise<void> {
        await this.page.waitForURL(/products/);
        await this.page.waitForLoadState('domcontentloaded');
        await this.selectedProcedureHeading.waitFor();

        await this.addProcedureViaAPI(invoiceId, procedureUrl, odFeeGid);
        await this.invoiceBase.saveContinueLink.click();
    }

    async getInvoiceTotalAmount(): Promise<number> {
        const invoiceTotalText = await this.page.locator('.invoice-price .total').innerText();
        return this.parseAmount(invoiceTotalText);
    }

    async verifyInvoiceTotal(): Promise<number> {
        const invoiceContent = await this.page.locator('.invoice-content').innerText();

        const [omd, od, fac, anes] = await Promise.all([
            this.extractOmdTotal(invoiceContent),
            this.extractOdTotal(invoiceContent),
            this.extractFacilityTotal(invoiceContent),
            this.extractAnesthesiaTotal(invoiceContent),
        ]);

        const sum = omd + od + fac + anes;
        return sum;
    }

    async parseAmount(value: string | undefined): Promise<number> {
        if (!value) return 0;
        return parseFloat(value.replace(/[^0-9.-]+/g, '')) || 0;
    }

    async extractOmdTotal(invoiceContent: string): Promise<number> {
        const omdAcc = omdAccount[env];
        const block = invoiceContent.split(omdAcc)[1].split('\n');

        const amount = (block
            .find(line => line.includes('Total:')
                && !line.includes('Facility')
                && !line.includes('Anesthesia')))
            .split('Total:')[1].trim();
        return this.parseAmount(amount);
    }

    async extractOdTotal(invoiceContent: string): Promise<number> {
        const odAcc = odAccount[env];
        const amountLine = (invoiceContent
            .split(odAcc)[1].split('\n'))
            .find(line => line.trim()
                .startsWith('$'));
        return this.parseAmount(amountLine);
    }

    async extractFacilityTotal(invoiceContent: string): Promise<number> {
        const facAcc = facility[env];
        const block = invoiceContent.split(facAcc)[1].split('\n');

        const amount = (block
            .find(line => line.includes('Facility Total:')))
            .split('Facility Total:')[1].trim();
        return this.parseAmount(amount);
    }

    async extractAnesthesiaTotal(invoiceContent: string): Promise<number> {
        const anesAcc = anesthesia[env];
        const block = invoiceContent.split(anesAcc)[1].split('\n');

        const amount = (block
            .find(line => line.includes('Anesthesia Total:')))
            .split('Anesthesia Total')[1].trim();
        return this.parseAmount(amount);
    }

    async getExpectedOmdTotalFromProcedure(): Promise<number> {
        const omdFee = (parseFloat(proceduresInfo.bilateralFee) * 2) - (parseFloat(proceduresInfo.odBilateralFee) * 2);
        const omdDiscount = parseFloat(proceduresInfo.omd_discount);
        const omdAdjustment = parseFloat(proceduresInfo.adjustmentAmount);

        return omdFee - omdDiscount + omdAdjustment;
    }

    async getExpectedPartnerTotalFromProcedure(): Promise<number> {
        const partnerBilateralFee = (parseFloat(proceduresInfo.partnerBilateral) * 2);
        const partnerDiscount = parseFloat(proceduresInfo.partner_discount);
        const partnerAdj = parseFloat(proceduresInfo.adjustmentAmount);
        return partnerBilateralFee - partnerDiscount + partnerAdj;
    }
}