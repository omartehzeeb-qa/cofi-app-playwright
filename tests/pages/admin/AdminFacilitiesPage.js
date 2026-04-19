const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminFacilitiesPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Facilities' });

  async navigateTo() {
    await this.page.goto('/admin/ascs');
  }
}

module.exports = AdminFacilitiesPage;