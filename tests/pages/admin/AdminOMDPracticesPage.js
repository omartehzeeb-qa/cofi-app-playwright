const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminOMDPracticesPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'OMD Practices' });

  async navigateTo() {
    await this.page.goto('/admin/omd_practices');
  }
}

module.exports = AdminOMDPracticesPage;