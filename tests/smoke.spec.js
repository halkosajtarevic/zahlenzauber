const { test, expect } = require('@playwright/test');

const NUMBER_SPACES = [5, 6, 10, 20, 50, 100];

const MODES = [
  { name: 'Zahlenzerlegung', args: ['pyramid'], kind: ['decomp'], title: 'Zahlenzerlegung' },
  { name: 'Zahlenhaus', args: ['house'], kind: ['house'], title: 'Zahlenhaus' },
  { name: 'Plus & Minus', args: ['equation', 'ADD_SUB'], kind: ['equation'], title: 'Rechnungen · Plus & Minus' },
  { name: 'Nachbarn & Vergleichen', args: ['numberSense', null, 'mixed'], kind: ['neighbor', 'compare'], title: 'Nachbarn & Vergleichen' },
  { name: 'Mal & Geteilt', args: ['equation', 'MIXED'], kind: ['equation'], title: 'Profi · Gemischt' },
  { name: 'Haus-Profi', args: ['houseProfi'], kind: ['house'], title: 'Haus-Profi' },
  { name: 'Zahlenpyramide', args: ['pyramidProfi'], kind: ['classicPyramid'], title: 'Zahlenpyramide' },
  { name: 'Zahlenstrahl', args: ['numberLine'], kind: ['numberLine'], title: 'Zahlenstrahl' }
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('zahlenzauber.v2', JSON.stringify({
        activeId: 'test',
        profiles: [{
          id: 'test',
          name: 'Test',
          onboarded: true,
          numberSpace: 6,
          voiceEnabled: false
        }]
      }));
    } catch (error) {
      /* localStorage kann auf about:blank gesperrt sein */
    }
  });
  await page.goto('/');
  await page.waitForFunction(() => Boolean(window.__zahlenzauber && window.__zahlenzauber.state));
});

function trackPageErrors(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

async function startGame(page, args, numberSpace, forceSymbols = true, previousVisual = null) {
  return page.evaluate(({ gameArgs, space, symbols, lastVisual }) => {
    const app = window.__zahlenzauber;
    app.state.numberSpace = space;
    app.state.onboarded = true;

    const realRandom = Math.random;
    let randomCalls = 0;
    if (symbols) {
      app.state.lastVisualMode = lastVisual || 'digits';
      Math.random = function () {
        randomCalls += 1;
        return randomCalls === 1 ? 0.01 : realRandom();
      };
    }

    try {
      app.startGame.apply(app, gameArgs);
      const game = app.getGame();
      const board = document.querySelector('#board');
      const svg = board ? board.querySelector('svg') : null;
      return {
        ok: true,
        title: document.querySelector('#gameTitle').textContent.trim(),
        mode: game.mode,
        kind: game.puzzle && game.puzzle.kind,
        visual: game.effectiveVisual,
        visualMode: game.visualMode,
        correct: game.correct,
        options: game.options,
        boardSvg: svg ? svg.getAttribute('viewBox') : ''
      };
    } catch (error) {
      return {
        ok: false,
        error: error && (error.stack || error.message || String(error))
      };
    } finally {
      Math.random = realRandom;
    }
  }, { gameArgs: args, space: numberSpace, symbols: forceSymbols, lastVisual: previousVisual });
}

async function answerCorrect(page) {
  const result = await page.evaluate(() => {
    const game = window.__zahlenzauber.getGame();
    if (!game || !game.puzzle) return { ok: false, reason: 'kein Spiel' };
    const button = document.querySelector('.answer[data-answer="' + game.correct + '"]');
    if (!button) {
      return {
        ok: false,
        reason: 'richtige Antwort fehlt',
        correct: game.correct,
        options: game.options,
        kind: game.puzzle.kind
      };
    }
    button.click();
    return { ok: true };
  });

  expect(result.ok, JSON.stringify(result)).toBe(true);
  await page.waitForFunction(() => {
    const game = window.__zahlenzauber.getGame();
    return Boolean(game && (game.accepting || game.solved >= 10));
  }, null, { timeout: 4000 });
}

test('alle Modi starten in allen Zahlenräumen ohne Fehler', async ({ page }) => {
  test.setTimeout(90000);
  const pageErrors = trackPageErrors(page);

  for (const space of NUMBER_SPACES) {
    for (const mode of MODES) {
      const result = await startGame(page, mode.args, space, true);
      expect(result.ok, `${mode.name}, Zahlenraum ${space}: ${result.error}`).toBe(true);
      expect(mode.kind, `${mode.name}, Zahlenraum ${space}`).toContain(result.kind);
      expect(result.title, `${mode.name}, Zahlenraum ${space}`).toBe(mode.title);
      expect(result.options, `${mode.name}, Zahlenraum ${space}`).toContain(result.correct);
      expect(['dots', 'digits'], `${mode.name}, Zahlenraum ${space}`).toContain(result.visual);
    }
  }

  expect(pageErrors).toEqual([]);
});

test('nur Zahlen und Punkte als Darstellung', async ({ page }) => {
  const pageErrors = trackPageErrors(page);

  const dots = await startGame(page, ['pyramidProfi'], 6, true, 'digits');
  expect(dots.ok, dots.error).toBe(true);
  expect(dots.visualMode).toBe('dots');
  expect(dots.visual).toBe('dots');

  const digits = await startGame(page, ['pyramidProfi'], 6, true, 'dots');
  expect(digits.ok, digits.error).toBe(true);
  expect(digits.visualMode).toBe('digits');
  expect(digits.visual).toBe('digits');
  expect(pageErrors).toEqual([]);
});

test('Zahlenpyramide startet nach Haus-Profi auch im Symbolmodus', async ({ page }) => {
  const pageErrors = trackPageErrors(page);

  const house = await startGame(page, ['houseProfi'], 6, true);
  expect(house.ok, house.error).toBe(true);
  expect(house.kind).toBe('house');
  expect(house.boardSvg).toBe('0 0 520 380');

  const pyramid = await startGame(page, ['pyramidProfi'], 6, true);
  expect(pyramid.ok, pyramid.error).toBe(true);
  expect(pyramid.title).toBe('Zahlenpyramide');
  expect(pyramid.kind).toBe('classicPyramid');
  expect(pyramid.visual).not.toBe('digits');
  expect(pyramid.boardSvg).not.toBe('0 0 520 380');
  expect(pageErrors).toEqual([]);
});

test('eine Aufgabe in jedem Modus ist beantwortbar', async ({ page }) => {
  const pageErrors = trackPageErrors(page);

  for (const mode of MODES) {
    const result = await startGame(page, mode.args, 20, true);
    expect(result.ok, `${mode.name}: ${result.error}`).toBe(true);
    await answerCorrect(page);
  }

  expect(pageErrors).toEqual([]);
});

test('Zahlenpyramide ist mit Symbolen vollständig spielbar', async ({ page }) => {
  test.setTimeout(60000);
  const pageErrors = trackPageErrors(page);

  const start = await startGame(page, ['pyramidProfi'], 6, true);
  expect(start.ok, start.error).toBe(true);
  expect(start.visual).not.toBe('digits');

  for (let step = 0; step < 20; step += 1) {
    const solved = await page.evaluate(() => window.__zahlenzauber.getGame().solved);
    if (solved >= 10) break;
    const accepting = await page.evaluate(() => window.__zahlenzauber.getGame().accepting);
    if (!accepting) {
      await page.waitForTimeout(150);
      continue;
    }
    await answerCorrect(page);
  }

  const solved = await page.evaluate(() => window.__zahlenzauber.getGame().solved);
  expect(solved).toBe(10);
  expect(pageErrors).toEqual([]);
});
