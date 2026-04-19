const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdDepositsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnFirstPost = () => this.page.locator(`(//a[@data-method='post'])[1]`);
  lnkDepositRecordByIndex = (index) => this.page.locator(`(//tbody//a[contains(@href,'/od/deposits')])[${index}]`);
  btnMonthlyReports = () => this.page.getByRole('link', { name: ' View Monthly Statements' });
  btnFirstDownload = () => this.page.locator(`(//a[text()='Download'])[1]`);
  namedHeaders = () => this.page.locator(`//table[@id='filter-list']//th`);
  txtFilterInput = () => this.page.getByPlaceholder('filter list');
  IdCellByCellIndex = (index) => this.page.locator(`(//tbody//tr)[${index}]//td[3]`);
  responsePost = () => this.page.waitForResponse(response => response.url().includes('/od/deposits/'));
  async navigateTo() {
    await this.page.goto('/od/deposits');
  }
}

module.exports = OdDepositsPage;
