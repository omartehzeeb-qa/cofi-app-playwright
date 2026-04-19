const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdSearchPatientsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnSearch = () => this.page.getByRole('button', { name: 'Search' });
  
  inputName = () => this.page.getByPlaceholder('Patient Name');
  
  inputDOB = () => this.page.getByPlaceholder('1/31/1957');
  
  noScheduledResult = () => this.page.getByText('No Scheduled (Unpaid) Cases Found');
  
  noPaidResult = () => this.page.getByText('No Paid - Completed Cases Found');

  SearchResult = (lastName, firstName) => this.page.getByRole('gridcell', { name: `${lastName}, ${firstName}` });
  
  async navigateTo() {
    await this.page.goto('/od/cases/search');
  }

}

module.exports = OdSearchPatientsPage;
