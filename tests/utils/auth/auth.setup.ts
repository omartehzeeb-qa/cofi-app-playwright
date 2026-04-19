import { test as setup } from '@fixtures/baseFixtures';
import { AUTH_STATES }  from '@playwright-config';
import { env } from '@constants/constants';

setup('Login to cofi as omd', async ({ loginPage }) => {
    await loginPage.login('default', 'omd');
    await loginPage.page.context().storageState({ path: AUTH_STATES.OMD });
});

setup('Login to cofi as omd(newburry)', async ({ loginPage }) => {
    await loginPage.login('omdNew', 'omd');
    await loginPage.page.context().storageState({ path: AUTH_STATES.omdNew });
});

setup('Login to cofi as od', async ({ loginPage }) => {
    await loginPage.login('default', 'od');
    await loginPage.page.context().storageState({ path: AUTH_STATES.OD });
});

setup('Login to cofi as asc', async ({ loginPage }) => {
    await loginPage.login('default', 'asc');
    await loginPage.page.context().storageState({ path: AUTH_STATES.ASC });
});

setup('Login to cofi as anes', async ({ loginPage }) => {
    await loginPage.login('default', 'service_provider');
    await loginPage.page.context().storageState({ path: AUTH_STATES.ANES });
});

setup('Login as Cofi admin', async ({ loginPage }) => {
    setup.skip(env !== 'qa', 'Skipping non-QA environment setup');
    await loginPage.login('admin');
    await loginPage.page.context().storageState({ path: AUTH_STATES.ADMIN });
});

setup('Login to Cofi as corp', async ({ loginPage }) => {
    await loginPage.login('default', 'enterprise');
    await loginPage.page.context().storageState({ path: AUTH_STATES.CORP });
});