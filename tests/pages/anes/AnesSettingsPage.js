const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class AnesSettingsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByText('Account Settings');
  
  practiceTab = () => this.page.getByRole('tab', { name: 'Practice' });
  
  bankDetailsTab = () => this.page.getByRole('tab', { name: 'Bank Details' });
  
  emailNotificationsTab = () => this.page.getByRole('tab', { name: 'Email Notifications' });

  async navigateTo() {
    await this.page.goto('/service_provider/settings');
  }
}

module.exports = AnesSettingsPage;
