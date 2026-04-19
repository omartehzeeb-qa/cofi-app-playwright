import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'



test.describe('Ophthalmologists tests', () => {

  test.beforeEach(async ({ page, odOphthalmologistsPage }) => {
    await login(page, 'default', 'od');
    await odOphthalmologistsPage.navigateTo();
  });

  test.fixme('View Ophthalmologists details', async ({ page, odOphthalmologistsPage }) => {
    const name = await odOphthalmologistsPage.lnkFirstPractice().textContent();
    await odOphthalmologistsPage.lnkFirstPractice().click();
    const name2 = await odOphthalmologistsPage.nameHeader().textContent()
    expect(name === name2).toBeTruthy;
  });
  test.fixme('Has Proper Table Headers ', async ({ page,odOphthalmologistsPage }) => {

    const tabs = await odOphthalmologistsPage.namedHeaders().allInnerTexts()

    expect(tabs[0]).toContain("Ophthalmologist");
    expect(tabs[1]).toContain("Practice");
    expect(tabs[2]).toContain("Practice Phone");


});
test.fixme('Table Headers Sort properly', async ({ page,odOphthalmologistsPage }) => {

  const headers = await odOphthalmologistsPage.namedHeaders().all();
  let index = 1
 for(const header of headers){
  
      const cellValueBefore = await odOphthalmologistsPage.TopNameCell().textContent();
      await page.waitForTimeout(1000);
      await header.click();
      if(index === 2){
      await header.click();
      }
      const cellValueAfter = await odOphthalmologistsPage.TopNameCell().textContent();

      await expect(cellValueBefore).not.toEqual(cellValueAfter);
  index++
}
});
test.fixme('Filter Ophthalmologists', async ({ page, odOphthalmologistsPage }) => {

  await odOphthalmologistsPage.txtFilterInput().pressSequentially('Will')

  await page.waitForTimeout(3000);

  const record1 = await odOphthalmologistsPage.TopNameCell().textContent();

  await expect(record1.toLowerCase()).toContain("will")



});
test.fixme('Surgeons Has Proper Table Headers ', async ({ page,odOphthalmologistsPage }) => {
  await odOphthalmologistsPage.lnkFirstPractice().click();
  await page.waitForTimeout(1000);

  const tabs = await odOphthalmologistsPage.surgeonNamedHeaders().allInnerTexts()

  expect(tabs[0]).toContain("Ophthalmologist");
  expect(tabs[1]).toContain("Phone");
  expect(tabs[2]).toContain("Email");


});
test.fixme('Filter Ophthalmologists Surgeons', async ({ page, odOphthalmologistsPage }) => {
  await odOphthalmologistsPage.lnkFirstPractice().click();
  await page.waitForTimeout(1000);

  await odOphthalmologistsPage.txtFilterInput().pressSequentially('Lisa')

  await page.waitForTimeout(1000);

  const record1 = await odOphthalmologistsPage.TopSurgeonNameCell().textContent();

  await expect(record1.toLowerCase()).toContain("lisa")



});
})
