const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AnesSearchPatientsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnSearch = () => this.page.getByRole('button', { name: 'Search' });

  inputPatientName = () => this.page.getByPlaceholder('Patient Name');
  inputDob = () => this.page.getByPlaceholder('1/31/1957');

  cellPatient = (first, last) => this.page.getByRole('gridcell', { name: `${last}, ${first}` });

  txtNoUnpaidResults = () => this.page.getByText('No Scheduled (Unpaid) Cases Found');
  txtNoPaidResults = () => this.page.getByText('No Paid - Completed Cases Found');

  async navigateTo() {
    await this.page.goto('/service_provider/cases/search');
  }
}

module.exports = AnesSearchPatientsPage;