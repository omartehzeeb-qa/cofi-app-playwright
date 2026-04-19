import { expect, Page, Locator } from "@playwright/test";
import { env, omdAccount, surgeon } from '@constants/constants';

export class DetailsPage {
    readonly page: Page;
    readonly practiceHeading: Locator;
    readonly admBusinessAddress: Locator;
    readonly editButton: Locator;
    readonly selectAccountType: Locator;
    readonly saveButton: Locator;
    readonly accountTypeDropdown: Locator;

    constructor(page: Page) {
        this.page = page;
        this.practiceHeading = page.getByRole('heading', { name: 'Practice' });
        this.admBusinessAddress = page.locator('#practice-content');
        this.editButton = page.getByRole('link', { name: 'Edit' });
        this.selectAccountType = page.locator("#omd_practice_account_type");
        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.accountTypeDropdown = page.getByRole('combobox', { name: 'Account Type' });
    }

    async getOmdPracticeDetails(): Promise<string> {
        await expect(this.practiceHeading).toBeVisible();
        await this.admBusinessAddress.waitFor();
        const adminOmdAddressText = await this.admBusinessAddress.innerText();
        return (await this.extractPracticeDetails(adminOmdAddressText));
    }

    async extractPracticeDetails(fullText: string): Promise<string> {
        return fullText
            .split('\n')
            .map(line => line.trim())
            .slice(fullText.split('\n').indexOf('Practice') + 1, fullText.split('\n').indexOf(''))
            .join('\n')
            .trim();
    }

    async changeAccountType(accountType: string) {
       
        await this.selectAccountType.selectOption(accountType);
        await this.saveButton.click();
        debugger;
        await this.page.waitForTimeout(3000);
    }

    async getAccountType(): Promise<string> {
        return await this.accountTypeDropdown.inputValue();
      }
    
}