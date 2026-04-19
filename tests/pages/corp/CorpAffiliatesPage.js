const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class CorpAffiliatesPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeader = () => this.page.getByRole('heading', { name: 'Affiliates' });
  
  blurb = () => this.page.getByText('Need to add an affiliate to your account? Contact your CoFi representative or email us at support@cofimd.com.');
  
  affiliateColumn = () => this.page.getByRole('columnheader', { name: 'Affiliate' });
  marketColumn = () => this.page.getByRole('columnheader', { name: 'Market' });
  activationStatusColumn = () => this.page.getByRole('columnheader', { name: 'Activation Status' });
  columnHeaders = (n) => this.page.locator(`#filter-list > thead > tr > th:nth-child(${n})`);

  async navigateTo() {
    await this.page.goto('/enterprise/practices');
  }
}

module.exports = CorpAffiliatesPage;
