import { expect, Page, Locator } from '@playwright/test';
import { getCredentials, testAccounts } from '@constants/creds';

type AccountType = 'omd' | 'od' | 'asc' | 'service_provider' | 'enterprise';

const loginWith = (account_type: AccountType): string => {
  const accountTypes = {
    omd: testAccounts.omd_account,
    od: testAccounts.od_account,
    asc: testAccounts.asc_account,
    service_provider: testAccounts.anes_account,
    enterprise: testAccounts.corp_account
  };

  return accountTypes[account_type] || '';
};

export class LoginPage {
  readonly page: Page;
  readonly emailField: Locator;
  readonly nextBtn: Locator;
  readonly passwordField: Locator;
  readonly selectAccountType: Locator;
  readonly signInBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailField = page.getByLabel('Email');
    this.nextBtn = page.getByRole('button', { name: 'Next' });
    this.passwordField = page.getByLabel('Password');
    this.selectAccountType = page.locator('#select-account');
    this.signInBtn = page.getByRole('button', { name: 'Sign in' });
  }

  async login(role: string, account_type?: AccountType): Promise<void> {
    const creds = getCredentials(role);
    
    await this.emailField.fill(creds.email);
    await this.nextBtn.click();
    await this.passwordField.fill(creds.password);

    if(role === 'omdNew') {
      await this.selectAccountType.selectOption('Newbury Eye Specialists');
    }
    else if (role !== 'admin' && role !== 'passwordTest' && account_type) {
      await this.selectAccountType.selectOption(loginWith(account_type));
    }

    await this.signInBtn.click();
    await expect(this.page).not.toHaveURL('/');

    const expectedPath = role === 'admin' || role === 'passwordTest' 
      ? `/${role}` 
      : `/${account_type}`;

    await this.page.waitForURL(expectedPath);
  }
}