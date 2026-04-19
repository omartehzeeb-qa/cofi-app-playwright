const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class SharedLoginPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnNext = () => this.page.getByRole('button', { name: 'Next' });
  btnSignIn = () => this.page.getByRole('button', { name: 'Sign in' });

  inputEmail = () => this.page.getByLabel('Email');
  inputPassword = () => this.page.getByLabel('Password');

  linkForgotPassword = () => this.page.getByRole('link', { name: 'Forgot Password?' });

  msgNoEmail = () => this.page.getByText('Missing email address.');
  msgUnknownEmail = () => this.page.getByText('Unknown email address. Please verify it and try again.');
  msgInvalidPassword = () => this.page.getByText('Invalid Email or Password');
}

module.exports = SharedLoginPage;