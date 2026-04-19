import { expect, Page, Locator } from '@playwright/test';
import { invoiceInfo } from '@constants/constants';
import { InvoiceBasePage } from '@pages/omd/invoices/invoice-base-page';

export class Partners {
    readonly page: Page;
    readonly invoiceBase: InvoiceBasePage;
    
    constructor(page: Page, invoiceBase: InvoiceBasePage) {
        this.page = page;
        this.invoiceBase = invoiceBase; 
    }

    async savePartnersInfo(): Promise<void> {
      await this.page.waitForURL(/\/edit_partners/);
      await this.invoiceBase.saveContinueBtn.click();
    }
    
    async AddandsavePartnersInfo(): Promise<void> {
      await this.page.waitForURL(/\/edit_partners/);
      await this.invoiceBase.partnerSelectDropdown.selectOption('97587056-2d3c-4c38-ae5f-25b3f3a042e1');
      await this.invoiceBase.saveContinueBtn.click();
    }

    async updatePartnersInfo(invoiceId: string, invoice_type: 'full' | 'basic'): Promise<void> {
      await this.invoiceBase.goToInv(invoiceId);
      await this.invoiceBase.editPartnersBtn.click();
      await this.invoiceBase.selectDropDown('coManagingOD');
      await this.invoiceBase.selectDropDown('facility');
      await this.invoiceBase.selectDropDown('anesthesia');
      if (invoice_type === 'full'){
        await this.invoiceBase.saveContinueBtn.click();
      } else if (invoice_type === 'basic'){
        await this.invoiceBase.saveCloseBtn.click();
      }
  }
    
      async verifyPartnerInfo(invoiceId: string, info: string): Promise<void> {
        await this.page.waitForURL(new RegExp(`${invoiceId}.*`));
        if(info === 'Optometrist'){
          await expect(
            this.page.getByRole('cell', { 
              name: `${invoiceInfo.odPractice}`
            })
          ).toBeVisible();
        }
        if(info === 'Facility'){
          await expect(
            this.page.getByRole('cell', { 
              name: `${invoiceInfo.facility}`
            })
          ).toBeVisible();
        }
        if(info === 'Anesthesia'){
        await expect(
          this.page.getByRole('cell', { 
            name: `${invoiceInfo.anesthesia}`
          })
        ).toBeVisible();
        }
      }
}