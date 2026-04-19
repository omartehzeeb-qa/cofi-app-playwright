const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class CorpMonthlyPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByRole('heading', { name: 'Monthly Payment and Deposit Reports' });
  
  dateColumn = () => this.page.getByRole('columnheader', { name: 'Date' });
  
  omdColumn = () => this.page.getByRole('columnheader', { name: 'Ophthalmology Practices' });
  
  odColumn = () => this.page.getByRole('columnheader', { name: 'Optometry Practices' });
  
  facColumn = () => this.page.getByRole('columnheader', { name: 'Facilities' });

  async navigateTo() {
    await this.page.goto('/enterprise/reports/monthly');
  }
}

module.exports = CorpMonthlyPage;
