const { expect } = require('@playwright/test');
import Page from '@playwright/test'

class AdminAnesthesiaPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Anesthesia' });

  async navigateTo() {
    await this.page.goto('/admin/anesthesia');
  }
}

module.exports = AdminAnesthesiaPage;