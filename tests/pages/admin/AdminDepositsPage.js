const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminDepositsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Deposits' });

  async navigateTo() {
    await this.page.goto('/admin/deposits');
  }
}

module.exports = AdminDepositsPage;