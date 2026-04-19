import { test } from '@fixtures/optometristFixtures';


test.describe("Optomertist Payments Tests", () => {

    test('Verify user is able to open  invoices', async ({ optometristDashboardPage, facDashboardPage }) => {
        await optometristDashboardPage.clickViewPayments();
        await optometristDashboardPage.verifyPaymentsNavigation()
        await facDashboardPage.openAndVerifyInvoices();
    });
});