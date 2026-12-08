/*
 * A logo on a slide and on paper: the four places one went wrong.
 *
 * A university logo is a wide vector with a viewBox and no width, and the
 * first lecturer to put one on a cover found all four of these at once:
 *
 * - on paper the cover picture was a 16:6 banner with background-size:
 *   cover, so a square seal was blown up to the full measure and cut
 *   through its middle. Now the box takes the picture's own proportions
 *   (--art-ratio, read by the build) at about 36 square centimetres;
 * - under cover: above the camera centred the words, which are the second
 *   row of a slide-high grid, and lifted the picture over the ceiling;
 * - the title foot is a space-between row, so an address alone stood flush
 *   left under the centred type of that composition;
 * - an overlay card is as wide as its words, and a viewBox-only SVG has no
 *   width of its own, so the logo in a card measured 0 x 0.
 *
 * Properties, not coordinates: inside the frame, centres that agree, a box
 * whose ratio is the picture's. It builds its own deck because no lecture
 * in the repository carries a logo, and none may: the one that prompted
 * this cannot be redistributed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { tmpDir } from './tmp.mjs';
import { serve, settle, ROOT } from './harness.mjs';

export const name = 'cover logo · whole on paper, inside the frame, drawn in a card';
export const lecture = 'tutorial';   // built for other specs already; unused here
export const view = 'audience';

// 3:1, the shape of a seal beside a wordmark. No width, no height.
const LOGO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 110">'
  + '<circle cx="55" cy="55" r="50" fill="none" stroke="#00457d" stroke-width="6"/>'
  + '<rect x="120" y="40" width="200" height="30" fill="#00457d"/></svg>';
// The same drawing with a width of its own, which the card must leave alone.
const SIZED = LOGO.replace('viewBox=', 'width="90" viewBox=');

const SOURCE = `---
title: Titel der Vorlesung
presenter: Prof. Dr. Vorname Nachname
affiliation: Lehrstuhl
contact: vorname.nachname@example.org
cover: above
cover-ratio: 24
cover-image: assets/logo.svg
---

## title: {#title}

## free: A logo in a card {.standard #card}

::: overlay {.top-right .clear .narrow}
![Logo](assets/logo.svg)
:::

Words beside the card.

## free: A sized logo in a card {.standard #sized}

::: overlay {.top-right .clear .narrow}
![Logo](assets/sized.svg)
:::

Words beside the card.
`;

export async function run({ page, report }) {
  const { ok, note } = report;

  const dir = tmpDir('psi-coverlogo-');
  fs.mkdirSync(path.join(dir, 'assets'));
  fs.writeFileSync(path.join(dir, 'assets', 'logo.svg'), LOGO);
  fs.writeFileSync(path.join(dir, 'assets', 'sized.svg'), SIZED);
  fs.writeFileSync(path.join(dir, 'source.md'), SOURCE);
  const built = spawnSync(process.execPath,
    [path.join(ROOT, 'build.js'), path.join(dir, 'source.md'), '--audience-only'],
    { cwd: ROOT, encoding: 'utf8' });
  ok(built.status === 0, 'the fixture deck builds', (built.stdout || '') + (built.stderr || ''));
  if (built.status !== 0) return;
  const printed = spawnSync(process.execPath,
    [path.join(ROOT, 'build.js'), path.join(dir, 'source.md'), '--print-only'],
    { cwd: ROOT, encoding: 'utf8' });
  ok(printed.status === 0, 'and its document builds', (printed.stdout || '') + (printed.stderr || ''));
  if (printed.status !== 0) return;

  const { server, port } = await serve(dir);
  try {
    await page.addInitScript(() => { window.PSI_NO_START_MENU = true; });
    await page.goto(`http://127.0.0.1:${port}/audience.html`, { waitUntil: 'load' });
    await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* private window */ } });
    await page.reload({ waitUntil: 'load' });
    await settle(page, 1500);

    // The cover, framed as a slide.
    const cover = await page.evaluate(() => {
      const c = document.querySelector('.chunk-title');
      const r = (el) => { const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right }; };
      return {
        vh: innerHeight, chunk: r(c), art: r(c.querySelector('.cover-art')),
        title: r(c.querySelector('.title-main')), foot: r(c.querySelector('.title-foot > *')),
      };
    });
    ok(cover.art.top >= -1 && cover.art.bottom <= cover.vh + 1,
      'cover: above keeps its picture inside the frame',
      `picture ${cover.art.top.toFixed(0)}…${cover.art.bottom.toFixed(0)} px in a ${cover.vh} px frame`);
    ok(Math.abs(cover.chunk.top) < 2 && Math.abs(cover.chunk.bottom - cover.vh) < 2,
      'because the camera frames the slide, not the words in its second row',
      `slide ${cover.chunk.top.toFixed(0)}…${cover.chunk.bottom.toFixed(0)} px`);
    const mid = (b) => (b.left + b.right) / 2;
    ok(Math.abs(mid(cover.foot) - mid(cover.title)) < 2,
      'an address alone in the foot is centred under the centred title',
      `foot centre ${mid(cover.foot).toFixed(1)} px, title centre ${mid(cover.title).toFixed(1)} px`);

    // The two cards. Their geometry does not depend on where the camera is.
    const card = (id) => page.evaluate((id) => {
      const c = document.querySelector('#' + id + ' .overlay-card');
      const s = c.querySelector('svg');
      const cs = getComputedStyle(c);
      const fs = parseFloat(cs.fontSize);
      const b = s.getBoundingClientRect();
      const inner = c.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      return { w: b.width, h: b.height, em: fs, card: c.getBoundingClientRect().width, inner };
    }, id);
    const bare = await card('card');
    ok(bare.w > 0 && bare.h > 0, 'a viewBox-only logo in a card is drawn, not 0 x 0',
      `${bare.w.toFixed(0)} x ${bare.h.toFixed(0)} px`);
    ok(Math.abs(bare.card - 19 * bare.em) < 2 && Math.abs(bare.w - bare.inner) < 2,
      'and the card takes its width word (.narrow, 19em), which the logo fills',
      `card ${bare.card.toFixed(1)} px against ${(19 * bare.em).toFixed(1)} px, logo ${bare.w.toFixed(1)} of ${bare.inner.toFixed(1)} px`);
    ok(Math.abs(bare.w / bare.h - 3) < 0.05, 'at the drawing\'s own proportions',
      `${(bare.w / bare.h).toFixed(3)}`);
    const sized = await card('sized');
    ok(Math.abs(sized.w - 90) < 1, 'a logo that writes its own width keeps it',
      `${sized.w.toFixed(1)} px`);

    // Paper: the picture whole, about 36 square centimetres.
    await page.emulateMedia({ media: 'print' });
    await page.goto(`http://127.0.0.1:${port}/print.html`, { waitUntil: 'load' });
    await settle(page, 800);
    const art = await page.evaluate(() => {
      const el = document.querySelector('.chunk-title .cover-art');
      const b = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return { w: b.width, h: b.height, style: el.getAttribute('style') || '', size: cs.backgroundSize };
    });
    ok(/--art-ratio:3\.0000/.test(art.style), 'the build measured the picture as 3:1', art.style.replace(/url\([^)]*\)/, 'url(…)'));
    ok(Math.abs(art.w / art.h - 3) < 0.02, 'on paper the box has the picture\'s proportions, so nothing is cut',
      `${art.w.toFixed(0)} x ${art.h.toFixed(0)} px`);
    const cm2 = (art.w / 96 * 2.54) * (art.h / 96 * 2.54);
    ok(Math.abs(cm2 - 36) < 1.5, 'at about 36 square centimetres', `${cm2.toFixed(1)} cm²`);
    note(`card logo ${bare.w.toFixed(0)} px wide; paper logo ${(art.w / 96 * 2.54).toFixed(1)} x ${(art.h / 96 * 2.54).toFixed(1)} cm`);
    await page.emulateMedia({ media: 'screen' });
  } finally {
    server.close();
  }
}
