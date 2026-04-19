const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import Page from '@playwright/test'

class OMDASCPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  pageHeading = () => this.page.getByRole('heading', { name: 'ASCs / Hospitals' });

  btnPausePartnership = (index) => this.page.getByRole('link', { name: 'Pause partnership' }).nth(index);
  btnActivatePartnership = (index) => this.page.getByRole('link', { name: 'Activate partnership' }).nth(index);

  allPausePartnerships = () => this.page.getByRole('link', { name: 'Pause partnership' });
  allActivatePartnerships = () => this.page.getByRole('link', { name: 'Pause partnership' });

  responsePause = () => this.page.waitForResponse("**/deactivate");
  responseActivate = () => this.page.waitForResponse("**/reactivate");

  async navigateTo() {
    await this.page.goto('/omd/asc_partnerships');
  }
}

module.exports = OMDASCPage;