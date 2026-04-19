const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDSettingsPage {
  constructor(page) {
    this.page = page
  }

  pageHeader = () => this.page.getByRole('heading', { name: 'Settings' });
  surgeonHeader = () => this.page.getByRole('heading', { name: 'Surgeons' });
  surgeonToggleModalHeader = () => this.page.getByRole('heading', { name: 'Are you sure?' });

  tabBusinessDetails = () => this.page.getByRole('tab', { name: 'Business Details' });
  tabBankDetails = () => this.page.getByRole('tab', { name: 'Bank Details' });
  tabSurgeons = () => this.page.getByRole('tab', { name: 'Surgeons' });
  tabPayments = () => this.page.getByRole('tab', { name: 'Payments' });
  tabEmailNotifications = () => this.page.getByRole('tab', { name: 'Email Notifications' });
  tabOther = () => this.page.getByRole('tab', { name: 'Other' });

  columnHeaderName = () => this.page.getByRole('columnheader', { name: 'Name' });
  columnHeaderPaymentNotifications = () => this.page.getByRole('columnheader', { name: 'Payment Notifications' });
  columnHeaderDepositNotifications = () => this.page.getByRole('columnheader', { name: 'Deposit Notifications' });
  columnHeaderRefundNotifications = () => this.page.getByRole('columnheader', { name: 'Refund Notifications' });
  columnHeaders = (n) => this.page.locator(`#DataTables_Table_1 > thead > tr > th:nth-child(${n})`);

  cellUserName = (user) => this.page.getByRole('gridcell', { name: user });

  surgeonToggleActive = (name) => this.page.getByRole('row', { name: `${name}  Edit` }).getByRole('link', { name: '', confirm: `Are you sure you want to deactivate ${name}?` });
  surgeonToggleInactive = (name) => this.page.getByRole('row', { name: `${name}  Edit` }).getByRole('link', { name: '', confirm: `Are you sure you want to activate ${name}?` })

  checkboxEmailNotification = (user, type) => this.page.getByRole('row', { name: user }).getByRole('link', { name: '' }).nth(type);
  
  btnConfirm = () => this.page.getByRole('button', { name: 'Confirm' });
  btnSurgeonToggleCancel = () => this.page.getByRole('dialog', { name: 'Are you sure?' }).getByText('Cancel');
  btnSurgeonEdit = (name) => this.page.getByRole('row', { name: `${name}` }).getByRole('link', { name: 'Edit' });
  btnSurgeonEditCancel = () => this.page.getByRole('link', { name: 'Cancel' });
  btnSurgeonEditSave = () => this.page.getByRole('button', { name: 'Save' });

  inputFirstName = () => this.page.getByLabel('First name');
  inputLastName = () => this.page.getByLabel('Last name');
  inputEmail = () => this.page.getByLabel('Email', { exact: true });
  inputPhone = () => this.page.getByLabel('Phone');

  txtEmailNotificationError = () => this.page.getByText('At least one person from your organization must receive each type of notification.');
  txtBusinessDetails = (businessName) => this.page.getByText(`${businessName} 11 Euston St Ok, AL 90210 P: (847) 239-2189 F:`);
  txtBankDetailsName = () => this.page.getByText('Automated Bank Business Checking');
  txtSurgeonActivate = (name) => this.page.getByText(`Are you sure you want to activate ${name}?`);
  txtSurgeonDeactivate = (name) => this.page.getByText(`Are you sure you want to deactivate ${name}?`);
  txtSurgeonPhone = (name, phone) => this.page.getByRole('row', { name: `${name}` }).getByRole('gridcell', { name: `${phone}` });
  txtSurgeonEditFirstNameError = () => this.page.getByText('First name cannot be blank.');
  txtSurgeonEditLastNameError = () => this.page.getByText('Last name cannot be blank.');

  async navigateTo() {
    await this.page.goto('/omd/settings#practice');
  }
  settingsTabs = () => this.page.locator('//a[contains(@class,"nav-link settings-nav")]');
}
module.exports = OMDSettingsPage;