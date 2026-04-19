import { test } from '@fixtures/facFixtures';


test.describe("Facility Payments Tests", () => {

    test('Verify user is able to open invoices', async({ facDashboardPage }) => {
        await facDashboardPage.clickPayments();
        await facDashboardPage.verifyPaymentsNavigation();
        await facDashboardPage.openAndVerifyInvoices();
     
    });
});
