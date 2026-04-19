import { test } from '@fixtures/omdFixtures';
import { expect } from '@playwright/test';

test.describe('OMD deposits test', () => {

    test('Should allow user to download recent month deposit CSV, verify csv headers and the deposit dates', async ({ omdDashboardPage }) => {

        await test.step('Go to deposits and click monthly Statements tab', async () => {
            await omdDashboardPage.goToDeposits();
            await omdDashboardPage.omdDepositsPage.goToMonthlyStatments();
        });

        //Download the CSV file
        const { filePath, statementDate } = await omdDashboardPage.downloadInvoices('deposits');

        await test.step('Verify downloaded csv headers', async () => {
            await omdDashboardPage.verifyCsvHeaders('deposits', filePath);
        });

        await test.step('Verify deposit dates of csv is not from current month and from statement month and year', async () => {
            const csvData = await omdDashboardPage.getCsvData('', 'deposits', filePath);
            const expectedMonth = parseInt(statementDate.split('-')[1]);
            const expectedYear = parseInt(statementDate.split('-')[0]);

            // Check if all Deposit Dates are from the expected month and year
            const allDatesMatch = csvData.every((row: any) => {
                const depositDate = row['Deposit Date'];
                const [month, day, year] = depositDate.split('/').map(Number);

                const today = new Date();
                const currentMonth = today.getMonth() + 1;

                // Verify the date is also not from the current month
                return (month === expectedMonth && year === expectedYear && month != currentMonth );
            });
            
            expect(allDatesMatch).toBeTruthy();
        });
    });
});