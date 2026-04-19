const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class SharedTopNav {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnName = (name) => this.page.getByRole('button', { name: name });

  linkACHHistory = () => this.page.getByRole('link', { name: 'ACH History' });
  linkChangePassword = () => this.page.getByRole('link', { name: 'Change Password' });
  linkPractice = (name) => this.page.getByRole('link', { name: name });
  linkSignOut = () => this.page.getByRole('link', { name: 'Sign Out' });

}

module.exports = SharedTopNav;