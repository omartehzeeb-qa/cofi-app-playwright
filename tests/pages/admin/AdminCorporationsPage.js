const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AdminCorporationsPage {
  constructor(page) {
    this.page = page;
    this.columnHeaders = ["Name","CoFi ID","# of Affiliates","Affiliate Types","Activated"];
  }

  // Define properties using arrow functions
  heading = () => this.page.getByRole('heading', { name: 'Corporate Accounts' });
  txtFilter = () => this.page.getByRole('textbox', { name: 'filter list' });
  lnkByName = (name) => this.page.locator(`//a[text()="${name}"]`); // to-do: replace with better locator
  btnEdit = () => this.page.getByRole('button', { name: 'Edit' });
  txtAddress2 = () => this.page.getByLabel('Address 2');
  btnSave = () => this.page.getByRole('button', { name: 'Save' });

  columnHeaderByText = (txt) => this.page.getByRole('columnheader', { hasText: txt });
  columnHeaderName = () => this.page.getByRole('columnheader', { hasText: 'Name' });
  columnHeaderCoFiID = () => this.page.getByRole('columnheader', { hasText: 'CoFi ID' });
  columnHeaderAffiliateNum = () => this.page.getByRole('columnheader', { hasText: '# of Affiliates' });
  columnHeaderAffiliateTypes = () => this.page.getByRole('columnheader', { hasText: 'Affiliate Types' });
  columnHeaderActivated = () => this.page.getByRole('columnheader', { hasText: 'Activated' });

  txtAddress2Container = () => this.page.locator('#enterprise_account_street_2'); // to-do: replace with better locator
  tableCellByCellIndex = (cell) => this.page.locator(`(//tbody//tr)[1]//td[${cell}]`); // to-do: replace with better locator
  
  async navigateTo() {
    await this.page.goto('/admin/enterprise_accounts');
  }
}

module.exports = AdminCorporationsPage;