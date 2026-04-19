const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'


class SharedChangePassword {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  inputCurrentPwd = () => this.page.getByLabel('Current Password');
  inputNewPwd = () => this.page.getByLabel('New Password');
  inputConfirmPwd = () => this.page.getByLabel('Confirm Password');

  btnSave = () => this.page.getByRole('button', { name: 'Save' });
  btnCancel = () => this.page.getByRole('button', { name: 'Cancel' })

  msgWrongPwd = () => this.page.getByText('Current password is incorrect');
  msgTooShort = () => this.page.getByText('Password is too short (minimum is 12 characters)');
  msgBlankPwd = () => this.page.getByText('Please enter a password into each field.');
  msgNoMatch = () => this.page.getByText('The passwords you entered don’t match.');

  async navigateTo(practiceType) {
    await this.page.goto(`/${practiceType}/user/password`);
  }
}

module.exports = SharedChangePassword;