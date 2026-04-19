import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'
const fs = require('fs');

import { downloadFolder } from '../constants/constants.js';
import exp from 'constants';
import { count } from 'console';

test.describe('Adjustments Tests', () => {

    test.beforeEach(async ({ page, omdAdjustmentsPage }) => {
        await login(page, 'default', 'omd');
        await omdAdjustmentsPage.processInvoiceToAdjustment();
    });
    test('OMD Adjustment desc modal can be opened ', async ({ page,omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await expect(omdAdjustmentsPage.manageDescriptionModal()).toBeVisible();


    });
    test('OMD Adjustment desc can be added ', async ({ page,omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();

        await expect(omdAdjustmentsPage.txtDescriptionByName(name)).toBeVisible();

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });
    test('OMD Adjustment desc can be edited ', async ({ page, omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        await omdAdjustmentsPage.btnEditByName(name).click();
        var name2 = crypto.randomUUID().toString().replace(/-/,'');
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.txtEditFieldByName(name).fill(name2);
        await omdAdjustmentsPage.btnConfirm().click();


        await expect(omdAdjustmentsPage.txtDescriptionByName(name2)).toBeVisible();

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name2).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });
    test('OMD Adjustment desc can be Deleted ', async ({ page, omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

        await expect(omdAdjustmentsPage.txtDescriptionByName(name)).toHaveCount(0);

    });
    test('OMD Adjustment desc can be reordered ', async ({ page,omdAdjustmentsPage }) => {
        //desc 1
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        //desc 2
        var name2 = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name2);
        await omdAdjustmentsPage.btnAdd().click()
        await page.waitForTimeout(1000);
        const responsePromise = omdAdjustmentsPage.responseReorder();
        await omdAdjustmentsPage.btnEditByName(name).dragTo(omdAdjustmentsPage.btnEditByName(name2))
        const response = await responsePromise;
        await expect(response.status()).toBe(200);

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnDeleteByName(name2).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });

    test('OMD Adjustment can only have 10 descs ', async ({ page,omdAdjustmentsPage }) => {
        test.setTimeout(120000);
        var names = []
        await omdAdjustmentsPage.btnManageDescription().click();
        var descriptions = await omdAdjustmentsPage.omdDescriptions().all();

        for (let i = 0; descriptions.length < 10; descriptions.length++) {
            var name = crypto.randomUUID().toString().replace(/-/,'');
            names.push(name)
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnCreateDescription().click();
            await omdAdjustmentsPage.txtName().fill(name);
            await omdAdjustmentsPage.btnAdd().click();
        }
        await omdAdjustmentsPage.btnCreateDescription().click();
        await page.waitForTimeout(1000);
        await expect(omdAdjustmentsPage.msgMaxDescs()).toBeVisible();
        //CLEAN UP
        for(const name of names){
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnDeleteByName(name).click();
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnConfirm().click();
        }

    });

    test('FAC Adjustment desc can be added', async ({ page,omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnFacilityFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();

        await expect(omdAdjustmentsPage.txtDescriptionByName(name)).toBeVisible();

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });
    test('FAC Adjustment desc can be edited ', async ({ page, omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnFacilityFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        await omdAdjustmentsPage.btnEditByName(name).click();
        var name2 = crypto.randomUUID().toString().replace(/-/,'');
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.txtEditFieldByName(name).fill(name2);
        await omdAdjustmentsPage.btnConfirm().click();


        await expect(omdAdjustmentsPage.txtDescriptionByName(name2)).toBeVisible();

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name2).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });
    test('FAC Adjustment desc can be Deleted ', async ({ page, omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnFacilityFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

        await expect(omdAdjustmentsPage.txtDescriptionByName(name)).toHaveCount(0);

    });
    test('FAC Adjustment desc can be reordered ', async ({ page,omdAdjustmentsPage }) => {
        //desc 1
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnFacilityFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        //desc 2
        var name2 = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name2);
        await omdAdjustmentsPage.btnAdd().click()
        await page.waitForTimeout(1000);
        const responsePromise = omdAdjustmentsPage.responseReorder();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnEditByName(name).dragTo(omdAdjustmentsPage.btnEditByName(name2))
        const response = await responsePromise;
        await expect(response.status()).toBe(200);

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnDeleteByName(name2).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });

    test('FAC Adjustment can only have 10 descs ', async ({ page,omdAdjustmentsPage }) => {
        test.setTimeout(120000);
        var names = []
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnFacilityFeesTab().click();
        var descriptions = await omdAdjustmentsPage.facilityDescriptions().all();

        for (let i = 0; descriptions.length < 10; descriptions.length++) {
            var name = crypto.randomUUID().toString().replace(/-/,'');
            names.push(name)
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnCreateDescription().click();
            await omdAdjustmentsPage.txtName().fill(name);
            await omdAdjustmentsPage.btnAdd().click();
        }
        await omdAdjustmentsPage.btnCreateDescription().click();
        await page.waitForTimeout(1000);

        await expect(omdAdjustmentsPage.msgMaxDescs()).toBeVisible();
        //CLEAN UP
        for(const name of names){
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnDeleteByName(name).click();
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnConfirm().click();
        }

    });

    test('ANES Adjustment desc can be added', async ({ page,omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnAnesFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();

        await expect(omdAdjustmentsPage.txtDescriptionByName(name)).toBeVisible();

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });
    test('ANES Adjustment desc can be edited ', async ({ page, omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnAnesFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        await omdAdjustmentsPage.btnEditByName(name).click();
        var name2 = crypto.randomUUID().toString().replace(/-/,'');
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.txtEditFieldByName(name).fill(name2);
        await omdAdjustmentsPage.btnConfirm().click();


        await expect(omdAdjustmentsPage.txtDescriptionByName(name2)).toBeVisible();

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name2).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });
    test('ANES Adjustment desc can be Deleted ', async ({ page, omdAdjustmentsPage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnAnesFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

        await expect(omdAdjustmentsPage.txtDescriptionByName(name)).toHaveCount(0);

    });
    test('ANES Adjustment desc can be reordered ', async ({ page,omdAdjustmentsPage }) => {
        //desc 1
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnAnesFeesTab().click();
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name);
        await omdAdjustmentsPage.btnAdd().click();
        //desc 2
        var name2 = crypto.randomUUID().toString().replace(/-/,'');
        await omdAdjustmentsPage.btnCreateDescription().click();
        await omdAdjustmentsPage.txtName().fill(name2);
        await omdAdjustmentsPage.btnAdd().click()
        await page.waitForTimeout(1000);
        const responsePromise = omdAdjustmentsPage.responseReorder();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnEditByName(name).dragTo(omdAdjustmentsPage.btnEditByName(name2))
        const response = await responsePromise;
        await expect(response.status()).toBe(200);

        //CLEAN UP
        await omdAdjustmentsPage.btnDeleteByName(name).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnDeleteByName(name2).click();
        await page.waitForTimeout(1000);
        await omdAdjustmentsPage.btnConfirm().click();

    });

    test('ANES Adjustment can only have 10 descs ', async ({ page,omdAdjustmentsPage }) => {
        test.setTimeout(120000);
        var names = []
        await omdAdjustmentsPage.btnManageDescription().click();
        await omdAdjustmentsPage.btnAnesFeesTab().click();
        var descriptions = await omdAdjustmentsPage.anesDescriptions().all();

        for (let i = 0; descriptions.length < 10; descriptions.length++) {
            var name = crypto.randomUUID().toString().replace(/-/,'');
            names.push(name)
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnCreateDescription().click();
            await omdAdjustmentsPage.txtName().fill(name);
            await omdAdjustmentsPage.btnAdd().click();
        }
        await omdAdjustmentsPage.btnCreateDescription().click();
        await page.waitForTimeout(1000);

        await expect(omdAdjustmentsPage.msgMaxDescs()).toBeVisible();
        //CLEAN UP
        for(const name of names){
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnDeleteByName(name).click();
            await page.waitForTimeout(1000);
            await omdAdjustmentsPage.btnConfirm().click();
        }

    });

});