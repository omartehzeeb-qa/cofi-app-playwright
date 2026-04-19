import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'
import { faker } from '@faker-js/faker';

import { invoiceInfo } from '../constants/constants.js';

test.describe('OMD Anesthesia Tests', () => {
  test.beforeEach(async ({ page, omdAnesthesiaPage }) => {
    await login(page, 'default', 'omd');
    await omdAnesthesiaPage.navigateTo();
  });

  test('Can Pause and Activate an Anes', async ({ page, omdAnesthesiaPage }) => {
    const paused = omdAnesthesiaPage.allPausePartnerships().count();
    const pauseResponsePromise = omdAnesthesiaPage.responsePause();
    await omdAnesthesiaPage.btnPausePartnership(0).click();
    const pauseResponse = await pauseResponsePromise;
    await expect(pauseResponse.status()).toBe(200);
    let newPause = omdAnesthesiaPage.allPausePartnerships().count();
    expect(paused !== newPause);
    const activateResponsePromise = omdAnesthesiaPage.responseActivate();
    await omdAnesthesiaPage.btnActivatePartnership(0).click();
    const activateResponse = await activateResponsePromise;
    await expect(activateResponse.status()).toBe(200);
    newPause = omdAnesthesiaPage.allPausePartnerships().count();
    expect(paused === newPause);
    await expect(omdAnesthesiaPage.pageHeading()).toBeVisible();
  });

  test('Paused Anes not available on invoice', async ({ page, omdAnesthesiaPage, omdNewInvoicePage }) => {
    const pauseResponsePromise = omdAnesthesiaPage.responsePause();
    await omdAnesthesiaPage.btnPausePartnership(0).click();
    const pauseResponse = await pauseResponsePromise;
    await expect(pauseResponse.status()).toBe(200);
    await omdNewInvoicePage.navigateTo();
    await omdNewInvoicePage.textFirstName().fill(faker.person.firstName());
    await omdNewInvoicePage.textLastName().fill(faker.person.lastName());
    await omdNewInvoicePage.dropdownSurgeon().click();
    await omdNewInvoicePage.dropdownSurgeonItem(0).click();
    await omdNewInvoicePage.btnSaveAndContinue().click();
    await omdNewInvoicePage.dropdownAnesthesia().click();
    const count = await omdNewInvoicePage.dropdownAnesthesiaItem(2).count();
    expect(count).toEqual(0);
    await omdAnesthesiaPage.navigateTo();
    const activateResponsePromise = omdAnesthesiaPage.responseActivate();
    await omdAnesthesiaPage.btnActivatePartnership(0).click();
    const activateResponse = await activateResponsePromise;
    await expect(activateResponse.status()).toBe(200);
  });
});