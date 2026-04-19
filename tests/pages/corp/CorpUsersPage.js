const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test';

class CorpUsersPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  blurb = () => this.page.getByText('These are your corporate account users. (Users of your affiliated CoFi accounts can be managed in those respective accounts.)');
  
  nameColumn = () => this.page.getByRole('columnheader', { name: 'Name' });
  
  emailColumn = () => this.page.getByRole('columnheader', { name: 'Email' });
  
  activatedColumn = () => this.page.getByRole('columnheader', { name: 'Activated?' });
  
  acceptedTermsColumn = () => this.page.getByRole('columnheader', { name: 'Accepted Terms?' });
  
  accessColumn = () => this.page.getByRole('columnheader', { name: 'Access' });

  async navigateTo() {
    await this.page.goto("/enterprise/users");
  }
}

module.exports = CorpUsersPage;
