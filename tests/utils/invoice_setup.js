export async function setupInvoice(page, opts) {
    await page.click('text=New Invoice');
    await page.fill('#invoice_patient_first_name', opts.firstName);
    await page.fill('#invoice_patient_last_name', opts.lastName);
    await page.selectOption('#invoice_rendering_physician_id', {index: 1});
    await page.click('text=Save & Continue');
    if(opts.od) await page.selectOption('#invoice_referring_od_id', opts.od);
    if(opts.asc) await page.selectOption('#invoice_asc_id', opts.asc);
    if(opts.anes) await page.selectOption('#invoice_anesthesia_provider_id', opts.anes);
    await page.click('text=Save & Continue');
    await page.click('text='+opts.procedure);
    await page.getByRole('button', { name: 'Add' }).click();
    await page.click('text=Save & Continue');
    await page.click('text=Save & View Invoice');
};

export async function setupInvoiceToAdjustments(page, opts) {
    await page.click('text=New Invoice');
    await page.fill('#invoice_patient_first_name', opts.firstName);
    await page.fill('#invoice_patient_last_name', opts.lastName);
    await page.selectOption('#invoice_rendering_physician_id', {index: 1});
    await page.click('text=Save & Continue');
    if(opts.od) await page.selectOption('#invoice_referring_od_id', opts.od);
    if(opts.asc) await page.selectOption('#invoice_asc_id', opts.asc);
    if(opts.anes) await page.selectOption('#invoice_anesthesia_provider_id', opts.anes);
    await page.click('text=Save & Continue');
    await page.click('text='+opts.procedure);
    await page.getByRole('button', { name: 'Add' }).click();
    await page.click('text=Save & Continue');
};

export async function setupInvoiceToProcedure(page, opts) {
    await page.click('text=New Invoice');
    await page.fill('#invoice_patient_first_name', opts.firstName);
    await page.fill('#invoice_patient_last_name', opts.lastName);
    await page.selectOption('#invoice_rendering_physician_id', {index: 1});
    await page.click('text=Save & Continue');
    if(opts.od) await page.selectOption('#invoice_referring_od_id', opts.od);
    if(opts.asc) await page.selectOption('#invoice_asc_id', opts.asc);
    if(opts.anes) await page.selectOption('#invoice_anesthesia_provider_id', opts.anes);
    await page.click('text=Save & Continue');

};