const { expect } = require('@playwright/test');
import Page from '@playwright/test'

class AdminBlueSnapPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'BlueSnap Vendor Account' });

  async navigateTo() {
    await this.page.goto('/admin/co_fis');
  }
}

module.exports = AdminBlueSnapPage;