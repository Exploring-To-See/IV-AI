import { expect, test, type Page } from '@playwright/test';

import { evidence, isPhone, isWide, start, watchErrors } from './_browse';

type Box = { x: number; y: number; width: number; height: number };
const meets = (a: Box, b: Box) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/** Each category chip: its label shows (nothing on top of it, inside the chip) at 4.5:1 or more on the chip. */
async function chipLabels(page: Page) {
  return page.evaluate(() => {
    const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    const lum = (c: number[]) => {
      const [r = 0, g = 0, b = 0] = c.map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const bgOf = (el: Element | null): number[] => {
      for (let a = el; a; a = a.parentElement) {
        const s = getComputedStyle(a).backgroundColor;
        if (s && !s.endsWith(', 0)') && s !== 'transparent') return rgb(s);
      }
      return [255, 255, 255];
    };
    const picker = document.querySelector('[data-testid="category-picker"]');
    let scroller = picker?.parentElement ?? null;
    while (scroller && getComputedStyle(scroller).overflowX === 'visible') scroller = scroller.parentElement;
    const viewport = scroller?.getBoundingClientRect();
    return Array.from(picker?.querySelectorAll('[role="button"]') ?? []).map((chip) => {
      const label = Array.from(chip.querySelectorAll('*')).find((n) => Array.from(n.childNodes).some((t) => t.nodeType === 3 && t.textContent?.trim())) as HTMLElement;
      const box = label.getBoundingClientRect();
      const chipBox = chip.getBoundingClientRect();
      const fg = rgb(getComputedStyle(label).color);
      const bg = bgOf(chip);
      const hi = Math.max(lum(fg), lum(bg));
      const lo = Math.min(lum(fg), lum(bg));
      // Only a chip in the row's visible part can be covered; one scrolled out of view is checked after scrolling.
      const inView = viewport ? box.left >= viewport.left && box.right <= viewport.right : true;
      const top = inView ? document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2) : null;
      return {
        text: label.textContent ?? '',
        pressed: chip.getAttribute('aria-pressed') === 'true',
        ratio: (hi + 0.05) / (lo + 0.05),
        inside: box.left >= chipBox.left && box.right <= chipBox.right && box.width > 0,
        inView,
        covered: inView && !(top && chip.contains(top)),
        bg: bg.join(','),
      };
    });
  });
}

test('SYS-overlay toasts sit over the tab bar, never on the filter chips; chip labels always show', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play/t/kol26?tab=schedule');
  const picker = page.getByTestId('category-picker');
  await expect(picker).toBeVisible();

  // Chip labels: inside their chip, readable in both themes, the chosen one clearly different.
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    const chips = await chipLabels(page);
    expect(chips.length).toBeGreaterThan(2);
    for (const c of chips) {
      expect(c.inside, `${c.text} sits inside its chip`).toBe(true);
      expect(c.ratio, `${c.text} contrast in ${scheme}`).toBeGreaterThanOrEqual(4.5);
    }
    expect(chips.filter((c) => c.pressed)).toHaveLength(1);
    expect(new Set(chips.map((c) => c.bg)).size, 'the chosen chip has its own fill').toBe(2);
  }
  await page.emulateMedia({ colorScheme: 'light' });

  // Follow: the toast comes up at the bottom of the window.
  await page.getByTestId('follow-tournament').click();
  const whole = page.getByTestId('follow-whole');
  if ((await whole.getAttribute('aria-checked')) !== 'true') await whole.click();
  await page.getByTestId('follow-save').click();
  const toast = page.getByTestId('follow-toast');
  await expect(toast).toBeVisible();
  await expect(toast).toHaveAttribute('role', 'status');
  await expect(toast).toHaveAttribute('aria-live', 'polite');
  // Measured once its rise has finished.
  await toast.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
  const vh = page.viewportSize()?.height ?? 0;
  const t = await toast.boundingBox();
  if (!t) throw new Error('no toast box');
  // It is fixed to the window, not inside the page's scroller (whose transform once pulled it mid-page).
  expect(await toast.evaluate((el) => Boolean(el.closest('[data-testid="tournament-scroll"]')))).toBe(false);
  expect(t.y + t.height).toBeGreaterThan(vh * 0.6);
  // Clear of the tab bar (phones and tablets), the Demo dock and the chips.
  const tabbar = page.getByTestId('play-tabbar');
  if (!isWide(page)) {
    const bar = await tabbar.boundingBox();
    if (!bar) throw new Error('no tab bar');
    expect(t.y + t.height).toBeLessThanOrEqual(bar.y - 8);
  } else {
    expect(t.y + t.height).toBeLessThanOrEqual(vh - 16);
  }
  const dock = await page.getByTestId('demo-dock').boundingBox();
  if (dock) expect(meets(t, dock), 'toast clear of the Demo dock').toBe(false);
  const row = await picker.boundingBox();
  if (row) expect(meets(t, row), 'toast clear of the chips').toBe(false);
  for (const c of await chipLabels(page)) expect(c.covered, `${c.text} is not covered`).toBe(false);
  await evidence(page, info, 'SYS-overlay', 'toast');

  // Scrolling the page leaves it where it is.
  await page.getByTestId('tournament-scroll').evaluate((el) => el.scrollBy(0, 240));
  await page.waitForTimeout(150);
  const moved = await toast.boundingBox();
  expect(Math.round(moved?.y ?? 0)).toBe(Math.round(t.y));

  // Taps beside a toast narrower than the window reach the page.
  if (t.x > 24) {
    const through = await page.evaluate(({ x, y }) => {
      const hit = document.elementFromPoint(x, y);
      return hit !== null && hit.closest('[data-testid="follow-toast"]') === null;
    }, { x: t.x - 8, y: t.y + t.height / 2 });
    expect(through).toBe(true);
  }

  // Phones: the chip row scrolls sideways with a fade while there is more, and its last chip comes fully into view.
  if (isPhone(page)) {
    const fade = page.getByTestId('category-picker-fade');
    await expect(fade).toBeVisible();
    await page.getByTestId('category-picker').evaluate((el) => {
      let scroller = el.parentElement;
      while (scroller && getComputedStyle(scroller).overflowX === 'visible') scroller = scroller.parentElement;
      if (scroller) scroller.scrollLeft = scroller.scrollWidth;
    });
    await expect(fade).toBeHidden();
    const chips = await chipLabels(page);
    const last = chips[chips.length - 1];
    expect(last?.inView, `${last?.text} in view after scrolling`).toBe(true);
    expect(last?.covered).toBe(false);
  }

  // It goes by itself (TOAST_MS, 6 s).
  await expect(toast).toBeHidden({ timeout: 9000 });
  expect(errors).toEqual([]);
});
