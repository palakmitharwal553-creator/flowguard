// analytics.js: daily/weekly/monthly aggregation and Chart.js lifecycle
FG.AN = {
  charts: {},
  agg(p) {
    const d = FG.C.daily(FG.S.records()), o = {};
    for (const k of Object.keys(d)) {
      const key = p === 'daily' ? k : p === 'weekly' ? FG.U.weekKey(k) : k.slice(0, 7);
      o[key] = (o[key] || 0) + d[k];
    }
    const keys = Object.keys(o).sort().slice(-(p === 'daily' ? 14 : p === 'weekly' ? 8 : 6));
    return { labels: keys, data: keys.map(k => Math.round(o[k])) };
  },
  draw(id, cfg) {
    if (typeof Chart === 'undefined') return;
    if (this.charts[id]) this.charts[id].destroy();
    this.charts[id] = new Chart(FG.U.$('#' + id), cfg);
  },
  render() {
    if (typeof Chart !== 'undefined') { Chart.defaults.color = '#8da2c0'; Chart.defaults.borderColor = 'rgba(255,255,255,.08)'; }
    const p = FG.U.$('#period').value, a = this.agg(p), lim = FG.S.settings().dailyLimit;
    const ds = [{ type: 'bar', label: 'Litres (' + p + ')', data: a.data, backgroundColor: '#3b82f6' }];
    if (p === 'daily') ds.push({ type: 'line', label: 'Daily limit', data: a.labels.map(() => lim), borderColor: '#ef4444', pointRadius: 0 });
    this.draw('trendChart', { data: { labels: a.labels, datasets: ds }, options: { responsive: true, maintainAspectRatio: false } });
    const by = FG.C.byCat(FG.C.lastDays(FG.S.records(), 7)), ks = Object.keys(by);
    this.draw('catChart', { type: 'doughnut', data: { labels: ks.map(k => FG.CFG.cats[k].label), datasets: [{ data: ks.map(k => Math.round(by[k])) }] }, options: { responsive: true, maintainAspectRatio: false } });
  },
  init() { FG.U.$('#period').addEventListener('change', () => this.render()); }
};
