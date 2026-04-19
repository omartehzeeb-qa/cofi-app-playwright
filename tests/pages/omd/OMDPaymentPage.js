const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'
import { faker } from '@faker-js/faker';
import { invoiceInfo } from '../../constants/constants.js';


class OMDPaymentPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnProcessPayment = () => this.page.getByRole('link', { name: /process payment/i });
  btnPayWithOneCard = () => this.page.getByRole('link', { name: /pay with 1 card/i });
  btnSplitPay = () => this.page.getByRole('link', { name: /split between 2 cards/i });
  btnPayByCheck = () => this.page.getByRole('link', { name: /pay by check/i });


  txtCardNumber = () => this.page.frameLocator('#bluesnap-hosted-iframe-ccn').getByPlaceholder('1234 5678 9012 3456');
  
  txtCvv = () => this.page.frameLocator('#bluesnap-hosted-iframe-cvv').getByPlaceholder('CVV')
  txtExpDate = () => this.page.frameLocator('#bluesnap-hosted-iframe-exp').getByPlaceholder('MM / YY');
  
  txtZip = () => this.page.locator('#cardholder-zip')
  
  btnPayNow = () => this.page.getByRole('button', { name: 'Pay Now' });
  msgPaymentSuccessful = () => this.page.getByText('Payment successfully processed ×')
  txtAmount = () => this.page.getByPlaceholder('0.00');
  txtAmount = () => this.page.getByPlaceholder('0.00');
  btnConfirmAmount = () => this.page.getByRole('button', { name: 'Confirm Amounts, Add Card 2' });
  txtAccountNumber = () => this.page.locator('#ach_account_number');
  txtRoutingNumber = () => this.page.locator('#ach_routing_number');
  chkAuthorize = () => this.page.getByLabel('I authorize this Electronic Check (ACH/ECP) transaction and agree to this debit of my account.');
  txtRoutingNumber = () => this.page.locator('#ach_routing_number');
  txtAchZip = () => this.page.locator('#ach_zip');

  msgCheckPaymentSuccessful = () => this.page.getByText('Check payment successfully initiated');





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
}

module.exports = OMDPaymentPage;
