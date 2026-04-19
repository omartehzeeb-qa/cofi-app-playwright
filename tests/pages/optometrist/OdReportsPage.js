const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdReportsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByText('Summary Reports');
  
  paidInvoicesTab = () => this.page.getByRole('tab', { name: 'Paid Invoices' });
  
  byPartnerPracticeTab = () => this.page.getByRole('tab', { name: 'By Partner Practice' });
  
  byOphthalmologistTab = () => this.page.getByRole('tab', { name: 'By Ophthalmologist' });
  
  byOptometristTab = () => this.page.getByRole('tab', { name: 'By Optometrist' });

  async navigateTo() {
    await this.page.goto('/od/reports');
  }
}

module.exports = OdReportsPage;
