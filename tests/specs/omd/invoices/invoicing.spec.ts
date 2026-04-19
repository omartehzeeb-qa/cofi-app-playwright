import { test } from '@fixtures/omdFixtures';
import { testUser, proceduresInfo } from '@constants/constants';
import { testAccounts } from '@constants/creds';
import { expect } from '@playwright/test';

test.describe('OMD full invoice tests', () => {

  test('should update patient first and last name on the invoice', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.patient.updatePatientInfo(invoiceId);
    await invoicePage.verifyPatientInfo(invoiceId, 'fullName');
  });

  test('should update OD, facility and anesthesia partners on the invoice', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.partners.updatePartnersInfo(invoiceId, 'basic');
    await invoicePage.partners.verifyPartnerInfo(invoiceId, 'Optometrist');
    await invoicePage.partners.verifyPartnerInfo(invoiceId, 'Facility');
    await invoicePage.partners.verifyPartnerInfo(invoiceId, 'Anesthesia');
  });

  test('should update procedure on the invoice', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.procedures.verifyProceduresInfo(invoiceId);
  });

  test('Should print an invoice and verify account, first and last name on pdf', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.printInvoice(invoiceId);
    await invoicePage.verifyInvoicePdf(invoiceId, (testAccounts.omd_account, testUser.firstName, testUser.lastName));
  });

  test('Should send invoice via email and verify last sent date', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.verifySendInvoice(invoiceId);
  });

  test('Should copy email invoice link and process payment using "Pay By Card"', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;

    await test.step('Copy email invoice link and Pay By Card', async () => {
      const copyLink = await invoicePage.copyLinkEmail(invoiceId);
      await invoicePage.gotoCopiedLink(invoiceId, copyLink);
      await invoicePage.payWithOneCard.payByCardEmailLink();
    });

    await test.step('Verify payment page', async () => {
      await invoicePage.page.getByText('Paid').waitFor();
      await expect(invoicePage.page.getByText('We have emailed a copy of your receipt to')).toBeVisible();
      await expect(invoicePage.page.getByText('Bill To', { exact: true })).toBeVisible();
      await expect(invoicePage.page.getByRole('link', { name: 'Download Invoice PDF' })).toBeVisible();
    });
  });

  test('Should copy email invoice link and process payment using "Pay By Check"', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;

    await test.step('Copy email invoice link and Pay By Check', async () => {
      const copyLink = await invoicePage.copyLinkEmail(invoiceId);
      await invoicePage.gotoCopiedLink(invoiceId, copyLink);
      await invoicePage.paytWithAch.payByCheckEmailLink();
    });

    await test.step('Verify payment page', async () => {
      await invoicePage.page.getByText('Payment In Process').waitFor();
      await expect(invoicePage.page.getByText('We have emailed a copy of your receipt to')).toBeVisible();
      await expect(invoicePage.page.getByText('Bill To', { exact: true })).toBeVisible();
      await expect(invoicePage.page.getByRole('link', { name: 'Download Invoice PDF' })).toBeVisible();
    });
  });

  test('Should process payment using "Pay with Card" option and verify status', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.payWithOneCard.processPaymentWithCard(invoiceId);
    await invoicePage.invoiceBase.verifyPaymentSuccess('card');
    await expect(invoicePage.page.getByText('Payment in Process', { exact: true })).not.toBeVisible();
    await expect(invoicePage.page.getByText('Approved', { exact: true })).toBeVisible();
  });

  test('Should process payment using "Pay with Split Card" option and verify status', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.paytWithSplitCard.processPaymentWithSplitCard(invoiceId);
    await invoicePage.invoiceBase.verifyPaymentSuccess('split');
    await expect(invoicePage.page.getByText('Payment in Process', { exact: true })).not.toBeVisible();
    await expect(invoicePage.page.getByText('Approved', { exact: true })).toBeVisible();
  });

  test('Should process payment using "Pay By Check" option and verify status', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.paytWithAch.processPaymentWithACH(invoiceId);
    await invoicePage.invoiceBase.verifyPaymentSuccess('check');
    await expect(invoicePage.page.getByText('Payment in Process', { exact: true })).not.toBeVisible();
    await expect(invoicePage.page.getByText('Pending', { exact: true }).first()).toBeVisible();
  });

  test('Should export unpaid invoices as CSV and verify its structure and data', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;

    await test.step('Navigate to unpaid invoices', async () => {
      await invoicePage.invoiceBase.goToUnpaidInvoices();
      await invoicePage.restoreDefaultColumns('unpaid');
    });

    //Download the CSV file
    const { filePath } = await invoicePage.invoiceBase.downloadInvoices('unpaid');

    await test.step('Export and verify CSV file structure for unpaid invoices', async () => {
      await invoicePage.invoiceBase.verifyCsvHeaders('unpaid', filePath);
    });

    await test.step('Validate CSV data matches expectations', async () => {
      const expectedInvoiceNum = await invoicePage.invoiceBase.getInvoiceNum(invoiceId, 'unpaid');
      const csvData = await invoicePage.invoiceBase.getCsvData(invoiceId, 'unpaid', filePath);
      expect(csvData['Invoice #'], 'Invoice number should match').toEqual(expectedInvoiceNum);
      expect(csvData.Patient, 'Patient name should contain first and last name').toMatch(invoicePage.fullName);
    });
  });

  test('Should download paid invoices as CSV and verify its structure and data', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;

    await test.step('Process payment with card and navigate to paid invoices', async () => {
      await invoicePage.payWithOneCard.processPaymentWithCard(invoiceId);
      await invoicePage.invoiceBase.clickPaidInvoices();
      await invoicePage.restoreDefaultColumns('paid');
    });

    //Download the CSV file
    const { filePath } = await invoicePage.invoiceBase.downloadInvoices('paid');

    await test.step('Download and verify CSV file structure', async () => {
      await invoicePage.invoiceBase.verifyCsvHeaders('paid', filePath);
    });

    await test.step('Validate CSV data matches expectations', async () => {
      const expectedInvoiceNum = await invoicePage.invoiceBase.getInvoiceNum(invoiceId, 'paid');
      const csvData = await invoicePage.invoiceBase.getCsvData(invoiceId, 'paid', filePath);
      expect(csvData['Invoice #'], 'Invoice number should match').toEqual(expectedInvoiceNum);
      expect(csvData.Patient, 'Patient name should contain first and last name').toMatch(invoicePage.fullName);
    });
  });

  test.only('should create full invoice with OD, bilateral procedure, discount, adjustment and verify amount on invoice page', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId, procedureUrl } = invoiceSetup;

    let comanagementId = await invoiceSetup.omdProceduresPage.addPartnerFeesInProcedure(procedureUrl);

    await test.step('Add OD, Facility and Anesthesia partners on Invoice', async () => {
      await invoicePage.partners.updatePartnersInfo(invoiceId, 'full');
    });

    await test.step('Add Procedure on invoice with OMD and partner discounts', async () => {
      await invoicePage.procedures.updateInvoiceProcedure(invoiceId, procedureUrl, comanagementId);
    });

    await test.step('Add Adjustment amount for OMD on invoice', async () => {
      await invoicePage.adjustments.saveAdjustments(true);
      await invoicePage.verifyInvoicePage();
    });

    await test.step('Verify OMD and Partner amounts on invoice page', async () => {
      const invoiceContent = await invoicePage.procedures.invoiceContent.innerText()

      // get expected amounts
      const omdExpected = await invoicePage.procedures.getExpectedOmdTotalFromProcedure();
      const partnerExpected = await invoicePage.procedures.getExpectedPartnerTotalFromProcedure();
      const odExpected = (parseFloat(proceduresInfo.odBilateralFee) * 2);

      // extract Displayed amounts
      const omdDisplayed = await invoicePage.procedures.extractOmdTotal(invoiceContent);
      const facDisplayed = await invoicePage.procedures.extractFacilityTotal(invoiceContent);
      const anesDisplayed = await invoicePage.procedures.extractAnesthesiaTotal(invoiceContent);
      const odDisplayed = await invoicePage.procedures.extractOdTotal(invoiceContent);

      //verify displayed amounts are equal to the amounts present on Procedure
      expect(omdDisplayed).toEqual(omdExpected);
      expect(facDisplayed).toEqual(partnerExpected);
      expect(anesDisplayed).toEqual(partnerExpected);
      expect(odDisplayed).toEqual(odExpected);
    });

    await test.step('Verify amount due on invoice page', async () => {
      const totalDisplayed = await invoicePage.procedures.getInvoiceTotalAmount();
      const totalExpected = await invoicePage.procedures.verifyInvoiceTotal();
      expect(totalDisplayed).toEqual(totalExpected);
    });

  });

  test('Should successfully refund an approved invoice payment in full', async ({ invoiceSetup, invoiceBasePage }) => {

    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.payWithOneCard.processPaymentWithCard(invoiceId);
    await invoicePage.invoiceBase.verifyPaymentSuccess('card');
    await expect(invoicePage.page.getByText('Payment in Process', { exact: true })).not.toBeVisible();
    await expect(invoicePage.page.getByText('Approved', { exact: true })).toBeVisible();

    await invoiceBasePage.refundEntirePayment();
    await invoiceBasePage.verifyRefundInitiated();

  })

});