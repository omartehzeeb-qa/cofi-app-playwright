import { test as base, BrowserContext, Page } from '@playwright/test';
import { OmdDashboardPage } from '@pages/omd/omd-dashboard-page';
import { InvoicePage } from '@pages/omd/invoices/invoice-page';
import { OmdSettingsPage } from '@pages/omd/omd-settings-page';
import { OmdProceduresPage } from '@pages/omd/omd-procedures-page';
import { AUTH_STATES } from '@playwright-config';
import{InvoiceBasePage} from '@pages/omd/invoices/invoice-base-page'

interface InvoiceSetupFixture {
  invoicePage: InvoicePage;
  invoiceId: string;
  procedureUrl: string;
  omdProceduresPage: OmdProceduresPage;
}
interface OmdFixtures {
  omdContext: BrowserContext;
  omdPage: Page;
  omdDashboardPage: OmdDashboardPage;
  invoiceSetup: InvoiceSetupFixture;
  reqFieldsSettings: string;
  invoiceBasePage: InvoiceBasePage;
}

export const test = base.extend<OmdFixtures & { storageStatePath: string }>({

  storageStatePath: [AUTH_STATES.OMD, { option: true }],

  omdContext: async ({ browser, storageStatePath }, use) => {
    const context = await browser.newContext({
      storageState: storageStatePath
    });
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await use(context);
    await context.close();
  },

  omdPage: async ({ omdContext }, use) => {
    const page = await omdContext.newPage();

    const originalGoto = page.goto.bind(page);
    page.goto = async (url) => {
      return originalGoto(url, { waitUntil: 'commit' });
    };
    
    await page.goto('/');

    const originalWaitForURL = page.waitForURL.bind(page);
    page.waitForURL = async (url) => {
      return originalWaitForURL(url, { waitUntil: 'commit'});
    };
    
    await use(page);
    await page.close();
  },

  omdDashboardPage: async ({ omdPage }, use) => {
    const dashboardPage = new OmdDashboardPage(omdPage);
    await use(dashboardPage);
    await dashboardPage.page.close();
  },
  invoiceBasePage: async({omdPage}, use) => {
    const  basePage = new InvoiceBasePage(omdPage);
    await use(basePage);
    // await basePage.page.close();

  },

  reqFieldsSettings: ['Unset required fields', { option: true }],
  
  invoiceSetup: async ({ omdPage, reqFieldsSettings }, use) => {
    let invoiceId = '';
    const invoicePage = new InvoicePage(omdPage);
    const invoiceSetting = new OmdSettingsPage(omdPage);
    const omdProceduresPage = new OmdProceduresPage(omdPage);

    const procedureUrl = await omdProceduresPage.createProcedure();
    
    if (reqFieldsSettings == 'Unset required fields') {
      await invoiceSetting.updateInvSettings(false, false);
      invoiceId = await invoicePage.createInvoice('withoutReqFields');
    }
    else if (reqFieldsSettings == 'Set required fields') {
      await invoiceSetting.updateInvSettings(true, true);
      invoiceId = await invoicePage.createInvoice('withReqFields');
    }

    await use({ invoicePage, invoiceId, procedureUrl, omdProceduresPage });

    //Clean Up
    await omdProceduresPage.archiveProcedureById(procedureUrl);
    await invoicePage.deleteInvoice(invoiceId);

    //reset to default settings
    await invoiceSetting.updateInvSettings(false, false);
  }

});