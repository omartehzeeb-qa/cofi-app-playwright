const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminDashboardPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  txtCoFi = () => this.page.getByText('CoFi').first();

  async navigateTo() {
    await this.page.goto('/admin/');
  }
}

module.exports = AdminDashboardPage;