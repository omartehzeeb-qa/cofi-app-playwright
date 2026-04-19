const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDNewInvoicePage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeading = () => this.page.getByRole('heading', { name: 'Create a new invoice.' });

  textFirstName = () => this.page.getByLabel('First Name');
  textLastName = () => this.page.getByLabel('Last Name');

  dropdownSurgeon = () => this.page.getByRole('combobox', { name: 'Select a Surgeon' });
  dropdownSurgeonItem = (index) => this.page.locator(`#bs-select-1-${index}`);
  dropdownOptometrist = () => this.page.getByRole('combobox', { name: 'Add Co-Managing Optometrist' });
  dropdownOptometristItem = (index) => this.page.locator(`#bs-select-1-${index}`);
  dropdownFacility = () => this.page.getByRole('combobox', { name: 'Add Facility Partner' });
  dropdownFacilityItem = (index) => this.page.locator(`#bs-select-2-${index}`);
  dropdownAnesthesia = () => this.page.getByRole('combobox', { name: 'Add Anesthesia Partner' });
  dropdownAnesthesiaItem = (index) => this.page.locator(`#bs-select-3-${index}`);

  btnSaveAndContinue = () => this.page.getByRole('button', { name: 'Save & Continue' });
  btnLinkSaveAndContinue = () => this.page.getByRole('link', { name: 'Save & Continue' });
  btnSaveAndCompleteLater = () => this.page.getByRole('button', { name: 'Save & Complete Later' });
  btnSaveAndView = () => this.page.getByRole('button', { name: 'Save & View Invoice' });
  btnSaveAndReview = () => this.page.getByRole('button', { name: 'Save & Review' });
  btnAddProcedure = () => this.page.getByRole('button', { name: 'Add' });
  btnProcedure = (name) => this.page.getByText(name);

  async navigateTo() {
    await this.page.goto('/omd/invoices/new');
  }
}

module.exports = OMDNewInvoicePage;