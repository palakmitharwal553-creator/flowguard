// calculator.js: consumption and savings math (no DOM, no storage)
FG.C = {
  liters: (cat, qty) => FG.CFG.cats[cat].rate * qty,
  daily(recs) { const o = {}; recs.forEach(r => o[r.date] = (o[r.date] || 0) + r.liters); return o; },
  byCat(recs) { const o = {}; recs.forEach(r => o[r.cat] = (o[r.cat] || 0) + r.liters); return o; },
  lastDays(recs, n) { const from = FG.U.daysAgo(n - 1); return recs.filter(r => r.date >= from); },
  avg(daily) { const v = Object.values(daily); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; },
  sum: o => Object.values(o).reduce((a, b) => a + b, 0),
  score(daily, limit) {
    if (!Object.keys(daily).length) return 0;
    const r = this.avg(daily) / limit;
    return Math.max(0, Math.min(100, Math.round(100 - Math.max(0, r - 0.8) * 125)));
  },
  savings(byCat, red) { let s = 0; for (const c in byCat) s += byCat[c] * ((red[c] || 0) / 100); return s; }
};
