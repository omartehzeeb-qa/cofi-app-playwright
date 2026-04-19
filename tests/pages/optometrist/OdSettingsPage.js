const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdSettingsPage {
  constructor(page) {
    this.page = page;
  }

  pageHeader = () => this.page.getByText('Account Settings');
  
  practiceTab = () => this.page.getByRole('tab', { name: 'Practice' });
  
  bankDetailsTab = () => this.page.getByRole('tab', { name: 'Bank Details' });
  
  comanagingOptometristsTab = () => this.page.getByRole('tab', { name: 'Co-Managing Optometrists' });
  
  emailNotificationsTab = () => this.page.getByRole('tab', { name: 'Email Notifications' });
  emailNotificationsTableHeaders = () => this.page.locator('//div[@id="notifications-content"]//th');
  notificationToggleByIndex = (index) => this.page.locator(`(//div[@id="notifications-content"]//tbody//tr//a[@data-method="post"])[${index}]`);
  practiceNameContainer = () => this.page.locator('//div[@id="practice-content"]//strong');
  bankDetailsContainer = () => this.page.locator('//div[@id="bankDetails-content"]//strong');
 
  responseNotification = () => this.page.waitForResponse(response => response.url().includes("/od/users"));

  async navigateTo() {
    await this.page.goto('/od/settings');
  }
}

module.exports = OdSettingsPage;
