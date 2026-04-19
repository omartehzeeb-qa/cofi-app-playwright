const { expect } = require('@playwright/test');

class AdminCoFiUsersPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'CoFi Users' });

  async navigateTo() {
    await this.page.goto('/admin/co_fi_users');
  }
}

module.exports = AdminCoFiUsersPage;