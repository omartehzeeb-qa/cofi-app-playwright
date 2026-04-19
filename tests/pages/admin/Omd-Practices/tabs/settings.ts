import { Page, Locator, expect } from '@playwright/test';

export class SettingsTab {
  readonly page: Page;
  readonly settingsTab: Locator;
  readonly savedPaymentToggleOff: Locator;
  readonly SavedPaymentToggle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.settingsTab = page.getByRole('tab', { name: 'Settings' });
    this.savedPaymentToggleOff = page.locator('#disabled_save_payment_toggle');
    this.SavedPaymentToggle = page.locator('a[href*="/payment_settings/save_payment_details"]');
  }

  async goToSettingsTab(): Promise<void> {
    await this.settingsTab.click();
    await this.page.waitForURL(/admin\/omd_practices\/.*#settings/);
  }

  async verifySavedPaymnetInfo(value: boolean): Promise<void> {
    await this.goToSettingsTab();
    if (value === false) {
      await this.savedPaymentToggleOff.isVisible();
    }
  }
  async enableSavedPaymentToggle() {
    await this.goToSettingsTab();
  
    // Ensure toggle exists before checking state
    await expect(this.SavedPaymentToggle).toBeVisible();
  
    const classes = await this.SavedPaymentToggle.getAttribute('class');
    const isDisabled = classes?.includes('text-toggle-off');
  
    if (isDisabled) {
      await this.SavedPaymentToggle.click();
  
      // Wait for state change
      await expect(this.SavedPaymentToggle)
        .not.toHaveClass(/text-toggle-off/);
    }
  }

}