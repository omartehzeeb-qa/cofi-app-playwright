const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class AscReportsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByText('Summary Reports');
  
  paidInvoicesTab = () => this.page.getByRole('tab', { name: 'Paid Invoices' });
  
  byPartnerPracticeTab = () => this.page.getByRole('tab', { name: 'By Partner Practice' });
  
  byOphthalmologistTab = () => this.page.getByRole('tab', { name: 'By Ophthalmologist' });

  async navigateTo() {
    await this.page.goto('/asc/reports');
  }
}

module.exports = AscReportsPage;
