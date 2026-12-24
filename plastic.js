// When will the U.S. recycle half of its plastic? Steady growth in plastic made and plastic recycled, starting from EPA's 2018 data.
(function (root) {
  // [year, plastic in U.S. trash and recycling, amount recycled], thousands of short tons (EPA). 0 means too small to count.
  const DATA = [[1960, 390, 0], [1970, 2900, 0], [1980, 6830, 20], [1990, 17130, 370], [2000, 25550, 1480], [2005, 29380, 1780], [2010, 31400, 2500], [2015, 34480, 3120], [2017, 35410, 3000], [2018, 35680, 3090]];
  const START = 2018, [, MADE, RECYCLED] = DATA[DATA.length - 1];
  const at = y => DATA.find(d => d[0] === y);
  // Yearly growth between two years, in percent
  const growth = (col, a, b) => ((at(b)[col] / at(a)[col]) ** (1 / (b - a)) - 1) * 100;
  const PACE = {
    recent: [growth(1, 2010, 2018), growth(2, 2010, 2018)],
    latest: [growth(1, 2015, 2018), growth(2, 2015, 2018)],
    nineties: [growth(1, 2010, 2018), growth(2, 1990, 2000)], // recycling grows like the 1990s, plastic like 2010 to 2018
  };
  const made = (y, g) => MADE * (1 + g / 100) ** (y - START);
  const recycled = (y, g, r) => Math.min(made(y, g), RECYCLED * (1 + r / 100) ** (y - START));
  // Year when recycling reaches `share` of plastic made. null means never.
  function when(share, g, r) {
    const now = RECYCLED / MADE;
    if (now >= share) return START;
    return r <= g ? null : START + Math.log(share / now) / Math.log((1 + r / 100) / (1 + g / 100));
  }
  // Recycling growth needed to reach `share` by year `y`, in percent a year
  const needed = (share, y, g) => ((share / (RECYCLED / MADE)) ** (1 / (y - START)) * (1 + g / 100) - 1) * 100;
  // Plastic landfilled or burned from 2019 through year `y`, thousands of tons
  function thrown(y, g, r) { let s = 0; for (let k = START + 1; k <= y; k++) s += made(k, g) - recycled(k, g, r); return s; }

  const api = { DATA, START, MADE, RECYCLED, PACE, growth, made, recycled, when, needed, thrown };
  if (typeof module !== 'undefined') module.exports = api; else root.Plastic = api;
})(this);
