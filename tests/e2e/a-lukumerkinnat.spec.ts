import { expect, test, type Page } from '@playwright/test';

const url = '/book/osa-1.html';
const key = 'musiikin-kartta:luvut';
const pulse = 'pulssi-ja-komppi';
const chords = 'sointukierrot';
const mark = (page: Page, id: string) => page.locator('#' + id).getByRole('button', { name: /luku (tehdyksi|tehty)/i });
const pressed = (page: Page, id: string, value: boolean) => expect(mark(page, id)).toHaveAttribute('aria-pressed', String(value));

test('UUSI-05: kaksi A:n lukusivua säilyttää erilliset merkinnät ja näyttää poiston', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([page.goto(url), other.goto(url)]);
  await Promise.all([mark(page, pulse).dispatchEvent('click'), mark(other, chords).dispatchEvent('click')]);
  await pressed(page, chords, true);
  await pressed(other, pulse, true);
  await mark(page, pulse).click();
  await pressed(other, pulse, false);
  await pressed(other, chords, true);
  await other.reload();
  await pressed(other, chords, true);
  expect(await other.evaluate(key => localStorage.getItem(key), key + ':v1:' + pulse)).toBe('0');
});

test('UUSI-05: H:n lista luetaan, mutta sen vanha kopio ei palauta A:n poistamaa lukua', async ({ page }) => {
  await page.goto(url);
  await page.evaluate(({ key, pulse }) => localStorage.setItem(key, JSON.stringify([pulse])), { key, pulse });
  await page.reload();
  await pressed(page, pulse, true);
  await mark(page, pulse).click();

  // H kirjoittaa vain listan. Sama lista toimii myös B:n yhteensopivuuskopiona.
  await page.evaluate(({ key, pulse }) => localStorage.setItem(key, JSON.stringify([pulse])), { key, pulse });
  await page.reload();
  await pressed(page, pulse, false);
  expect(await page.evaluate(key => localStorage.getItem(key), key + ':v1:' + pulse)).toBe('0');
});

for (const fault of ['estetty', 'täysi', 'rikkinäinen'] as const) {
  test('UUSI-05: lukusivun merkintä toimii tallennusviassa (' + fault + ')', async ({ page }) => {
    const corrupt = '{rikkinäinen';
    if (fault === 'rikkinäinen') {
      await page.goto(url);
      await page.evaluate(({ key, corrupt }) => localStorage.setItem(key, corrupt), { key, corrupt });
    } else {
      await page.addInitScript(fault => {
        if (fault === 'estetty') {
          Object.defineProperty(window, 'localStorage', {
            get() { throw new DOMException('Estetty', 'SecurityError'); },
          });
        } else {
          Storage.prototype.setItem = () => { throw new DOMException('Levy täynnä', 'QuotaExceededError'); };
        }
      }, fault);
    }
    await page.goto(url);
    await pressed(page, pulse, false);
    if (fault === 'rikkinäinen') expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(corrupt);
    await mark(page, pulse).click();
    await pressed(page, pulse, true);
    await mark(page, pulse).click();
    await pressed(page, pulse, false);
    await page.reload();
    await pressed(page, pulse, false);
  });
}
