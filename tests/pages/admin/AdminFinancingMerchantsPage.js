const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminFinancingMerchantsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Financing Merchant Information' });

  async navigateTo() {
    await this.page.goto('/admin/patient_financing_merchants');
  }
}

module.exports = AdminFinancingMerchantsPage;