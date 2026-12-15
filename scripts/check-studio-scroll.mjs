import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = process.env.STUDIO_TEST_URL || 'http://127.0.0.1:3107';
const browser = await chromium.launch({ executablePath: process.env.STUDIO_TEST_CHROMIUM || undefined });
try {
  const visit = async (options) => {
    const page = await browser.newPage(options);
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200);
    return page;
  };
  const desktop = await visit({ viewport: { width: 1440, height: 900 } });
  const track = desktop.locator('[data-studio-demo] [data-enhanced=true]');
  await track.waitFor();
  assert.equal(await track.getByText(/scroll to play|scroll back to rewind/i).count(), 0);
  const seekRaw = async (progress, step) => {
    await track.evaluate((node, p) => {
      const sticky = node.firstElementChild;
      const inset = parseFloat(getComputedStyle(sticky).top);
      window.scrollTo({ top: node.getBoundingClientRect().top + scrollY - inset + (node.offsetHeight - sticky.offsetHeight) * p, behavior: 'instant' });
    }, progress);
    await desktop.waitForFunction((want) => document.querySelector('[data-studio-demo] [data-step]')?.getAttribute('data-step') === String(want), step);
    assert.equal(await track.locator('article:visible').count(), 1);
  };
  const seek = (p, step) => seekRaw(p * 2/3, step);
  const themeToggle = desktop.getByRole('button', { name: 'Toggle color theme' });
  await themeToggle.click();
  await desktop.waitForFunction(() => !document.documentElement.classList.contains('dark'));
  const light = await track.evaluate(node => getComputedStyle(node).getPropertyValue('--film-paper').trim());
  assert.equal(light, '#fbf8ff');
  await themeToggle.click();
  await desktop.waitForFunction(() => document.documentElement.classList.contains('dark'));
  assert.equal(await track.evaluate(node => getComputedStyle(node).getPropertyValue('--film-paper').trim()), '#17121f');
  await seek(.06, 0);
  const initialTilt = await track.locator('[data-part=file]').evaluate(node => getComputedStyle(node.closest('aside')).transform);
  await seek(.37, 1);
  const stickyTop = await track.evaluate(node => node.firstElementChild.getBoundingClientRect().top);
  assert.ok(Math.abs(stickyTop - 90) < 2, 'Studio window should stay pinned');
  await seek(.54, 2);
  await desktop.waitForFunction(start => getComputedStyle(document.querySelector('[data-part=file]').closest('aside')).transform !== start, initialTilt);
  const diff = track.locator('[data-part=diff]');
  const clip = await diff.evaluate(node => getComputedStyle(node).clipPath);
  await seek(.62, 2);
  await desktop.waitForFunction(old => getComputedStyle(document.querySelector('[data-part=diff]')).clipPath !== old, clip);
  const later = await diff.evaluate(node => getComputedStyle(node).clipPath);
  await seek(.54, 2);
  await desktop.waitForFunction(latest => getComputedStyle(document.querySelector('[data-part=diff]')).clipPath !== latest, later);
  await seek(.89, 3);
  const terminal = track.locator('[data-part=terminal]');
  const entering = await terminal.evaluate(node => getComputedStyle(node).transform);
  await seek(.995, 3);
  await desktop.waitForFunction(() => Number(getComputedStyle(document.querySelector('[data-part=finish]')).opacity) > .95);
  await desktop.waitForFunction(old => getComputedStyle(document.querySelector('[data-part=terminal]')).transform !== old, entering);
  assert.match(await track.locator('article:visible').innerText(), /3 tests passed/);
  await seekRaw(.79, 4);
  await desktop.waitForFunction(() => Number(getComputedStyle(document.querySelector('[data-part=preview]')).opacity) > .95);
  await seekRaw(.995, 5);
  await desktop.waitForFunction(() => Number(getComputedStyle(document.querySelector('[data-part=review]')).opacity) > .95);
  assert.match(await track.locator('article:visible').innerText(), /before committing/);
  await seekRaw(.78, 4);
  await desktop.waitForFunction(() => Number(getComputedStyle(document.querySelector('[data-part=review]')).opacity) < .05);
  await seek(.38, 1);
  await desktop.waitForFunction(() => Number(getComputedStyle(document.querySelector('[data-part=finish]')).opacity) < .05);
  await desktop.getByRole('button', { name: 'Diff', exact: true }).press('Enter');
  await desktop.waitForFunction(() => document.querySelector('[data-studio-demo] [data-step]')?.getAttribute('data-step') === '2');
  await desktop.getByRole('link', { name: 'Skip to the real recording' }).click();
  await desktop.waitForURL('**/#walkthrough');
  await desktop.close();

  for (const options of [
    { viewport: { width: 375, height: 780 }, hasTouch:true, isMobile:true },
    { viewport: { width: 1440, height: 900 }, reducedMotion:'reduce' },
  ]) {
    const page = await visit(options);
    const demo = page.locator('[data-studio-demo] [data-enhanced=true]');
    await demo.waitFor();
    assert.equal(await demo.evaluate(node => getComputedStyle(node.firstElementChild).position), 'static');
    await page.getByRole('button', { name:'Verify', exact:true }).click();
    assert.match(await demo.locator('article:visible').innerText(), /3 tests passed/);
    const fits = await demo.evaluate(node => node.scrollWidth <= node.clientWidth + 1);
    assert.ok(fits, 'The walkthrough must not overflow its width');
    await page.close();
  }

  const plain = await visit({ javaScriptEnabled:false });
  assert.equal(await plain.locator('[data-studio-demo] article:visible').count(), 6, 'All chapters must be readable without JavaScript');
  console.log('Studio walkthrough: forward/reverse scroll, pin, keyboard, skip, mobile, reduced motion and no-JS passed.');
} finally {
  await browser.close();
}
