import { expect } from '@playwright/test';
const fs = require('fs');
import {test} from '../pages/baseFixture.js'

import { invoiceInfo } from '../constants/constants.js';
import { faker } from '@faker-js/faker';

test.describe('OD tests', () => {

    test.beforeEach(async ({ page, omdOptometristsPage }) => {
        await login(page, 'default', 'omd');
        await omdOptometristsPage.navigateTo();
    });

    test('Can Pause Partnership', async ({ page, omdOptometristsPage }) => {
        var name = await omdOptometristsPage.OdLinkByIndex(1).textContent();

        await omdOptometristsPage.OdLinkByIndex(1).click();
        await omdOptometristsPage.PausePartnerShipButton().click();
        await omdOptometristsPage.ConfirmButton().click();
        const responsePromise = page.waitForResponse("**/omd/partnerships/*/deactivate")
        const response = await responsePromise;
        await expect(response.status()).toBe(302);
        await omdOptometristsPage.navigateTo();

        //clean up 
        await omdOptometristsPage.pausedTab().click();
        await omdOptometristsPage.OdLinkByName(name).click();
        await omdOptometristsPage.ActivatePartnerShipButton().click();
        await omdOptometristsPage.ConfirmButton().click();

    });

    test('Can Reactivate Partnership', async ({ page,omdOptometristsPage }) => {
        var name = await omdOptometristsPage.OdLinkByIndex(1).textContent();

        await omdOptometristsPage.OdLinkByIndex(1).click();
        await omdOptometristsPage.PausePartnerShipButton().click();
        await omdOptometristsPage.ConfirmButton().click();
        const responsePromise = page.waitForResponse("**/omd/partnerships/*/deactivate")
        const response = await responsePromise;
        await omdOptometristsPage.navigateTo();
        
        await omdOptometristsPage.pausedTab().click();
        await omdOptometristsPage.OdLinkByName(name).click();
        await omdOptometristsPage.ActivatePartnerShipButton().click();
        await omdOptometristsPage.ConfirmButton().click();
        const responsePromise2 = page.waitForResponse("**/omd/partnerships/*/reactivate")
        const response2 = await responsePromise2;
        await expect(response2.status()).toBe(302);

    });
    test('Can Filter Input', async ({ page, omdOptometristsPage }) => {
        var name = await omdOptometristsPage.OdLinkByIndex(1).textContent();
        
        await omdOptometristsPage.FilterInput().fill(name);
        await page.keyboard.press('Enter');
        const responsePromise = page.waitForResponse("**/omd/partnerships*")
        const response = await responsePromise;
        await expect(response.status()).toBe(200);
    });

    test('Paused Partnership does not show up in invoice', async ({ page,omdOptometristsPage }) => {
        var name = await omdOptometristsPage.OdLinkByIndex(1).textContent();

        await omdOptometristsPage.OdLinkByIndex(1).click();
        await omdOptometristsPage.PausePartnerShipButton().click();
        await omdOptometristsPage.ConfirmButton().click();
        const responsePromise = page.waitForResponse("**/omd/partnerships/*/deactivate")
        const response = await responsePromise;
      
        await page.click('text=New Invoice');
        await page.fill('#invoice_patient_first_name', faker.person.firstName());
        await page.fill('#invoice_patient_last_name', faker.person.lastName());
        await page.selectOption('#invoice_rendering_physician_id', {index: 1});
        await page.click('text=Save & Continue');
        var vis = await omdOptometristsPage.OdSelectorBox().isVisible();
        if(vis)
        {
            await omdOptometristsPage.OdSelectorBox().click();
            await omdOptometristsPage.OdSelectorInput().fill(name);
    
            await expect(omdOptometristsPage.NoResultMessageWithName(name)).toBeVisible();
        }
        
        //clean up 
        await omdOptometristsPage.navigateTo();
        await omdOptometristsPage.pausedTab().click();
        await omdOptometristsPage.OdLinkByName(name).click();
        await omdOptometristsPage.ActivatePartnerShipButton().click();
        await omdOptometristsPage.ConfirmButton().click();
    });
});