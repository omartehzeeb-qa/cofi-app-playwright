import { expect, Page, Locator } from "@playwright/test";
import { downloadFolder } from '@constants/constants';
import { csvHeaders } from '@constants/constants';
import pdf from 'pdf-parse';
import fs from 'fs';
import csv from 'csv-parser';
import { exec } from "child_process";

export class OmdBasePage {
  readonly utcDate: string;
  readonly page: Page;

  readonly newInvPageHeading: Locator;
  readonly unPaidPageHeading: Locator;
  readonly depositsPageHeading: Locator;
  readonly paidPageHeading: Locator;

  //left sidebar menu
  readonly unpaidInvoicesBtn: Locator;
  readonly paidInvoicesBtn: Locator;

  //settings tab 
  readonly settingsBtn: Locator;
  readonly settingsHeading: Locator;

  //procedurrs tab
  readonly proceduresBtn: Locator;
  readonly proceduresHeading: Locator;
  readonly proceduresCard: Locator;

  //deposits tab
  readonly depositsBtn: Locator;
  readonly depositsHeading: Locator;
  readonly downloadPaymentDetailsBtn: Locator;
  readonly recentInvoices: Locator;
  readonly archiveInvoices: Locator;
  readonly statementDownloadBtn: Locator;
  readonly exportAsCsvBtn: Locator;

  //optometrists tab
  readonly optometristsBtn: Locator;
  readonly optometristsHeading: Locator;
  
  constructor(page: Page) {
    this.page = page;
    const today = new Date();

// Convert to US Eastern Time
const estDate = new Date(today.toLocaleString("en-US", { timeZone: "America/New_York" }));
// Format month/day
this.utcDate = `${estDate.getMonth() + 1}/${estDate.getDate()}`;

    this.newInvPageHeading = page.getByRole('heading', { name: 'Create a new invoice.' });
    this.unPaidPageHeading = page.getByRole('heading', { name: 'Unpaid Invoices' });
    this.depositsPageHeading = page.getByRole('heading', { name: 'Deposits' });
    this.unpaidInvoicesBtn = page.getByRole('link', { name: 'Unpaid Invoices' });
    this.paidInvoicesBtn = page.locator('#sidenav_paid_invoices');
    this.paidPageHeading = page.getByRole('heading', { name: 'Payments' });

    //settings tab
    this.settingsBtn = page.getByRole('link', { name: 'Settings' });
    this.settingsHeading = page.getByRole('heading', { name: 'Settings', exact: true });

    //procedures tab 
    this.proceduresBtn = page.getByRole('link', { name: 'Procedures' });
    this.proceduresHeading = page.getByRole('heading', { name: 'Procedures' });
    this.proceduresCard = page.locator('.card');


    //deposits tab
    this.depositsBtn = page.getByRole('link', { name: 'Deposits' });
    this.depositsHeading = page.getByRole('heading', { name: 'Deposits' });

    this.recentInvoices = page.getByRole('tab', { name: 'Recent' });
    this.archiveInvoices = page.getByRole('tab', { name: 'Archive' });
    this.downloadPaymentDetailsBtn = page.getByRole('link', { name: 'Download Payment Details ($)' });
    this.exportAsCsvBtn = page.getByRole('link', { name: 'Export as .csv file' });
    this.statementDownloadBtn = page.getByRole('link', { name: 'Download' }).first();

    //optometrists tab
    this.optometristsBtn = page.getByRole('link', { name: 'Optometrists' });
    this.optometristsHeading = page.getByRole('heading', { name: 'Co-Managing ODs' }); 

  }

  async verifyNewInvNavigation(): Promise<void> {
    await this.page.waitForURL('/omd/invoices/new');
    await this.newInvPageHeading.waitFor();
  }

  async verifyUnpaidNavigation(): Promise<void> {
    await this.page.waitForURL('omd/invoices/unpaid');
    await this.unPaidPageHeading.waitFor();
  }

  async verifyPaidNavigation(): Promise<void> {
    await this.page.waitForURL('omd/invoices/paid');
    await this.paidPageHeading.waitFor();
  }
  async verifyProcedureNavigation(): Promise<void> {
    await this.page.waitForURL('/omd/products');
    await expect(this.proceduresCard.first()).toBeVisible();
  }

  async goToUnpaidInvoices(): Promise<void> {
    await this.page.goto('omd/invoices/unpaid');
    await this.verifyUnpaidNavigation();
  }

  async goToPaidInvoices(): Promise<void> {
    await this.page.goto('omd/invoices/paid');
    await this.verifyPaidNavigation();
  }

  async clickPaidInvoices(): Promise<void> {
    await this.paidInvoicesBtn.click();
    await this.page.waitForURL('omd/invoices/paid?tab=with_fees');
    await expect(this.paidPageHeading).toBeVisible();
  }

  async verifyDepositsNavigation(): Promise<void> {
    await this.page.waitForURL('omd/deposits');
    await expect(this.depositsPageHeading).toBeVisible();
  }

  async clickSettingsBtn(): Promise<void> {
    await this.settingsBtn.click();
    await this.page.waitForURL('/omd/settings#');
    await this.settingsHeading.waitFor();
  }

