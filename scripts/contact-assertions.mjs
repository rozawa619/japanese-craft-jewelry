import assert from 'node:assert/strict';
import {contact} from '../src/config/contact.ts';

/** Inspect the rendered destination without invoking any email client. */
export async function assertContact(page, locale) {
  const box = page.locator('main .contact-option');
  assert.equal(await box.isVisible(), true);
  assert.equal(await page.locator('form, a[href*="/issues/new"]').count(), 0);
  assert.equal(await page.locator('a[href^="mailto:" i]').count(), contact ? 1 : 0);
  assert.equal(await page.locator('footer a[href$="/'+locale+'/contact/"]').count(), 1);
  if (contact) {
    const link = box.locator('a');
    assert.equal(await link.getAttribute('href'), contact.href);
    assert.equal(await link.innerText(), contact.address);
  } else {
    assert.equal(await box.locator('a').count(), 0);
    assert.match(await box.innerText(), locale === 'ja' ? /準備中/ : /not available yet/);
  }
  return { emailConfigured: Boolean(contact) };
}
