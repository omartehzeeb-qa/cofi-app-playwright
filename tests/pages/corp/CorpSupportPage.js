const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class CorpSupportPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByRole('heading', { name: 'Support' });
  
  supportText = () => this.page.getByText('Thank you!');

  async navigateTo() {
    await this.page.goto('/support');
  }
}

module.exports = CorpSupportPage;