  async goToProcedures(): Promise<void> {
    await this.proceduresBtn.click();
    await this.page.waitForURL('/omd/products');
    await this.proceduresHeading.waitFor();
  }

  async goToDeposits(): Promise<void> {
    await this.depositsBtn.click();
    await this.page.waitForURL('omd/deposits');
    await expect(this.depositsHeading).toBeVisible();
  }

  async goToOptometrists(): Promise<void> {
    await this.page.goto('omd/partnerships');
    await this.optometristsHeading.waitFor();
  }

  async restoreDefaultColumns(list: 'unpaid' | 'paid'): Promise<void> {
    const csrfToken = await this.page.locator('meta[name="csrf-token"]').getAttribute('content') || '';
    const response = await this.page.request.patch(
      '/omd/omd_practices/dc59bd80-df68-4d12-afd3-c4c28c7f426e/restore_default_columns',
      {
        data: JSON.stringify({ context: list }),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        }
      })
      if (!response.ok()) {
        console.error('Failed to restore default columns', response.status());
      }
  }

  async invoiceData(invoiceId: string, invoiceType: string): Promise<any> {
    let endpoint: string;
    
    if (invoiceType === 'unpaid') {
      endpoint = `${invoiceId}/pdf`;
    } else if (invoiceType === 'paid') {
      endpoint = `${invoiceId}/invoice`;
    } else {
      endpoint = `${invoiceId}/receipt`;
    }
  
    const res = await this.page.request.get(endpoint);
    expect(res.status()).toBe(200);
    const data = await res.body();
    const invoiceData = await pdf(data);
    return invoiceData;
  }
  
  async getInvoiceNum(invoiceId: string, invoiceType: string): Promise<string> {
    const invoiceData = await this.invoiceData(invoiceId, invoiceType);
    const invoiceMatch = invoiceData.text.match(/Invoice #:\s*([A-Z0-9]+)/);
    const invoiceNum = invoiceMatch ? invoiceMatch[1] : '';
    return invoiceNum;
  }

  async getFirstStatementDate(downloadBtn: Locator): Promise<string> {
    const csvHref = await downloadBtn.getAttribute('href');
    const dateMatch = csvHref.match(/for_date=(\d{4}-\d{2}-\d{2})/);
    if (dateMatch) {
      const date = dateMatch[1];
      return date;
    } 
  }

  async downloadInvoices(csvType: string, tab?: 'recent' | 'archive'): Promise<{ statementDate: string, filePath: string }> {
    // For paid invoices
    if (csvType === 'paid') {
      if (tab === 'recent') {
        await this.recentInvoices.click();
        await this.downloadPaymentDetailsBtn.waitFor({ state: 'visible' });
      } else if (tab === 'archive') {
        await this.archiveInvoices.click();
        await this.downloadPaymentDetailsBtn.waitFor({ state: 'visible' });
      }
    }

    // Determine the download button to click
    let downloadButton: Locator;
    let statementDate: string;
    if (csvType === 'deposits') {
      downloadButton = this.statementDownloadBtn;
      statementDate = await this.getFirstStatementDate(downloadButton);
    }
    else{
      downloadButton = csvType === 'unpaid' ? this.exportAsCsvBtn : this.downloadPaymentDetailsBtn;
    }

    const downloadPromise = this.page.waitForEvent('download');
    await downloadButton.click();
    const download = await downloadPromise;

    const filePath = `${downloadFolder}${download.suggestedFilename()}`;
    await download.saveAs(filePath);
    return { filePath, statementDate };
  }

  async verifyCsvHeaders(csvType: string, filePath: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      
      const stream = fs.createReadStream(filePath)
        .pipe(csv())
        .on('headers', (headers: string[]) => {
          try {
            expect(headers).toEqual(csvHeaders[csvType]);
            stream.destroy(); // Stop processing after headers check
            resolve(true);
          } catch (error) {
            stream.destroy();
            reject(new Error(`CSV header mismatch: ${error.message}`));
          }
        })
        .on('error', error => {
          stream.destroy();
          reject(new Error(`File read error: ${error.message}`));
        })
        .on('end', () => {
          // Handle case where no headers were received
          if (!stream.destroyed) {
            reject(new Error('CSV file contained no headers'));
          }
        });
    });
  }

  async getCsvData(invoiceId: string, csvType: string, filePath: string): Promise<any> {
    let invoiceNum: string;
    if(csvType !== 'deposits'){
      invoiceNum = await this.getInvoiceNum(invoiceId, csvType);
    }
  
    return new Promise((resolve, reject) => {
      const allInvoices: any[] = [];
      const stream = fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data: any) => {
          try {
            if(csvType === 'deposits'){
              allInvoices.push(data);
          }
          else{
            if (data['Invoice #'] === invoiceNum) {
              stream.destroy(); // Stop reading once we find the match
              resolve(data);
            }
          }}
           catch (error) {
            stream.destroy();
            reject(error);
          }
        })
        .on('end', () => {
          if(csvType === 'deposits'){
          resolve(allInvoices);
          }
          else{ reject(new Error(`Invoice ${invoiceNum} not found in CSV`)); }
        })
        .on('error', (error) => {
          reject(new Error(`CSV read error: ${error.message}`));
        });
    });
  }



}