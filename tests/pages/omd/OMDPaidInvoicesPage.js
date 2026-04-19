const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDPaidInvoicesPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  btnDownloadPaymentDetails = () => this.page.getByText('Download Payment Details ($)');
  btnDownloadPaymentDetailsArchive = () => this.page.getByRole('link', { name: 'Download Payment Details ($)' });

  header = () => this.page.getByRole('heading', { name: 'Payments' });

  tabRecent = () => this.page.getByRole('tab', { name: 'Recent' });
  tabPanelRecent = () => this.page.getByRole('tabpanel', { name: 'Recent' });
  tabArchive = () => this.page.getByRole('tab', { name: 'Archive ' });
  tabPanelArchive = () => this.page.getByRole('tabpanel', { name: 'Archive ' });


  cellPatient = (first, last) => this.page.getByRole('gridcell', { name: `${last}, ${first}` });

  async navigateTo() {
    await this.page.goto('/omd/invoices/paid');
  }
}

module.exports = OMDPaidInvoicesPage;