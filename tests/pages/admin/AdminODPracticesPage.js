const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminODPracticesPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Optometry' });

  async navigateTo() {
    await this.page.goto('/admin/od_practices');
  }
}

module.exports = AdminODPracticesPage;