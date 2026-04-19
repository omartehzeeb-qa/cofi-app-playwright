import { Page, Locator, expect } from '@playwright/test';
import { OmdBasePage } from '@pages/omd/omd-base-page';
import { proceduresInfo, referringOd, anesthesia, facility, env } from '@constants/constants';

export class OmdProceduresPage extends OmdBasePage {
    readonly addProcedureBtn: Locator;
    readonly addNewProcedureHeading: Locator;

    //fill procedure form
    readonly procedureName: Locator;
    readonly unilateralFee: Locator;
    readonly bilateralFee: Locator;
    readonly saveBtn: Locator;

    //verify procedure creation
    readonly procedurePreviewName: Locator;

    //archived procedures tab
    readonly editBtn: Locator;
    readonly archiveBtn: Locator;
    readonly confirmBtn: Locator;

    readonly archivedProcedureBanner: Locator;

    constructor(page: Page) {
        super(page);
        this.addProcedureBtn = page.getByRole('link', { name: 'Add Procedure' });
        this.addNewProcedureHeading = page.getByRole('heading', { name: 'Add New Procedure' });

        this.procedureName = page.getByRole('textbox', { name: 'Name' });
        this.unilateralFee = page.getByRole('textbox', { name: 'Unilateral' });
        this.bilateralFee = page.getByRole('textbox', { name: 'Bilateral' });
        this.saveBtn = page.getByRole('button', { name: 'Save' });
        this.procedurePreviewName = page.getByText('testProcedure');

        this.archivedProcedureBanner = page.getByText('Procedure has been archived');
        this.editBtn = page.getByRole('link', { name: 'Edit' });
        this.archiveBtn = page.getByRole('link', { name: 'Archive' });
        this.confirmBtn = page.getByRole('button', { name: 'Confirm' });
    }

    async goToNewProcedurePage(): Promise<void> {
        await this.page.goto('/omd/products/new');
        await this.addNewProcedureHeading.waitFor();
    }

    async fillProcedureInfo(name: string): Promise<void> {
        await this.procedureName.fill(name);
        await this.unilateralFee.fill(proceduresInfo.unilateralFee);
        await this.bilateralFee.fill(proceduresInfo.bilateralFee);
        await this.saveBtn.click();
    }

    async verifyProcedureCreation(name: string): Promise<void> {
        const createdProcedure = this.page.getByText(name, { exact: true });
        await expect(createdProcedure).toBeVisible();
    }

    async archiveProcedure(): Promise<void> {
        await this.editBtn.click();
        await this.page.waitForURL(/\/omd\/products\/.*\/edit/);
        await this.archiveBtn.click();
        await this.confirmBtn.click();
    }

    async createProcedure(): Promise<string> {

        // Dynamically fetch cookies
        const cookies = await this.page.context().cookies();
        const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');

        // Dynamically fetch CSRF token from the page
        const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content');

        // Make the POST request with dynamic data
        const response = await this.page.request.post('/omd/products', {
            data: `authenticity_token=${csrfToken}&product[omd_practice_id]=dc59bd80-df68-4d12-afd3-c4c28c7f426e&product[name]=${proceduresInfo.procedureName}
            &product[subtitle]=&product[invoice_footer_message]=&product[unilateral_surgeon_fee_dollars]=${proceduresInfo.unilateralFee}
            &product[bilateral_surgeon_fee_dollars]=${proceduresInfo.bilateralFee}&product[surgeons_fee_descriptor]=&commit=Save`,
            headers: {
                'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                cookie: cookieHeader,
                'x-csrf-token': csrfToken,
            },
        });

        if (!response.ok()) {
            console.error('Failed to create procedure:', response.status(), await response.text());
        }
        return response.url();
    }

    async archiveProcedureById(procedureId: string): Promise<void> {

        // Dynamically fetch cookies
        const cookies = await this.page.context().cookies();
        const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');

        // Dynamically fetch CSRF token from the page
        const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content');

        // Make the DELETE request with dynamic data
        const response = await this.page.request.post(procedureId, {
            data: `_method=delete&authenticity_token=${csrfToken}`,
            headers: {
                accept: 'text/vnd.turbo-stream.html, text/html, application/xhtml+xml',
                'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                cookie: cookieHeader,
                'user-agent': await this.page.evaluate(() => navigator.userAgent),
                'x-csrf-token': csrfToken,
            },
        });

        if (!response.ok()) {
            console.error('Failed to delete procedure:', response.status(), await response.text());
        }
    }

    async extractFacilityId(): Promise<string> {
        const container = this.page.locator('.card-body', {
            has: this.page.getByRole('heading', { name: facility[env] })
        });
        const editButton = container.getByRole('link', { name: 'Edit' });
        const ascProductId = await editButton.getAttribute('data-id');

        if (!ascProductId) throw new Error('No asc_product.id found in first facility block');
        return ascProductId;
    }

    async extractAnesthesiaId(): Promise<string> {
        const container = this.page.locator('.card-body', {
            has: this.page.getByRole('heading', { name: anesthesia[env] })
        });
        const editButton = container.getByRole('link', { name: 'Edit' });
        const serviceProviderProductId = await editButton.getAttribute('data-id');

        if (!serviceProviderProductId) {
            throw new Error('No service_provider_product.id found in anesthesia block');
        }

        return serviceProviderProductId;
    }

