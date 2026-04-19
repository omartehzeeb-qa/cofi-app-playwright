import { Page, Locator, expect } from '@playwright/test';
import { OmdBasePage } from '@pages/omd/omd-base-page';

export type ActiveODDetails = {
    odName: string;
    practiceName: string;
    address: string;
    odFees: string;
    carecredit: string;
    alphaeon: string;
};

export type PausedODDetails = {
    odName: string;
    practiceName: string;
    pausedDate: string;
};

export class OmdOptometristsPage extends OmdBasePage {

    readonly activeODTab: Locator;
    readonly pausedODTab: Locator;
    readonly pausedOdHeading: Locator;
    readonly oDTable: Locator;
    readonly coManagingOdTab: Locator;
    readonly invoicesTab: Locator;
    readonly searchBox: Locator;
    readonly searchLocator: Locator;
    readonly customODFeeYes: Locator;
    readonly customCoManagementFeesHeading: Locator;

    constructor(page: Page) {
        super(page);
        this.activeODTab = page.getByRole('tab', { name: 'Active' });
        this.pausedODTab = page.getByRole('tab', { name: 'Paused' });
        this.pausedOdHeading = page.getByRole('heading', { name: 'Paused Co-Managing ODs' });

        this.oDTable = page.locator('#filter-list');

        this.coManagingOdTab = page.getByRole('tab', { name: 'Co-Managing ODs' });
        this.invoicesTab = page.getByRole('tab', { name: 'Invoices' });
        this.searchBox = page.getByRole('searchbox', { name: 'filter list' });
        this.searchLocator = page.locator('#ods-index-search-form');
        this.customODFeeYes = page.getByRole('link', { name: 'Yes' });
        this.customCoManagementFeesHeading = page.getByRole('heading', { name: 'Custom OD Co-Management Fees' });
    }

    async getActiveODsFromOMD(): Promise<ActiveODDetails[]> {
        await expect(this.oDTable).toBeVisible();
        const tableText = await this.oDTable.innerText();
        const allODs = this.extractOmdOdDetails<ActiveODDetails>(tableText, 'active');
        return allODs;
    }

    async goToPausedOdTab(): Promise<void> {
        await this.pausedODTab.click();
        await this.page.waitForURL('omd/partnerships/paused?spoke_type=optometry');
        await expect(this.pausedOdHeading).toBeVisible();
    }

    async getPausedODsFromOMD(): Promise<PausedODDetails[]> {
        const tableText = await this.oDTable.innerText();
        const allODs = this.extractOmdOdDetails<PausedODDetails>(tableText, 'paused');
        return allODs;
    }

    private extractOmdOdDetails<T extends ActiveODDetails | PausedODDetails>(fullText: string, type: 'active' | 'paused'): T[] {
        const rows = fullText
            .split('\n')
            .slice(1) // Skip header row
            .map(line => line.split('\t').map(cell => cell.trim()));

        if (type === 'active') {
            return rows
                .filter(parts => parts.length >= 6)
                .map(([odName, practiceName, address, odFees, carecredit, alphaeon]) =>
                ({
                    odName, practiceName, address, odFees, carecredit, alphaeon
                } as unknown as T));
        } else {
            return rows
                .filter(parts => parts.length >= 3)
                .map(([odName, practiceName, pausedDate]) =>
                ({
                    odName, practiceName, pausedDate
                } as unknown as T));
        }
    }

    async filterODsByName(searchText: string): Promise<void> {
        await this.searchBox.click();
        await this.searchBox.pressSequentially(searchText);
    }

    async sortODsByName(columnheader: 'Name' | 'Practice'): Promise<void> {
        await this.page.getByRole('columnheader', { name: columnheader }).click();
    }

    async clickOnPractice(practiceName: string): Promise<void> {
        await this.page.getByRole('link', { name: practiceName }).click();
        await this.page.waitForURL('/omd/partnerships/od_practice/**');
        await expect(this.page.getByRole('heading', { name: practiceName })).toBeVisible();
    }

    async verifyPracticeDetails(practiceAddress: string): Promise<void> {
        const addressText = await this.page.locator('address').first().innerText();
        const addressParts = practiceAddress.split(',').map(part => part.trim());
        for (const part of addressParts) {
            expect(addressText).toContain(part);
        }
    }

    async verifyODnameAndInvoices(odName: string): Promise<void> {
        await expect(this.page.locator('table td', { hasText: odName })).toBeVisible();
        await this.invoicesTab.click();
        await this.page.waitForURL(/\/omd\/partnerships\/od_practice\/.*\/invoices/);
        await expect(this.page.locator('table')).toBeVisible();
    }

    async verifyODHeaders(): Promise<string[]> {
        const tableText = await this.oDTable.innerText();
        const headerRow = tableText.split('\n')[0];
        const extractedHeaders = headerRow.split('\t').map(cell => cell.trim());
        
        return extractedHeaders;
    }

    async verifyCustomODFeeYesRedirection(): Promise<void> {
        await this.customODFeeYes.click();
        await this.page.waitForURL(/\/omd\/partnerships\/od_practice\/\d+\/edit/);
        await expect(this.page.getByRole('heading', { name: 'Edit Co-Managing OD' })).toBeVisible();
    }
}