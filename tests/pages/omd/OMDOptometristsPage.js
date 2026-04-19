const { expect } = require('@playwright/test');
import { baseUrl } from '../../constants/constants.js';
import { Page } from '@playwright/test'; // Import Page if necessary

class OMdOptometristsPage {
  constructor(page) {
    this.page = page;
  }

  // Define properties using arrow functions
  OdLinkByIndex = (index) => this.page.locator(`(//table[@id='filter-list']//tbody//tr)[${index}]//td[2]//a`);

  PausePartnerShipButton = () => this.page.getByRole('link', { name: 'Pause Partnership' });

  ActivatePartnerShipButton = () => this.page.getByRole('link', { name: 'Activate Partnership' });

  ConfirmButton = () => this.page.getByRole('button', { name: 'Confirm' });

  pausedHeader = () => this.page.locator('//thead//th[text()="Paused"]');

  pausedTab = () => this.page.locator('//a[text()="Paused"]');

  OdLinkByName = (name) => this.page.locator(`(//tr//a[text()='${name}'])[1]`);

  FilterInput = () => this.page.getByPlaceholder('filter list');

  OdSelectorBox = () => this.page.getByRole('combobox', { name: 'Add Co-Managing Optometrist' });

  OdSelectorInput = () => this.page.locator('//select[@title="Add Co-Managing Optometrist"]//following-sibling::div//input[@type="search"]');

  NoResultMessageWithName = (name) => this.page.getByText(`No results matched "${name}"`);

  async navigateTo() {
    await this.page.waitForLoadState('networkidle');
    await this.page.goto('/omd/partnerships');
  }
}

module.exports = OMdOptometristsPage;
