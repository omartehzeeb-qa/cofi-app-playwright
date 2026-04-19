const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdOphthalmologistsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnViewScheduledPatients = () => this.page.getByText('View scheduled patients');
  
  lnkFirstPractice = () => this.page.locator('(//tbody//a)[1]');
  nameHeader = () => this.page.locator('//h3');
  namedHeaders = () => this.page.locator(`//table[@id='filter-list']//th`);
  TopNameCell = () => this.page.locator(`(//tbody//tr[not(contains(@style, 'display: none'))])[1]//td[1]`);
  txtFilterInput = () => this.page.getByPlaceholder('filter list');
  surgeonNamedHeaders = () => this.page.locator(`//table[@id='sur-filter-list']//th`);
  TopSurgeonNameCell = () => this.page.locator(`(//tbody//tr[not(contains(@style, 'display: none'))])[1]//td[1]`);


  async navigateTo() {
    await this.page.goto('/od/partnerships');
  }
}

module.exports = OdOphthalmologistsPage;
