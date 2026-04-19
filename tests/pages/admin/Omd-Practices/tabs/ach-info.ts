import { expect, Page, Locator } from "@playwright/test";

export class ACHInfoTab {
    readonly page: Page;
    readonly achInfoTab: Locator;
    readonly adminAchInfo: Locator;
    readonly SurgeonHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.achInfoTab = page.getByRole('tab', { name: 'Merchant + ACH Info' });
        this.adminAchInfo = page.locator('#mor_and_ach_info-content', { hasText: 'ACH Info Provided' });
    }

    async getOmdAchInfo(): Promise<{ bankName: string; accountType: string; accountNumber: string; routingNumber: string }> {
        await this.achInfoTab.click();
        await this.page.waitForURL(/admin\/omd_practices\/.*#mor-and-ach-info/);
        const achText = await this.adminAchInfo.innerText();      
        return this.extractBankDetails(achText);
      }

    async extractBankDetails(fullText: string) {
        const getValue = (label: string) =>
            fullText
            .split('\n')
            .map(line => line.trim())
            .find(line => line.startsWith(label))?.split(':')[1].trim() || '';
      
        return {
            bankName: getValue('Bank Name'),
            accountType: getValue('Account Type'),
            accountNumber: getValue('Account Number'),
            routingNumber: getValue('Routing Number')
        };
      }
    

}