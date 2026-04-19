import { test as omdTest } from '@fixtures/omdFixtures';
import { test as adminTest } from '@fixtures/adminFixtures';
import { expect, mergeTests } from '@playwright/test';
import { defaultListPageColumns } from '@constants/constants';
import { OmdDashboardPage } from '@pages/omd/omd-dashboard-page';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';
import { AUTH_STATES } from '@playwright-config';
import { createInvoiceWithSettings } from '@pages/omd/invoices/invoice-setup.helper';

const test = mergeTests(omdTest, adminTest);

test.describe.serial('Omd unpaid and paid invoices table tests', () => {
    // test.use({ storageStatePath: AUTH_STATES.omdNew });
    test('Verify omd partnered with facility only then unpaid invoices table show expected default column', async ({ adminOmdPractices, omdDashboardPage }) => {
        await test.step('As an admin verify saved payment toggle is off', async () => {
            await adminOmdPractices.selectOmdPracticeAccount();
            await adminOmdPractices.settingsTab.verifySavedPaymnetInfo(false);
        });

        await test.step('As an admin verify omd only partnered with facility', async () => {
            await adminOmdPractices.partnersTab.goToPartnersTab();
            await adminOmdPractices.partnersTab.suspendPartners('od');
            await adminOmdPractices.partnersTab.activatePartner('fac');
            await adminOmdPractices.partnersTab.suspendPartners('anes');
        });

        await test.step('As an OMD user go to unpaid invoices table and verify default columns', async () => {
            await omdDashboardPage.restoreDefaultColumns('unpaid');
            await omdDashboardPage.goToUnpaidInvoices();
            await Promise.all(
                defaultListPageColumns.unpaid.map(columnName =>
                    expect(omdDashboardPage.page
                        .getByRole('columnheader', { name: columnName, exact: true }))
                        .toBeVisible()
                )
            );
        });

        await test.step('As an OMD user go to paid invoices table and verify default columns', async () => {
            await omdDashboardPage.restoreDefaultColumns('paid');
            await omdDashboardPage.goToPaidInvoices();
            await Promise.all(
                defaultListPageColumns.paid.map(columnName =>
                    expect(omdDashboardPage.page
                        .getByRole('columnheader', { name: columnName, exact: true }))
                        .toBeVisible()
                )
            );
        });

    });

    test('Verify omd partnered with OD and facility only then unpaid invoices table show expected default column', async ({ adminOmdPractices, omdDashboardPage }) => {
        await test.step('As an admin verify saved payment toggle is off', async () => {
            await adminOmdPractices.selectOmdPracticeAccount();
            await adminOmdPractices.settingsTab.verifySavedPaymnetInfo(false);
        });

        await test.step('As an admin verify omd only partnered with OD and facility', async () => {
            await adminOmdPractices.partnersTab.goToPartnersTab();
            await adminOmdPractices.partnersTab.activatePartner('od');
            await adminOmdPractices.partnersTab.activatePartner('fac');
            await adminOmdPractices.partnersTab.suspendPartners('anes');
        });

        await test.step('As an OMD user go to unpaid invoices table and verify default columns', async () => {
            await omdDashboardPage.restoreDefaultColumns('unpaid');
            await omdDashboardPage.goToUnpaidInvoices();
            await Promise.all(
                defaultListPageColumns.unpaid.map(columnName =>
                    expect(omdDashboardPage.page
                        .getByRole('columnheader', { name: columnName, exact: true }))
                        .toBeVisible()
                )
            );
        });

        await test.step('As an OMD user go to paid invoices table and verify default columns', async () => {
            await omdDashboardPage.restoreDefaultColumns('paid');
            await omdDashboardPage.goToPaidInvoices();
            await Promise.all(
                defaultListPageColumns.paid.map(columnName =>
                    expect(omdDashboardPage.page
                        .getByRole('columnheader', { name: columnName, exact: true }))
                        .toBeVisible()
                )
            );
        });
    });

    test('Verify omd partnered with OD,facility and anes then unpaid invoices table show expected default column', async ({ adminOmdPractices, omdDashboardPage }) => {
        await test.step('As an admin verify saved payment toggle is off', async () => {
            await adminOmdPractices.selectOmdPracticeAccount();
            await adminOmdPractices.settingsTab.verifySavedPaymnetInfo(false);
        });

        await test.step('As an admin verify omd only partnered with OD and facility', async () => {
            await adminOmdPractices.partnersTab.goToPartnersTab();
            await adminOmdPractices.partnersTab.activatePartner('od');
            await adminOmdPractices.partnersTab.activatePartner('fac');
            await adminOmdPractices.partnersTab.activatePartner('anes');
        });

        await test.step('As an OMD user go to unpaid invoices table and verify default columns', async () => {
            await omdDashboardPage.restoreDefaultColumns('unpaid');
            await omdDashboardPage.goToUnpaidInvoices();
            await Promise.all(
                defaultListPageColumns.unpaid.map(columnName =>
                    expect(omdDashboardPage.page
                        .getByRole('columnheader', { name: columnName, exact: true }))
                        .toBeVisible()
                )
            );
        });

        await test.step('As an OMD user go to paid invoices table and verify default columns', async () => {
            await omdDashboardPage.restoreDefaultColumns('paid');
            await omdDashboardPage.goToPaidInvoices();
            await Promise.all(
                defaultListPageColumns.paid.map(columnName =>
                    expect(omdDashboardPage.page
                        .getByRole('columnheader', { name: columnName, exact: true }))
                        .toBeVisible()
                )
            );
        });
    });

    test("Verify user is able to filter invoice by giving full paid date in Filter", async ({ omdDashboardPage, invoiceSetup }) => {

        const { invoicePage, invoiceId } = invoiceSetup;
        // Process payment
        await invoicePage.payWithOneCard.processPaymentWithCard(invoiceId);
        await invoicePage.invoiceBase.verifyPaymentSuccess('card');
        await expect(invoicePage.page.getByText('Payment in Process', { exact: true })).not.toBeVisible();
        await expect(invoicePage.page.getByText('Approved', { exact: true })).toBeVisible();

        // Get invoice data
        const invoiceData = await invoicePage.invoiceBase.invoiceData(invoiceId, "receipt");

        // Extract only the date
        const dateOnlyMatch = invoiceData.text.match(/Date Paid:\s*([0-9/]+)/);
        const datePaid = dateOnlyMatch[1]
        await omdDashboardPage.goToPaidInvoices();
        await invoicePage.invoiceBase.filterSearchBy(datePaid);
        await invoicePage.invoiceBase.verifyFilterResult("Date Paid", datePaid);
    });

    test('verify double charge on saved payments is not appearing when adding then removing products', async ({ adminOmdPracticeWithPOSettings, omdPage }) => {

        const { invoicePage, invoiceId } = await createInvoiceWithSettings(omdPage, { requiredFields: false });

        await invoicePage.payWithOneCard.SaveprocessPaymentWithCardInfo(invoiceId);
        await invoicePage.procedures.removeAndAddProcedure('testProcedure_boo reflecting for');
        await invoicePage.payWithOneCard.PaybySavedCardInfo();

        await expect(invoicePage.page.getByText('Payment in Process', { exact: true })).not.toBeVisible();

        await expect(invoicePage.page.getByText('Approved', { exact: true })).toBeVisible();

        const invoiceTotal = await invoicePage.invoiceBase.getInvoiceTotal();
        const invoiceNum = await invoicePage.invoiceBase.getInvoiceNumber();

        await adminOmdPracticeWithPOSettings.searchInvoice(invoiceNum);
        await adminOmdPracticeWithPOSettings.assertInvoiceTotalVisible(invoiceTotal);
    }
    );



});