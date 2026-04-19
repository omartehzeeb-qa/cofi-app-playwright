const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDUnpaidDetailsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnProcessPayment = () => this.page.getByRole('link', { name: 'Process Payment' });
  btnSendInvoice = () => this.page.getByRole('button', { name: 'Send Invoice' });
  btnSendReminder = () => this.page.getByRole('button', { name: 'Send Reminder' });
  btnPrint = () => this.page.getByRole('link', { name: 'Print' });
  btnEditPatient = () => this.page.getByRole('link', { name: 'Edit Patient' });
  btnDeleteInvoice = () => this.page.getByRole('link', { name: 'Delete Invoice' });
  btnConfirm = () => this.page.getByRole('button', { name: 'Confirm' });
  btnSend = () => this.page.getByRole('button', { name: 'Send', exact: true });

  inputEmail = () => this.page.getByPlaceholder('example@email.com');

  txtPatientName = (first, last) => this.page.getByText(`${first} ${last}`);

  header = () => this.page.getByRole('heading', { name: 'Invoice #' });

  async navigateTo(id) {
    await this.page.goto('/omd/invoices/${id}');
  }
}

module.exports = OMDUnpaidDetailsPage;