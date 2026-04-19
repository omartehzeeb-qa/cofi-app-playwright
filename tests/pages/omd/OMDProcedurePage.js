const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'
import { faker } from '@faker-js/faker';
import { invoiceInfo } from '../../constants/constants.js';
import { setupInvoiceToProcedure } from '../../utils/invoice_setup.js';
class OMDProcedurePage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions

  btnAddProcedure = () => this.page.getByRole('link', { name: ' Add Procedure' });
  txtProductName = () => this.page.locator('#product_name');
  btnSaveProcedure = () => this.page.getByRole('button', { name: 'Save' });
  btnCancelProcedure = () => this.page.getByRole('button', { name: 'Cancel' });
  hdrProductName = () => this.page.locator('//turbo-frame//div[@class="pb-4 h3"]');
  procedureCardByName = (name) => this.page.locator(`//div[@data-product-name="${name}"]`);
  btnEditProcedure = () => this.page.getByRole('link', { name: 'Edit' }).first();
  btnArchiveProcedure = () => this.page.getByRole('link', { name: 'Archive' });
  btnConfirmProcedure = () => this.page.getByRole('button', { name: 'Confirm' });
  tabArchived =() => this.page.getByRole('tab', { name: 'Archived' });
  btnRestoreProcedure = () => this.page.getByRole('link', { name: 'Restore' });
  btnProcedureGroups = () => this.page.getByRole('link', { name: 'Procedure Groups' });
  btnCreateGroup = () => this.page.locator('//button[text()="Create Group "]');
  txtGroupName = () => this.page.locator('(//input[@id="product_group_name"])[last()]');
  btnAddGroup = () => this.page.getByRole('button', { name: 'Add' });
  btnClose = () => this.page.locator('#editProductGroupsModal').getByText('Close');
  lblByName = (name) => this.page.locator('label').filter({ hasText: `${name}` });
  btnDeleteByName = (name) => this.page.locator(`//input[@value='${name}']//parent::div//following-sibling::div//button[text()='Delete']`);
  btnConfirm = () => this.page.getByRole('button', { name: 'Confirm' });
  btnEditByName = (name) => this.page.locator(`//input[@value='${name}']//parent::div//following-sibling::div//button[text()='Edit']`);
  msgMaxGroups = () => this.page.locator(`//div[contains(text(),'You have reached the maximum number of procedure groups.')]`);
  
  errorName = () => this.page.getByText('Name cannot be blank.');
  inputUnilateral = () => this.page.getByLabel('Unilateral');
  inputBilateral = () => this.page.getByLabel('Bilateral');
  errorUnilateral = () => this.page.locator('#new_product div').filter({ hasText: 'Unilateral' }).locator('span');
  errorBilateral = () => this.page.locator('#new_product div').filter({ hasText: 'Bilateral' }).locator('span');

  tabComanagement = () => this.page.getByRole('tab', { name: 'Co-Management' });
  tabFacilities = () => this.page.getByRole('tab', { name: 'Facilities' });
  tabAnesthesia = () => this.page.getByRole('tab', { name: 'Anesthesia' });

  btnAddComanagementFee = () => this.page.getByRole('link', { name: 'Add Co-Management Fee' });
  headerNewCoMgFee = () => this.page.getByRole('heading', { name: 'New Co-Management Fee' });
  inputCoMgFeeName = () => this.page.getByLabel('Name');
  selectorCoMgFeeFlat = () => this.page.locator('#co_management_fee_fee_type_flat');
  selectorCoMgFeePercent = () => this.page.locator('#co_management_fee_fee_type_percentage');
  inputCoMgFeePercent = () => this.page.getByLabel('Fee', { exact: true });
  inputCoMgFeeFlatUnilateral = () => this.page.locator('#co_management_fee_flat_fee_value');
  inputCoMgFeeFlatBilateral = () => this.page.locator('#co_management_fee_flat_fee_value_variant');
  btnSave = () => this.page.getByRole('button', { name: 'Save' });
  errorCoMgName = () => this.page.getByText('Name cannot be blank..');
  errorNoFeeType = () => this.page.getByText('cannot be blank.', { exact: true });
  errorCoMgBilateralFeeZero = () => this.page.getByText('Bilateral Fee must be greater than 0.');
  errorCoMgUniltateralFeeZero = () => this.page.getByText('Unilateral Fee must be greater than 0.');
  errorCoMgBilateralFeeBlank = () => this.page.getByText('Bilateral Fee cannot be blank..');
  errorCoMgUniltateralFeeBlank = () => this.page.getByText('Unilateral Fee cannot be blank..');
  errorCoMgUnilateralFeeHigh = () => this.page.getByText('Unilateral Fee Co-Management Fees cannot be higher than the Surgeon\'s Fees.');
  errorCoMgBilateralFeeHigh = () => this.page.getByText('Bilateral Fee Co-Management Fees cannot be higher than the Surgeon\'s Fees.');
  errorCoMgPercentFee = () => this.page.getByText('Fee percentage must be greater than 0 and less than 100.');
  
  btnEditFacFeeCard = (index) => this.page.getByRole('link', { name: 'Edit' }).nth(index);
  headerFacFeeModal = () => this.page.getByRole('heading', { name: 'Edit Facility Fee' });
  inputFacFeeUnilateral = () => this.page.locator('#asc_product_asc_product_line_items_attributes_1_unilateral_fee_dollars');
  inputFacFeeBilateral = () => this.page.locator('#asc_product_asc_product_line_items_attributes_1_bilateral_fee_dollars');
  btnSaveFacFee = () => this.page.locator('#edit_asc_product_modal').getByRole('button', { name: 'Save' });
  errorFacFeeUnilateral = () => this.page.getByText('Unilateral Fee must be greater than 0');
  errorFacFeeBilateral = () => this.page.getByText('Bilateral Fee must be greater than 0');

  btnEditAnesFeeCard = (index) => this.page.getByRole('link', { name: 'Edit' }).nth(index);
  headerAnesFeeModal = () => this.page.getByRole('heading', { name: 'Edit Anesthesia Fee' });
  inputAnesFeeUnilateral = () => this.page.locator('#service_provider_product_service_provider_product_line_items_attributes_1_unilateral_fee_dollars');
  inputAnesFeeBilateral = () => this.page.locator('#service_provider_product_service_provider_product_line_items_attributes_1_bilateral_fee_dollars');
  btnSaveAnesFee = () => this.page.getByRole('button', { name: 'Save' });
  errorAnesFeeBilateral = () => this.page.getByText('Bilateral Fee must be greater than 0');
  errorAnesFeeUnilateral = () => this.page.getByText('Unilateral Fee must be greater than 0');

  async navigateTo() {
    await this.page.waitForTimeout(5000);
    await this.page.goto('/omd/products');
  }

  async createProcedure(name){
    await this.btnAddProcedure().click();
    await this.txtProductName().fill(name);
    await this.btnSaveProcedure().click();
    await this.page.waitForTimeout(3000);
  }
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
  
  async processInvoiceToProcedure(){
    await setupInvoiceToProcedure(this.page, await this.getInvoiceMockData());
  }
  async deleteProcedureGroupByName(name){
    this.page.waitForTimeout(1000);
    await this.btnDeleteByName(name).click();
    this.page.waitForTimeout(1000);
    await this.btnConfirm().click();
  }
  
}

module.exports = OMDProcedurePage;
