import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'
import { faker } from '@faker-js/faker';

import { invoiceInfo } from '../constants/constants.js';

test.describe('ASCs / Hospitals', () => {
  test.beforeEach(async ({ page, omdASCPage }) => {
    await login(page, 'default', 'omd');
    await omdASCPage.navigateTo();
  });

  test('Can Pause and Activate an ASC', async ({ page, omdASCPage }) => {
    const paused = omdASCPage.allPausePartnerships().count();
    const pauseResponsePromise = omdASCPage.responsePause();
    await omdASCPage.btnPausePartnership(0).click();
    const pauseResponse = await pauseResponsePromise;
    await expect(pauseResponse.status()).toBe(200);
    let newPause = omdASCPage.allPausePartnerships().count();
    expect(paused !== newPause);
    const activateResponsePromise = omdASCPage.responseActivate();
    await omdASCPage.btnActivatePartnership(0).click();
    const activateResponse = await activateResponsePromise;
    await expect(activateResponse.status()).toBe(200);
    newPause = omdASCPage.allPausePartnerships().count();
    expect(paused === newPause);
    await expect(omdASCPage.pageHeading()).toBeVisible();
  });

  test('Paused ASC not available on invoice', async ({ page, omdASCPage, omdNewInvoicePage }) => {
    const pauseResponsePromise = omdASCPage.responsePause();
    await omdASCPage.btnPausePartnership(0).click();
    const pauseResponse = await pauseResponsePromise;
    await expect(pauseResponse.status()).toBe(200);
    await omdNewInvoicePage.navigateTo();
    await omdNewInvoicePage.textFirstName().fill(faker.person.firstName());
    await omdNewInvoicePage.textLastName().fill(faker.person.lastName());
    await omdNewInvoicePage.dropdownSurgeon().click();
    await omdNewInvoicePage.dropdownSurgeonItem(0).click();
    await omdNewInvoicePage.btnSaveAndContinue().click();
    await omdNewInvoicePage.dropdownFacility().click();
    const count = await omdNewInvoicePage.dropdownFacilityItem(2).count();
    expect(count).toEqual(0);
    await omdASCPage.navigateTo();
    const activateResponsePromise = omdASCPage.responseActivate();
    await omdASCPage.btnActivatePartnership(0).click();
    const activateResponse = await activateResponsePromise;
    await expect(activateResponse.status()).toBe(200);
  });
});