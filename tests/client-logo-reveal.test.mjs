import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('client logos use a reversible scroll reveal with four desktop rows', () => {
  const component = readFileSync(new URL('../components/homepage/home-curated-sections.tsx', import.meta.url), 'utf8');
  const content = readFileSync(new URL('../app/content.ts', import.meta.url), 'utf8');
  const styles = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');

  const logos = content.match(/export const customerOrganizations = \[([\s\S]*?)\] as const/)[1];
  assert.equal([...logos.matchAll(/logo:/g)].length, 28);
  assert.match(styles, /\.home-client-grid \{[^}]*grid-template-columns: repeat\(7,/);
  assert.match(component, /else if \(repeat\) delete node\.dataset\.visible/);
  assert.match(component, /scrollY < lastScrollY \? 'up' : 'down'/);
  assert.match(component, /<Reveal className="home-client-grid" repeat>/);
  assert.match(styles, /home-client-grid\.home-reveal \{ opacity: 1; overflow: clip/);
  assert.match(styles, /translateY\(-72px\).*transform 1\.1s/);
  assert.match(styles, /data-direction='up'.*translateY\(72px\)/);
  assert.match(styles, /nth-child\(n\+8\):nth-child\(-n\+14\).*transition-delay: \.15s/);
  assert.match(styles, /nth-child\(n\+15\).*transition-delay: \.3s/);
  assert.match(styles, /data-direction='up'.*nth-child\(-n\+7\).*transition-delay: \.3s/);
  assert.match(styles, /data-direction='up'.*nth-child\(n\+15\).*transition-delay: 0s/);
});
