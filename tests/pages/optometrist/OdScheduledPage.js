const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdScheduledPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  scheduledTable = () => this.page.locator('#filter-list');
  btnExportAsCSV = () => this.page.getByText('Export as .csv file');
  txtFilterInput = () => this.page.getByPlaceholder('filter list');
  patientNameCellsByIndex = (index) => this.page.locator(`//tbody/tr[not(contains(@style, 'display: none'))][position()=${index}]/td[2]`)
  namedHeaders = () => this.page.locator('//th[contains(@class,"sorting")]');
  tableCellByCellIndex = (cell) => this.page.locator(`(//tbody//tr)[1]//td[${cell}]`);
 
  async navigateTo() {
    await this.page.goto('/od/cases/active');
  }
}

module.exports = OdScheduledPage;
