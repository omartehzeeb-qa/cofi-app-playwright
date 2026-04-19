const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AnesDepositsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  table = () => this.page.locator(`//table[@id='filter-list']`);
  btnFirstDownload = () => this.page.locator('.btn').first();
  btnViewMonthlyStatements = () => this.page.getByRole('link', { name: 'View Monthly Statements' });
  tableHeaders = () => this.page.locator(`//table[@id='filter-list']//th`);
  transactionIdCellByIndex = (index) => this.page.locator(`//tbody/tr[not(contains(@style, 'display: none'))][position()=${index}]/td[3]`)
  transactionIdLinkCellByIndex = (index) => this.page.locator(`//tbody/tr[not(contains(@style, 'display: none'))][position()=${index}]//td[3]//a`)
  lnkInvoiceByIndex = (index) => this.page.locator(`(//table//a[contains(@href,"/service_provider/cases")])[${index}]`)
  depositDetailsTableHeaders = () => this.page.locator(`//table[@class='table table-hover table-raised']//th`);
  txtFilterInput = () => this.page.getByRole('textbox', { name: 'filter list' });
  tableCellByCellIndex = (cell) => this.page.locator(`(//table[@id='filter-list']//tbody//tr)[1]//td[${cell}]`);
  firstDetailsLink = () => this.page.locator(`(//tbody//tr)[1]//td[1]`);
  depositDetailsHeader = () => this.page.locator(`//h3[contains(text(), "Deposit Details")]`);
  btnBackToDeposits = () => this.page.getByRole('link', { name: 'Back to Deposits' });



  async navigateTo() {
    await this.page.goto('/service_provider/deposits');
  }
}

module.exports = AnesDepositsPage;