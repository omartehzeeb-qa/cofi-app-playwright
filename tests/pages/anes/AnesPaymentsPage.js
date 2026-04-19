const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class AnesPaymentsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnViewScheduled = () => this.page.getByText('View scheduled procedures.');
  table = () => this.page.locator(`//table[@id='recent-filter-list']`);
  btnExport = () => this.page.getByRole('link', { name: 'Export as .csv file' });
  tableHeaders = () => this.page.locator(`//table[@id='archived-filter-list']//th`);
  btnExport = () => this.page.getByPlaceholder('filter list');
  patientNameCellsByIndex = (index) => this.page.locator(`//tbody/tr[not(contains(@style, 'display: none'))][position()=${index}]/td[3]`)
  txtFilterInput = () => this.page.getByRole('textbox', { name: 'filter list' });
  tableCellByCellIndex = (cell) => this.page.locator(`(//table[@id='archived-filter-list']//tbody//tr)[1]//td[${cell}]`);
  firstDetailsLink = () => this.page.locator(`(//tbody//tr)[1]//td[1]`);
  patientSectionHeader = () => this.page.getByRole('heading', { name: 'Patient', exact: true })
  ophthalmologistSectionHeader = () => this.page.getByRole('heading', { name: 'Ophthalmologist', exact: true })
  procedureSectionHeader = () => this.page.getByRole('heading', { name: 'Procedure(s)', exact: true })
  feeSectionHeader = () => this.page.getByRole('heading', { name: 'Fee(s)', exact: true })
  btnArchived = () => this.page.locator(`#archive-tab`);



  async navigateTo() {
    await this.page.goto('/service_provider/cases/completed');
  }
}

module.exports = AnesPaymentsPage;