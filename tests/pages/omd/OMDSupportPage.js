const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDSupportPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  linkTransactions = () => this.page.getByRole('link', { name: 'Transactions and Deposits' });
  linkRefunds = () => this.page.getByRole('link', { name: 'Refunds' });
  linkUsers = () => this.page.getByRole('link', { name: 'Users and Roles' });
  linkProcedures = () => this.page.getByRole('link', { name: 'Procedures and Pricing' });
  linkFinancing = () => this.page.getByRole('link', { name: 'Financing Information' });

  headingTransactions = () => this.page.getByRole('heading', { name: 'Transactions and Deposits' });
  headingRefunds = () => this.page.getByRole('heading', { name: 'Refunds' });
  headingUsers = () => this.page.getByRole('heading', { name: 'Users and Roles' });
  headingProcedures = () => this.page.getByRole('heading', { name: 'Procedures and Pricing' });
  headingFinancing = () => this.page.getByRole('heading', { name: 'Financing Information' });

  async navigateTo() {
    await this.page.goto('/support');
  }
}

module.exports = OMDSupportPage;