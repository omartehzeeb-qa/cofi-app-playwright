import { test } from '@fixtures/omdFixtures';
import { AUTH_STATES } from '@playwright-config';

test.describe('Omd invoice with required fields tests', () => {
  test.use({ storageStatePath: AUTH_STATES.omdNew });
  test.use({ reqFieldsSettings: 'Set required fields' });

  test('should create invoice with required fields and verify them on it', async ({ invoiceSetup }) => {
    const { invoicePage, invoiceId } = invoiceSetup;
    await invoicePage.verifyPatientInfo(invoiceId, 'fullName');
    await invoicePage.verifyPatientInfo(invoiceId, 'patientID');
  });
});