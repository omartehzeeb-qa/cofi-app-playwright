const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class OdSupportPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  linkTransactionAndDeposit = () => this.page.getByRole('link', { name: 'Transactions and Deposits' });
  
  linkRefunds = () => this.page.getByRole('link', { name: 'Refunds' });
  
  linkUsersAndRoles = () => this.page.getByRole('link', { name: 'Users and Roles' });
  
  linkProceduresAndPricing = () => this.page.getByRole('link', { name: 'Procedures and Pricing' });
  
  headingTransactionAndDeposit = () => this.page.getByRole('heading', { name: 'Transactions and Deposits' });
  
  headingRefunds = () => this.page.getByRole('heading', { name: 'Refunds' });
  
  headingUsersAndRoles = () => this.page.getByRole('heading', { name: 'Users and Roles' });
  
  headingProceduresAndPricing = () => this.page.getByRole('heading', { name: 'Procedures and Pricing' });

  async navigateTo() {
    await this.page.goto('/support');
  }
}

module.exports = OdSupportPage;
