const { expect } = require('@playwright/test');

class AdminACHsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'ACH Debits' });

  async navigateTo() {
    await this.page.goto('/admin/achs');
  }
}

module.exports = AdminACHsPage;