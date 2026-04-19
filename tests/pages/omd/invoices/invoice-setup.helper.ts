import { Page } from '@playwright/test';
import { InvoicePage } from '@pages/omd/invoices/invoice-page';
import { OmdSettingsPage } from '@pages/omd/omd-settings-page';
import { OmdProceduresPage } from '@pages/omd/omd-procedures-page';

export async function createInvoiceWithSettings(
  page: Page,
  options: {
    requiredFields: boolean;
  }
) {
  const invoicePage = new InvoicePage(page);
  const invoiceSetting = new OmdSettingsPage(page);
  const omdProceduresPage = new OmdProceduresPage(page);

  const procedureUrl = await omdProceduresPage.createProcedure();

  if (options.requiredFields) {
    await invoiceSetting.updateInvSettings(true, true);
  } else {
    await invoiceSetting.updateInvSettings(false, false);
  }

  const invoiceId = await invoicePage.createInvoiceforPOAccount(
    options.requiredFields ? 'withReqFields' : 'withoutReqFields'
  );

  return {
    invoicePage,
    invoiceId,
    procedureUrl,
    omdProceduresPage
  };
}
