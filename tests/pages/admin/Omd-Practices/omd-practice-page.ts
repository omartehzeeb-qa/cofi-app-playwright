import { Page, Locator } from "@playwright/test";
import { env, omdAccount } from '@constants/constants';
import { AdminBasePage } from "@pages/admin/admin-base-page";
import { SettingsTab } from "@pages/admin/Omd-Practices/tabs/settings";
import { DetailsPage } from "@pages/admin/Omd-Practices/tabs/details";
import { PeopleTab } from "@pages/admin/Omd-Practices/tabs/people";
import { ACHInfoTab } from "@pages/admin/Omd-Practices/tabs/ach-info";
import { PartnersTab } from "@pages/admin/Omd-Practices/tabs/partners";
export class OmdPracticePage extends AdminBasePage {

    readonly settingsTab: SettingsTab;
    readonly detailsPage: DetailsPage;
    readonly peopleTab: PeopleTab;
    readonly achInfoTab: ACHInfoTab;

    readonly omdPracticesHeader: Locator;
    readonly omdPracticeAcc: Locator;
    readonly newbbomdPracticeAcc: Locator;
    readonly adminHub: Locator;
    readonly partnersTab: PartnersTab;


    adminHubText: Promise<string>;

    constructor(page: Page) {
        super(page);
        this.settingsTab = new SettingsTab(page);
        this.detailsPage = new DetailsPage(page);
        this.peopleTab = new PeopleTab(page);
        this.achInfoTab = new ACHInfoTab(page);
        this.partnersTab = new PartnersTab(page);
        
        this.omdPracticesHeader = page.getByRole('heading', { name: 'OMD Practices' });
        this.omdPracticeAcc = page.getByRole('link', { name: omdAccount[env] });
        this.newbbomdPracticeAcc = page.getByRole('link', { name: 'Newbury Eye Specialists' });
        
    }

    async selectOmdPracticeAccount(): Promise<void> {
        await this.omdPracticeAcc.click();
        await this.page.waitForURL(/admin\/omd_practices/);
    }
    async selectnewbbOmdPracticeAccount(): Promise<void> {
        await this.newbbomdPracticeAcc.click();
        await this.page.waitForURL(/admin\/omd_practices/);
    }
   
}