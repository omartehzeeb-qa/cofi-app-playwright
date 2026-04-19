import { expect, Page, Locator } from "@playwright/test";
import { referringOd, facility, anesthesia } from "@constants/constants";



export type ODDetails = {
    odName: string;
    practiceName: string;
    address: string;
    activeStatus?: string;
    alphaeon: boolean;
    carecredit: boolean;
  };
  
  export type SuspendedODDetails = {
    odName: string;
    practiceName: string;
    address: string;
  };
  

export class PartnersTab {
    readonly page: Page;
    readonly omdPartnersTab: Locator;

    // Optometrist table
    readonly activeOptHeading: Locator;
    readonly oDActiveTableLocator: Locator;

    // Facility table
    readonly activeFacilityHeading: Locator;
    readonly facilityTableLocator: Locator;

    // Anes table
    readonly anesTableLocator: Locator;

    readonly fullText: Locator;
    readonly confirmBtn: Locator;
    readonly alphaeonToggle: Locator;
    readonly carecreditToggle: Locator;


    constructor(page: Page) {
        this.page = page;
        this.omdPartnersTab = page.getByRole('tab', { name: 'Partners' });

        // Optometrist table
        this.activeOptHeading = page.getByRole('heading', { name: 'Optometrists (Active)' });
        this.oDActiveTableLocator = page.locator('#DataTables_Table_0');

        // Facility table
        this.activeFacilityHeading = page.getByRole('heading', { name: 'Facilities / Hospitals (Active)' });
        this.facilityTableLocator = page.locator('#DataTables_Table_2');

        // Anes table
        this.anesTableLocator = page.locator('#DataTables_Table_4');

        this.fullText = page.locator('#partners-content');
        this.confirmBtn = page.getByRole('button', { name: 'Confirm' });
        this.alphaeonToggle =  this.page.locator('a[href*="enable_disable_omd_participant"]').first();
        this.carecreditToggle =  this.page.locator('a[href*="enable_disable_carecredit_omd_participant"]').first();
    }

    async goToPartnersTab(): Promise<void> {
        await this.omdPartnersTab.click();
        await expect(this.page).toHaveURL(/admin\/omd_practices\/.*#partners/);
    }

    // get Opt from Admin
    async getOptometristsDetailsFromAdmin(odStatus: 'active' | 'pause'): Promise<ODDetails | SuspendedODDetails | null> {
        await expect(this.activeOptHeading).toBeVisible();
        const text = await this.fullText.innerText();
      
        if (odStatus === 'active') {
          const activeOD = this.extractFirstODFromSection(text,'Optometrists (Active)', 'Optometrists (Suspended)', 4
        ) as Omit<ODDetails, 'alphaeon' | 'carecredit'> | null;
      
          if (activeOD) {
            const alphaeonClass = await this.alphaeonToggle.getAttribute('class');
            const carecreditClass = await this.carecreditToggle.getAttribute('class');
      
            const alphaeon = alphaeonClass?.includes('text-toggle-on') ?? false;
            const carecredit = carecreditClass?.includes('text-toggle-on') ?? false;
      
            return {
              ...activeOD, alphaeon, carecredit
            };
          } else {
            return null;
          }
        } else if (odStatus === 'pause') {
          const suspendedOD = this.extractFirstODFromSection(text,'Optometrists (Suspended)', 'Facilities / Hospitals (Active)', 3
          ) as SuspendedODDetails | null;
      
          return suspendedOD ?? null;
        }
        return null;
    }
      

    private extractFirstODFromSection(fullText: string, sectionStartLabel: string, sectionEndLabel: string, expectedFields: number
      ): ODDetails | SuspendedODDetails | null {
        const start = fullText.indexOf(sectionStartLabel);
        const end = fullText.indexOf(sectionEndLabel);
      
        if (start === -1 || end === -1) return null;
      
        const lines = fullText
          .slice(start, end)
          .split('\n')
          .map(line => line.trim())
          .filter(line => line && !/^(Optometrists|New Partnership|Referring OD|Practice|Address)/.test(line));
      
        for (const line of lines) {
          const parts = line.split('\t');
      
          if (expectedFields === 4 && parts.length >= 4) {
            const [odName, practiceName, address, activeStatus] = parts;
            return { odName, practiceName, address, activeStatus }; 
          }
      
          if (expectedFields === 3 && parts.length >= 3) {
            const [odName, practiceName, address] = parts;
            return { odName, practiceName, address }; 
          }
        }
        return null;
    }

    async activatePartner(partner: 'od' | 'fac'| 'anes'): Promise<void> {
      let tableLocator: Locator;
      let partnerName: string;
      let suspendedTable: Locator;

      if (partner === 'od') {
      tableLocator = this.oDActiveTableLocator;
      partnerName = referringOd.qa.name;
      suspendedTable = this.page.locator('#DataTables_Table_1');
      } else if (partner === 'fac') {
      tableLocator = this.facilityTableLocator;
      partnerName = facility.qa;
      suspendedTable = this.page.locator('.dataTables_wrapper:nth-child(10)');
      } else if (partner === 'anes') {
      tableLocator = this.anesTableLocator;
      partnerName = anesthesia.qa;
      suspendedTable = this.page.locator('#DataTables_Table_5');
      }

      const tableText = await tableLocator.textContent();
      if (!tableText.includes(partnerName)) {
      const activateButton = suspendedTable.locator(`tbody tr:has-text('${partnerName}')`).locator('a[data-method="post"]:has-text("Activate")');
      debugger;
      await activateButton.click();
      
      await this.confirmBtn.click();
      await this.page.reload({ waitUntil: 'domcontentloaded' });
      const updatedTableText = await tableLocator.textContent();
      expect(updatedTableText).toContain(partnerName);
      }
    }

    async suspendPartners(partner: 'od'| 'fac' | 'anes'): Promise<void> {
      let tableLocator: Locator;
      if (partner === 'od') {
        tableLocator = this.oDActiveTableLocator;
      }
      else if (partner === 'fac') {
        tableLocator = this.facilityTableLocator;
      }
      else if (partner === 'anes') {
        tableLocator = this.anesTableLocator;
      }

      // Ensure the table is visible
      await tableLocator.waitFor({ state: 'visible' });

      while (true) {
      // Check if the table is empty
      if (await tableLocator.textContent().then(text => text.includes('No data available in table'))) {
        return;
      }

      const suspendButton = tableLocator.locator('tbody tr').first().locator('a[data-method="post"]:has-text("Suspend")');
      await suspendButton.click();
      await this.confirmBtn.click();
      await this.page.reload({ waitUntil: 'domcontentloaded' });   
      }
    }
}