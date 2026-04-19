const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AscSupportPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  linkTransactions = () => this.page.getByRole('link', { name: 'Transactions and Deposits' });
  linkRefunds = () => this.page.getByRole('link', { name: 'Refunds' });
  linkUsers = () => this.page.getByRole('link', { name: 'Users and Roles' });
  linkProcedures = () => this.page.getByRole('link', { name: 'Procedures and Pricing' });

  headingTransactions = () => this.page.getByRole('heading', { name: 'Transactions and Deposits' });
  headingRefunds = () => this.page.getByRole('heading', { name: 'Refunds' });
  headingUsers = () => this.page.getByRole('heading', { name: 'Users and Roles' });
  headingProcedures = () => this.page.getByRole('heading', { name: 'Procedures and Pricing' });

  async navigateTo() {
    await this.page.goto('/support');
  }
}

module.exports = AscSupportPage;