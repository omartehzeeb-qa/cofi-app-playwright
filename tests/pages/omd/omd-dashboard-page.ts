import { Page, Locator } from '@playwright/test';
import { OmdBasePage } from '@pages/omd/omd-base-page';
import { OmdSettingsPage } from '@pages/omd/omd-settings-page';
import { OmdProceduresPage } from './omd-procedures-page';
import { OmdDepositsPage } from './omd-deposits-page';
import { OmdOptometristsPage } from './omd-optometrists-page';


export class OmdDashboardPage extends OmdBasePage {
  readonly cardNewInvoice: Locator;
  readonly cardProcessPayments: Locator;
  readonly cardPostDeposits: Locator;
  readonly providerSearch: Locator;
  readonly noResultsMessage: Locator;
  readonly quickLookupHeading: Locator;
  
  readonly omdSettingsPage: OmdSettingsPage; 
  readonly omdProceduresPage: OmdProceduresPage;
  readonly omdDepositsPage: OmdDepositsPage;
  
  readonly omdOptometristPage: OmdOptometristsPage;

  constructor(page: Page) {
    super(page);
    this.omdSettingsPage = new OmdSettingsPage(page);
    this.omdProceduresPage = new OmdProceduresPage(page);
    this.omdDepositsPage = new OmdDepositsPage(page);
    this.omdOptometristPage = new OmdOptometristsPage(page); 
    
    this.cardNewInvoice = page.getByText('Set up a new invoice.', { exact: true });
    this.cardProcessPayments = page.getByText('Process payments.', { exact: true });
    this.cardPostDeposits = page.getByText('Post deposits.', { exact: true });
    this.providerSearch = page.getByRole('textbox', { name: 'Enter Provider\'s Name' });
    this.noResultsMessage = page.locator('#no-results-message');
    this.quickLookupHeading = page.getByRole('heading', { name: 'Quick Lookup Results' });
    
  }

  async clickSetUpNewInvoice(): Promise<void> {
    await this.cardNewInvoice.click();
  }

  async clickProcessPayments(): Promise<void> {
    await this.cardProcessPayments.click();
  }

  async clickPostDeposits(): Promise<void> {
    await this.cardPostDeposits.click();
  }

  async searchProvider(keyword: string): Promise<void> {
    await this.providerSearch.click();
    await this.providerSearch.fill(keyword);
  }
}