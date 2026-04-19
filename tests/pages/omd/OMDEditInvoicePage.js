const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDEditInvoicePage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeading = () => this.page.getByRole('heading', { name: 'Create a new invoice.' });

  textFirstName = () => this.page.getByLabel('First Name');
  textLastName = () => this.page.getByLabel('Last Name');
  btnSaveAndReview = () => this.page.getByRole('button', { name: 'Save & Review' });

  async navigateTo(id) {
    await this.page.goto('/omd/invoices/${id}/edit');
  }
}

module.exports = OMDEditInvoicePage;