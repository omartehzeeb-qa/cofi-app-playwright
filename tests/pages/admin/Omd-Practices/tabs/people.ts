import { expect, Page, Locator } from "@playwright/test";
export class PeopleTab {
    readonly page: Page;
    readonly omdPeopleTab: Locator;
    readonly SurgeonHeading: Locator;
    readonly adminSurgeonTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.omdPeopleTab = page.getByRole('tab', { name: 'People' });
        this.SurgeonHeading = page.getByRole('heading', { name: 'Surgeons' });
        this.adminSurgeonTable = page.locator('#people-content');
    }

    async getOmdSurgeonDetails(): Promise<string | object> {
        await this.omdPeopleTab.click();
        await expect(this.page).toHaveURL(/admin\/omd_practices\/.*#people/);
        await expect(this.SurgeonHeading).toBeVisible();
        const surgeonData = await this.adminSurgeonTable.innerText();
        const surgeonDetails = await this.extractSurgeonDetails(surgeonData);
        return surgeonDetails;
    }

    async extractSurgeonDetails(fullText: string): Promise<object[]> {
        // Slice data between "New Surgeon" and "Users"
        const startIndex = fullText.indexOf('New Surgeon');
        const endIndex = fullText.indexOf('Users');
        const surgeonData = fullText.slice(startIndex, endIndex);
    
        // Extract rows and process surgeon details
        const rows = surgeonData.split('\n').slice(2); // Skip "New Surgeon" header
        const surgeons = rows
            .map(line => {
                const [name, phone, email] = line.split('\t').map(cell => cell.trim());
                return { name, phone, email };
            })
            .filter(surgeon => surgeon.name && surgeon.name.toLowerCase() !== 'edit'); // Exclude empty names and 'Edit'
        
        return surgeons;
    }
}