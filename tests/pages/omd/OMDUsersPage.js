const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDUsersPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  editButtonByIndex = (index) => this.page.locator(`(//tbody//tr//td[7]//a[contains(text(),"Edit")])[${index}]`);
  
  editStaffPermissionsButtonByIndex = (index) => this.page.locator(`(//td[contains(text(),"Staff")]//ancestor::tr//td[6]//a[contains(text(),"Edit")])[${index}]`);
  
  suffixInput = () => this.page.getByLabel('Suffix');
  
  saveButton = () => this.page.getByRole('button', { name: 'Save' });
  
  manageSurgeonPermissionCheckBox = () => this.page.locator('//span[@data-checkbox-id="checkbox-manage_surgeon_list"]');
  
  namedHeaders = () => this.page.locator('//div[@id="active-content"]//th[normalize-space(text())]');
  
  tableCellByCellIndex = (cell) => this.page.locator(`(//tbody//tr)[1]//td[${cell}]`);

  async navigateTo() {
    await this.page.waitForTimeout(5000);
    await this.page.goto('/omd/users');
  }
}

module.exports = OMDUsersPage;
