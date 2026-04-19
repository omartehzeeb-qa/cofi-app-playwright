const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDAnesthesiaPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeading = () => this.page.getByRole('heading', { name: 'Anesthesiology Practices' });

  btnPausePartnership = (index) => this.page.getByRole('link', { name: 'Pause partnership' }).nth(index);
  btnActivatePartnership = (index) => this.page.getByRole('link', { name: 'Activate partnership' }).nth(index);

  allPausePartnerships = () => this.page.getByRole('link', { name: 'Pause partnership' });
  allActivatePartnerships = () => this.page.getByRole('link', { name: 'Pause partnership' });

  responsePause = () => this.page.waitForResponse("**/deactivate?type=AnesthesiaProvider");
  responseActivate = () => this.page.waitForResponse("**/reactivate?type=AnesthesiaProvider");

  async navigateTo() {
    await this.page.goto('/omd/anesthesia_providers');
  }
}

module.exports = OMDAnesthesiaPage;