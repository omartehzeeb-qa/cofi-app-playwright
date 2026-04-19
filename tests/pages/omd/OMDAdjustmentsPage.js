const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'
import { faker } from '@faker-js/faker';
import { invoiceInfo } from '../../constants/constants.js';
import { setupInvoiceToAdjustments } from '../../utils/invoice_setup.js';


class OMDAdjustmentsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnManageDescription = () => this.page.getByRole('button', { name: ' Manage Descriptions' });
  btnCreateDescription = () => this.page.getByRole('button', { name: ' Create Description' });
  txtName = () => this.page.locator('input[name="value"]');
  btnAdd = () => this.page.getByRole('button', { name: 'Add' });
  btnConfirm = () => this.page.getByRole('button', { name: 'Confirm' });
  btnEditByName = (name) => this.page.locator(`//input[@value='${name}']//parent::div//following-sibling::div//button[text()='Edit']`);
  btnDeleteByIndex = (index) => this.page.getByLabel('Your Fees').locator(`#description_group_${index}`).getByRole('button', { name: 'Delete' })
  txtDescriptionByName = (name) => this.page.locator(`//input[@name='description_group_name' and @value='${name}']`);
  txtEditFieldByName = (name) => this.page.getByPlaceholder(`${name}`);
  btnDeleteByName = (name) => this.page.locator(`//input[@value='${name}']//parent::div//following-sibling::div//button[text()='Delete']`);
  btnDeleteConfirmByName = (name) => this.page.locator(`//input[@value='${name}']//parent::div//following-sibling::div//button[text()='Confirm']`);
  facilityDescriptions = () => this.page.locator(`//div[@id='facility-fee-content']//input[@name='description_group_name']`);
  omdDescriptions = () => this.page.locator(`//div[@id='omd-fee-content']//input[@name='description_group_name']`);
  anesDescriptions = () => this.page.locator(`//div[@id='service-provider-fee-content']//input[@name='description_group_name']`);

  msgMaxDescs = () => this.page.getByText('You have reached the maximum');
  manageDescriptionModal = () => this.page.locator('#manage-description');
  btnFacilityFeesTab = () => this.page.locator('#facility-fee-tab');
  btnAnesFeesTab = () => this.page.locator('#service-provider-fee-tab');

  responseReorder = () => this.page.waitForResponse("**/omd/adjustments/reorder*");
 
  async getInvoiceMockData() {
    const invoiceOpts = {
      od: invoiceInfo.invoice_referring_od_id,
      asc: invoiceInfo.invoice_asc_id,
      procedure: invoiceInfo.invoice_procedure_id,
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName()
  }
  return invoiceOpts
  }
  
  async processInvoiceToAdjustment(){
    await setupInvoiceToAdjustments(this.page, await this.getInvoiceMockData());
  }
}

module.exports = OMDAdjustmentsPage;
