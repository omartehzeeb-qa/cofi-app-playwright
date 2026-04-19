import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'
const fs = require('fs');

import { downloadFolder } from '../constants/constants.js';
import exp from 'constants';

test.describe('Users Tests', () => {

    test.beforeEach(async ({ page, omdUsersPage }) => {
        await login(page, 'default', 'omd');

        await omdUsersPage.navigateTo();

    });

    test('User Can Be Edited ', async ({ page,omdUsersPage }) => {

        await omdUsersPage.editButtonByIndex(1).click();
        await omdUsersPage.suffixInput().fill("test");
        const responsePromise = page.waitForResponse("https://qa.cofimd.com/omd/users/*")
        await omdUsersPage.saveButton().click();

        const response = await responsePromise;
        await expect(response.status()).toBe(200);
        await page.waitForTimeout(2000)
        await expect(page.url()).toContain("omd/users#active")

    });
    test('Staff Permissions Can Be Edited ', async ({ page, omdUsersPage }) => {

        await omdUsersPage.editStaffPermissionsButtonByIndex("last()").click();
        await omdUsersPage.manageSurgeonPermissionCheckBox().click();
        const responsePromise = page.waitForResponse("https://qa.cofimd.com/omd/users/**")
        await omdUsersPage.saveButton().click();

        const response = await responsePromise;
        await expect(response.status()).toBe(200);
        await page.waitForTimeout(2000)
        await expect(page.url()).toContain("omd/users")

    });

    
    test('Has Proper Table Headers ', async ({ page,omdUsersPage }) => {

        var tabs = await omdUsersPage.namedHeaders().allInnerTexts()

        expect(tabs[0]).toContain("Name");
        expect(tabs[1]).toContain("Email");
        expect(tabs[2]).toContain("Role");
        expect(tabs[3]).toContain("Account Activated");
        expect(tabs[4]).toContain("Access");
        expect(tabs[5]).toContain("Permissions");


    });
    
    test('Table Headers Sort properly', async ({ page,omdUsersPage }) => {

        var headers = await omdUsersPage.namedHeaders().all()
        var index = 1
       for(var header of headers){
        
        if(index !== 5){
            var cellValueBefore = await omdUsersPage.tableCellByCellIndex(index).textContent();
            const responsePromise = page.waitForResponse("https://px.ads.linkedin.com/wa/")
            if(cellValueBefore.includes("Admin") || cellValueBefore.includes("All") ){
            await header.click();

            }
            await header.click();
            var cellValueAfter = await omdUsersPage.tableCellByCellIndex(index).textContent();
    
            await expect(cellValueBefore).not.toEqual(cellValueAfter);
        };
        index++
    }


    });

});