    async extractOdComanagementId(): Promise<string> {
        const container = this.page.locator('[id^="co_management_fees_for_product_"]').first();
        const editBtn = container.getByRole('link', { name: 'Edit' }).first();
        const comanagementId = await editBtn.getAttribute('data-id');

        if (!comanagementId) {
            throw new Error('OD Co-Management Fee ID not found');
        }
        return `gid://app/CoManagementFee/${comanagementId}`;
    }

    async addODFees(procedureUrl: string, csrfToken: string, cookieHeader: string): Promise<string> {
        const procedureId = procedureUrl.split('/').pop();
        if (!procedureId) throw new Error('Invalid procedure URL');

        const response = await this.page.request.post(
            `${procedureUrl}/co_management_fees`,
            {
                data: `authenticity_token=${csrfToken}&co_management_fee[product_id]=${procedureId}&co_management_fee[name]=${referringOd.qa.OdPractice}&co_management_fee[invoice_description]=&co_management_fee[fee_type]=flat&co_management_fee[flat_fee_value]=${proceduresInfo.odUnilateralFee}&co_management_fee[flat_fee_value_variant]=${proceduresInfo.odBilateralFee}&commit=Save`,
                headers: {
                    'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                    cookie: cookieHeader,
                    'user-agent': await this.page.evaluate(() => navigator.userAgent),
                    'x-csrf-token': csrfToken,
                },
            }
        );

        if (!response.ok()) {
            console.error('Failed to add OD fee:', response.status(), await response.text());
        }

        // Navigate again only to extract the newly created ID for OD
        await this.page.goto(procedureUrl);
        const comanagementId = await this.extractOdComanagementId();
        return comanagementId;
    }

    async addFacilityFee(procedureUrl: string, csrfToken: string, cookieHeader: string): Promise<void> {
        await this.page.goto(`${procedureUrl}#facility-fees`);

        const ascProductId = await this.extractFacilityId();

        const response = await this.page.request.post(
            `/omd/asc_products/${ascProductId}`,
            {
                data: `_method=patch&authenticity_token=${csrfToken}&asc_product[asc_product_line_items_attributes][1][line_no]=1&asc_product[asc_product_line_items_attributes][1][id]=&asc_product[asc_product_line_items_attributes][1][description]=test&asc_product[asc_product_line_items_attributes][1][unilateral_fee_dollars]=${proceduresInfo.partnerUnilateral}&asc_product[asc_product_line_items_attributes][1][bilateral_fee_dollars]=${proceduresInfo.partnerBilateral}&asc_product[unilateral_fee_dollars]=${proceduresInfo.partnerUnilateral}&asc_product[bilateral_fee_dollars]=${proceduresInfo.partnerBilateral}&commit=Save`,
                headers: {
                    'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                    cookie: cookieHeader,
                    'user-agent': await this.page.evaluate(() => navigator.userAgent),
                    'x-csrf-token': csrfToken || '',
                },
            }
        );

        if (!response.ok()) {
            console.error('Failed to add Facility fees:', response.status(), await response.text());
        }
    }

    async addAnesthesiaFee(procedureId: string, csrfToken: string, cookieHeader: string): Promise<void> {
        await this.page.goto(`${procedureId}#anesthesia_provider-fees`);

        const serviceProviderProductId = await this.extractAnesthesiaId();

        const response = await this.page.request.post(
            `/omd/service_provider_products/${serviceProviderProductId}`,
            {
                data: `_method=patch&authenticity_token=${csrfToken}&service_provider_product[service_provider_product_line_items_attributes][1][line_no]=1&service_provider_product[service_provider_product_line_items_attributes][1][id]=&service_provider_product[service_provider_product_line_items_attributes][1][description]=test&service_provider_product[service_provider_product_line_items_attributes][1][unilateral_fee_dollars]=${proceduresInfo.partnerUnilateral}&service_provider_product[service_provider_product_line_items_attributes][1][bilateral_fee_dollars]=${proceduresInfo.partnerBilateral}&service_provider_product[unilateral_fee_dollars]=${proceduresInfo.partnerUnilateral}&service_provider_product[bilateral_fee_dollars]=${proceduresInfo.partnerBilateral}&commit=Save`,
                headers: {
                    'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                    cookie: cookieHeader,
                    'user-agent': await this.page.evaluate(() => navigator.userAgent),
                    'x-csrf-token': csrfToken || '',
                },
            }
        );

        if (!response.ok()) {
            console.error('Failed to add Anesthesia fees:', response.status(), await response.text());
        }
    }

    async addPartnerFeesInProcedure(procedureUrl: string): Promise<string> {
        const procedureId = procedureUrl.split('/').pop();
        if (!procedureId) throw new Error('Invalid procedure URL');

        await this.page.goto(procedureUrl);

        // Extract CSRF token and cookies once
        const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content');
        const cookies = await this.page.context().cookies();
        const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');

        const comanagementId = await this.addODFees(procedureUrl, csrfToken, cookieHeader);
        await this.addFacilityFee(procedureUrl, csrfToken, cookieHeader);
        await this.addAnesthesiaFee(procedureUrl, csrfToken, cookieHeader);

        return comanagementId;
    }

}