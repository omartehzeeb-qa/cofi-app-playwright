const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminUsersDoctorsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Users & Doctors' });

  async navigateTo() {
    await this.page.goto('/admin/users');
  }
}

module.exports = AdminUsersDoctorsPage;