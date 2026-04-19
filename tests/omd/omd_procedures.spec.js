import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'
const fs = require('fs');

import { downloadFolder } from '../constants/constants.js';
import exp from 'constants';

test.describe('Procedure Tests', () => {

    test.beforeEach(async ({ page, omdProcedurePage }) => {
        await login(page, 'default', 'omd');
        await omdProcedurePage.navigateTo();
    });

    test('Procedure can be added ', async ({ page,omdProcedurePage }) => {
        var name = crypto.randomUUID().toString();
        await omdProcedurePage.createProcedure(name)
        var savedName = await omdProcedurePage.hdrProductName().textContent()
        await expect(savedName).toContain(name);

    });

    test('Procedures can be reordered ', async ({ page, omdProcedurePage }) => {
        var name = crypto.randomUUID().toString();
        var name2 = crypto.randomUUID().toString();
        await omdProcedurePage.createProcedure(name)
        
        await omdProcedurePage.navigateTo();

        await omdProcedurePage.createProcedure(name2)

        await omdProcedurePage.navigateTo();

        const responsePromise = page.waitForResponse("**/omd/products/reorder")
        await omdProcedurePage.procedureCardByName(name).dragTo(omdProcedurePage.procedureCardByName(name2));
        const response = await responsePromise;
        await expect(response.status()).toBe(200);
        
    });

    test('Procedure can be archived ', async ({ page,omdProcedurePage }) => {
        var name = crypto.randomUUID().toString();
        await omdProcedurePage.createProcedure(name)

        await omdProcedurePage.navigateTo();

        await omdProcedurePage.procedureCardByName(name).click();
        await omdProcedurePage.btnEditProcedure().click();
        await omdProcedurePage.btnArchiveProcedure().click();
        await omdProcedurePage.btnConfirmProcedure().click();
        await expect(omdProcedurePage.procedureCardByName(name)).toHaveCount(0);


    });

    test('Procedure can be restored ', async ({ page,omdProcedurePage }) => {
        var name = crypto.randomUUID().toString();
        await omdProcedurePage.createProcedure(name)

        await omdProcedurePage.navigateTo();

        await omdProcedurePage.procedureCardByName(name).click();
        await omdProcedurePage.btnEditProcedure().click();
        await omdProcedurePage.btnArchiveProcedure().click();
        await omdProcedurePage.btnConfirmProcedure().click();
        await omdProcedurePage.tabArchived().click();
        await omdProcedurePage.procedureCardByName(name).click();
        await omdProcedurePage.btnEditProcedure().click();
        await omdProcedurePage.btnRestoreProcedure().click();
        await omdProcedurePage.btnConfirmProcedure().click();

        await expect(omdProcedurePage.procedureCardByName(name)).toHaveCount(1);
    });
    test('Procedure Group can be added ', async ({ page,omdProcedurePage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await page.waitForTimeout(1000);
        await omdProcedurePage.btnProcedureGroups().click();
        await omdProcedurePage.btnCreateGroup().click();
        await page.waitForTimeout(1000);
        await omdProcedurePage.txtGroupName().fill(name);
        await omdProcedurePage.btnAddGroup().click();
        await omdProcedurePage.btnClose().click();

        await expect(omdProcedurePage.lblByName(name)).toBeVisible();
        await omdProcedurePage.btnProcedureGroups().click();
        await omdProcedurePage.deleteProcedureGroupByName(name);

    });

    test('Procedure Group can be deleted ', async ({ page,omdProcedurePage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        await page.waitForTimeout(1000);
        await omdProcedurePage.btnProcedureGroups().click();
        await omdProcedurePage.btnCreateGroup().click();
        await page.waitForTimeout(1000);
        await omdProcedurePage.txtGroupName().fill(name);
        await omdProcedurePage.btnAddGroup().click();
        await omdProcedurePage.btnDeleteByName(name).click();
        await omdProcedurePage.btnConfirm().click();
        await omdProcedurePage.btnClose().click();

        await expect(omdProcedurePage.lblByName(name)).toHaveCount(0);

    });
    test('Procedure Group can be edited ', async ({ page,omdProcedurePage }) => {
        var name = crypto.randomUUID().toString().replace(/-/,'');
        var name2 = crypto.randomUUID().toString().replace(/-/,'');

        await page.waitForTimeout(1000);
        await omdProcedurePage.btnProcedureGroups().click();
        await omdProcedurePage.btnCreateGroup().click();
        await page.waitForTimeout(1000);
        await omdProcedurePage.txtGroupName().fill(name);
        await omdProcedurePage.btnAddGroup().click();
        await omdProcedurePage.btnEditByName(name).click();
        await omdProcedurePage.txtGroupName().fill(name2);
        await omdProcedurePage.btnConfirm().click();

        await omdProcedurePage.btnClose().click();

        await expect(omdProcedurePage.lblByName(name2)).toBeVisible();

    });

    test('Procedure Group appears on new invoice ', async ({ page,omdProcedurePage }) => {
        test.setTimeout(120000);

        var name = crypto.randomUUID().toString().replace(/-/,'');
        await page.waitForTimeout(1000);
        await omdProcedurePage.btnProcedureGroups().click();
        await omdProcedurePage.btnCreateGroup().click();
        await page.waitForTimeout(1000);
        await omdProcedurePage.txtGroupName().fill(name);
        await omdProcedurePage.btnAddGroup().click();
        await omdProcedurePage.btnClose().click();
        await omdProcedurePage.processInvoiceToProcedure();


        await expect(omdProcedurePage.lblByName(name)).toBeVisible();

        await omdProcedurePage.navigateTo();
        await page.waitForTimeout(1000);
        await omdProcedurePage.btnProcedureGroups().click();
        await omdProcedurePage.deleteProcedureGroupByName(name);


    });
    
    test('Max Procedure Group Messsage appears ', async ({ page,omdProcedurePage }) => {
        test.setTimeout(120000);

        var maxReached = false
        var names = []
        await page.waitForTimeout(1000);
        await omdProcedurePage.btnProcedureGroups().click();
        while(!maxReached){
            var name = crypto.randomUUID().toString().replace(/-/,'');   
            await page.waitForTimeout(1000);
            await omdProcedurePage.btnCreateGroup().click();
            await page.waitForTimeout(1000);
            await omdProcedurePage.txtGroupName().fill(name);
            await omdProcedurePage.btnAddGroup().click();

            maxReached = await omdProcedurePage.msgMaxGroups().isVisible();
            names.push(name);
        }

        await expect(omdProcedurePage.msgMaxGroups()).toBeVisible();

        for(const name of names){
            await page.waitForTimeout(1000);
            await omdProcedurePage.deleteProcedureGroupByName(name);
        }

    });

    test('Procedure Name is required', async ({ page,omdProcedurePage }) => {
        await omdProcedurePage.btnAddProcedure().click();
        await omdProcedurePage.btnSaveProcedure().click();
        await expect(omdProcedurePage.errorName()).toBeVisible();
    });

    test('Amount Fields Must Be Numbers', async ({ page,omdProcedurePage }) => {
        await omdProcedurePage.btnAddProcedure().click();
        await omdProcedurePage.inputUnilateral().fill('abc');
        await omdProcedurePage.inputBilateral().fill('abc');
        await expect(omdProcedurePage.errorUnilateral()).toHaveText('Amount must be a numerical value.');
        await expect(omdProcedurePage.errorBilateral()).toHaveText('Amount must be a numerical value.');
    });

    test('CoManagement Field Validations', async ({ page,omdProcedurePage }) => {
        await omdProcedurePage.procedureCardByName("Fee Validation Test").click();
        await omdProcedurePage.tabComanagement().click();
        await omdProcedurePage.btnAddComanagementFee().click();
        await expect(omdProcedurePage.headerNewCoMgFee()).toBeVisible();
        await omdProcedurePage.btnSave().click();
        await expect(omdProcedurePage.errorCoMgName()).toBeVisible();
        await expect(omdProcedurePage.errorNoFeeType()).toBeVisible();
        await omdProcedurePage.selectorCoMgFeePercent().check();
        await expect(omdProcedurePage.inputCoMgFeePercent()).toBeVisible();
        await omdProcedurePage.btnSave().click();
        await expect(omdProcedurePage.errorCoMgPercentFee()).toBeVisible();
        await omdProcedurePage.selectorCoMgFeeFlat().check();
        await expect(omdProcedurePage.inputCoMgFeeFlatUnilateral()).toBeVisible();
        await omdProcedurePage.btnSave().click();
        await expect(omdProcedurePage.errorCoMgBilateralFeeBlank()).toBeVisible();
        await expect(omdProcedurePage.errorCoMgUniltateralFeeBlank()).toBeVisible();
        await expect(omdProcedurePage.errorCoMgBilateralFeeZero()).toBeVisible();
        await expect(omdProcedurePage.errorCoMgUniltateralFeeZero()).toBeVisible();
        await omdProcedurePage.inputCoMgFeeFlatUnilateral().fill('100');
        await omdProcedurePage.inputCoMgFeeFlatBilateral().fill('100');
        await omdProcedurePage.btnSave().click();
        await expect(omdProcedurePage.errorCoMgBilateralFeeHigh()).toBeVisible();
        await expect(omdProcedurePage.errorCoMgUnilateralFeeHigh()).toBeVisible();
    });

    test('Facility Field Validations', async ({ page,omdProcedurePage }) => {
        await omdProcedurePage.procedureCardByName("Fee Validation Test").click();
        await omdProcedurePage.tabFacilities().click();
        await omdProcedurePage.btnEditFacFeeCard(2).click();
        await expect(omdProcedurePage.headerFacFeeModal()).toBeVisible();
        await omdProcedurePage.inputFacFeeUnilateral().fill("0");
        await omdProcedurePage.inputFacFeeBilateral().fill("0");
        await omdProcedurePage.btnSaveFacFee().click();
        await expect(omdProcedurePage.errorFacFeeUnilateral()).toBeVisible();
        await expect(omdProcedurePage.errorFacFeeBilateral()).toBeVisible();
    });

    test('Anesthesia Field Validations', async ({ page,omdProcedurePage }) => {
        await omdProcedurePage.procedureCardByName("Fee Validation Test").click();
        await omdProcedurePage.tabAnesthesia().click();
        await omdProcedurePage.btnEditAnesFeeCard(2).click();
        await expect(omdProcedurePage.headerAnesFeeModal()).toBeVisible();
        await omdProcedurePage.inputAnesFeeBilateral().fill("0");
        await omdProcedurePage.inputAnesFeeUnilateral().fill("0");
        await omdProcedurePage.btnSaveAnesFee().click();
        await expect(omdProcedurePage.errorAnesFeeUnilateral()).toBeVisible();
        await expect(omdProcedurePage.errorAnesFeeBilateral()).toBeVisible();
    });

});