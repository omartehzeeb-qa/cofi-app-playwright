const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class CorpPartnersPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByRole('heading', { name: 'Partners' });
  
  exportLink = () => this.page.getByRole('link', { name: 'Export as .csv file' });
  
  partnerColumn = () => this.page.getByRole('columnheader', { name: 'Partner' });
  typeColumn = () => this.page.getByRole('columnheader', { name: 'Type' });
  marketColumn = () => this.page.getByRole('columnheader', { name: 'Market' });
  affiliateColumn = () => this.page.getByRole('columnheader', { name: 'Affiliate' });
  columnHeaders = (n) => this.page.locator(`#filter-list > thead > tr > th:nth-child(${n})`);
  
  firstRow = () => this.page.locator('//*[@id="filter-list"]/tbody/tr[1]');

  inputFilter = () => this.page.getByPlaceholder('filter list');

  async navigateTo() {
    await this.page.goto('/enterprise/partnerships');
  }
}

module.exports = CorpPartnersPage;
