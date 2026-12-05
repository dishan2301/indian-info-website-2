import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../public/easytime/contact-form.js', import.meta.url), 'utf8');

test('dashboard exists before scripts and product aliases share one landing renderer', () => {
  const html = readFileSync(new URL('../public/easytime/index.html', import.meta.url), 'utf8');
  const sharedPage = readFileSync(new URL('../app/_components/easytime-page.tsx', import.meta.url), 'utf8');
  assert.match(html, /class="saas-playback"/);
  assert.match(html, /<img class="active" src="\/easytime\/assets\/software-demo\/admin\.webp"/);
  assert.match(html, /<h1>EasyTime<br><em>Online\.<\/em><\/h1>/);
  assert.match(sharedPage, /<EasytimeContactScript\s*\/>/);
  assert.match(sharedPage, /<EasytimePhoneTourScript\s*\/>/);
  for (const file of ['../app/software/[slug]/page.tsx', '../app/solutions/[slug]/page.tsx']) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    assert.match(source, /import \{ EasytimePage \}/);
    assert.match(source, /<EasytimePage slug="index"/);
  }
  assert.doesNotMatch(readFileSync(new URL('../app/solutions/[slug]/page.tsx', import.meta.url), 'utf8'), /function easyTimeBody/);
});

test('revisiting a page starts a new dashboard without duplicating markup or timers', () => {
  const timers = new Map();
  const listeners = new Map();
  let nextTimer = 0;
  const makePage = () => ({ dataset: {} });
  const makeShell = () => {
    const slides = Array.from({ length: 4 }, (_, index) => ({
      complete: true,
      naturalWidth: 960,
      classList: {
        active: index === 0,
        contains() { return this.active; },
        toggle(_name, value) { this.active = value; },
      },
    }));
    const caption = {};
    const progress = { style: {}, offsetWidth: 1 };
    return {
      isConnected: true, slides,
      querySelector: selector => selector === '.saas-playback' ? {} : selector === '.saas-caption span' ? caption : progress,
      querySelectorAll: selector => selector === '.saas-playback img' ? slides : [],
      addEventListener() {},
      insertAdjacentHTML() { assert.fail('server-rendered dashboard must be reused'); },
    };
  };
  let page = makePage(), shell = makeShell();
  const context = {
    document: {
      querySelector: selector => selector === '.easytime-page' ? page : selector === '.software-tour .tour-shell' ? shell : null,
      querySelectorAll: () => [], addEventListener() {},
    },
    window: {
      addEventListener(name, callback) { listeners.set(callback, name); },
      removeEventListener(name, callback) { listeners.delete(callback); },
      dispatchEvent() {},
    },
    CustomEvent: class {},
    setInterval(callback) { timers.set(++nextTimer, callback); return nextTimer; },
    clearInterval(id) { timers.delete(id); },
  };
  runInNewContext(source, context);
  assert.equal(timers.size, 1);
  assert.equal(shell.slides[0].classList.active, true);
  context.window.initializeEasytimeContact();
  assert.equal(timers.size, 1, 'same page is only initialized once');
  const oldShell = shell;
  oldShell.isConnected = false;
  page = makePage(); shell = makeShell();
  context.window.initializeEasytimeContact();
  assert.equal(shell.slides[0].classList.active, true);
  timers.get(1)();
  assert.equal(timers.size, 1, 'detached dashboard stops its timer');
  assert.equal(listeners.size, 1, 'detached dashboard removes its slide listener');
  timers.get(2)();
  assert.equal(shell.slides[1].classList.active, true);
});
