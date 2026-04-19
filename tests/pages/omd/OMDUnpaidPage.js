const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDUnpaidPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnExportAsCSV = () => this.page.getByText('Export as .csv file');

  header = () => this.page.getByRole('heading', { name: 'Unpaid Invoices' });

  cellPatient = (first, last) => this.page.getByRole('gridcell', { name: `${last}, ${first}` });

  async navigateTo() {
    await this.page.goto('/omd/invoices/unpaid');
  }
}

module.exports = OMDUnpaidPage;