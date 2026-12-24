const assert = require('assert'), fs = require('fs'), path = require('path');
const P = require('../plastic.js');
const close = (a, b, t, m) => assert(Math.abs(a - b) <= t, `${m}: ${a} is not within ${t} of ${b}`);
let n = 0; const test = (name, f) => { f(); n++; console.log('ok', name); };

test('plastic.js matches data/plastics.csv', () => assert.deepEqual(P.DATA, fs.readFileSync(path.join(__dirname, '../data/plastics.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(',').map(Number))));
test('8.7% was recycled in 2018', () => close(P.RECYCLED / P.MADE * 100, 8.7, 0.05, 'rate'));
test('recent pace is 1.6% and 2.7% a year', () => { close(P.PACE.recent[0], 1.6, 0.05, 'waste'); close(P.PACE.recent[1], 2.7, 0.05, 'recycled'); });
test('growth rates rebuild the end points', () => close(P.DATA[6][1] * (1 + P.PACE.recent[0] / 100) ** 8, P.MADE, 1e-6, '2018'));
test('half recycled in the 2180s, with rounded or exact growth rates', () => { for (const p of [[1.6, 2.7], P.PACE.recent]) { const w = P.when(0.5, ...p); assert(w > 2180 && w < 2190, w); } });
test('the formula agrees with stepping forward year by year', () => {
  for (const [g, r, s] of [[1.6, 2.7, 0.5], [0, 5, 0.5], [-1, 2, 0.3], [1.6, 14.9, 0.5]]) { let y = 2018; while (P.recycled(y, g, r) / P.made(y, g) < s) y++; assert.equal(y, Math.ceil(P.when(s, g, r))); }
});
test('at the 2015 to 2018 pace the goal is never reached', () => assert.equal(P.when(0.5, ...P.PACE.latest), null));
test('one point less waste growth or one point more recycling growth both bring the date to about 2103', () => { close(P.when(0.5, 0.6, 2.7), 2102.9, 0.1, 'less waste'); close(P.when(0.5, 1.6, 3.7), 2103.7, 0.1, 'more recycling'); });
test('half by 2030 needs about 18% a year, and that growth does get there', () => { const r = P.needed(0.5, 2030, 1.6); close(r, 17.6, 0.05, 'growth'); close(P.when(0.5, 1.6, r), 2030, 1e-6, 'year'); });
test('recycling grew about 15% a year in the 1990s', () => close(P.PACE.nineties[1], 14.9, 0.05, 'growth'));
test('about 1.3 billion tons buried or burned from 2019 to 2050', () => close(P.thrown(2050, 1.6, 2.7) / 1e6, 1.34, 0.01, 'billion tons'));
test('recycling can never pass the amount of waste', () => { for (let y = 2018; y < 2200; y += 5) assert(P.recycled(y, 0, 20) <= P.made(y, 0)); });
console.log(n + ' tests passed');
