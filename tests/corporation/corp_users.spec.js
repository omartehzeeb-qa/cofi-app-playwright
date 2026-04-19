import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Users Tests', () => {

    test.beforeEach(async ({ page,corpUsersPage }) => {
        await login(page, 'default', 'corp');
        await corpUsersPage.navigateTo();
    });

    test.fixme('Users Blurb', async ({ page,corpUsersPage }) => {
        await expect(corpUsersPage.blurb()).toBeVisible();
    });
});