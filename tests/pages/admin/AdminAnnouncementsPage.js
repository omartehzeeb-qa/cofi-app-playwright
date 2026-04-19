const { expect } = require('@playwright/test');
import Page from '@playwright/test'

class AdminAnnouncementsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Announcements', exact: true });

  async navigateTo() {
    await this.page.goto('/admin/announcement/edit');
  }
}

module.exports = AdminAnnouncementsPage;