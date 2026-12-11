// dashboard.js: gauge, FlowScore, tip and summary cards
FG.DB = {
  render() {
    const recs = FG.S.records(), s = FG.S.settings(), d = FG.C.daily(recs);
    const last = FG.C.daily(FG.C.lastDays(recs, 7));
    const t = d[FG.U.today()] || 0, pct = Math.round(t / s.dailyLimit * 100);
    const ring = FG.U.$('#ring');
    ring.style.setProperty('--p', Math.min(pct, 100));
    ring.style.setProperty('--c', pct > 100 ? '#fb7185' : pct > 80 ? '#fbbf24' : '#22d3ee');
    FG.U.$('#ringVal').textContent = pct + '%';
    FG.U.$('#score').textContent = recs.length ? FG.C.score(last, s.dailyLimit) + '/100' : '--';
    const f = FG.D.findings[0];
    FG.U.$('#tip').textContent = !recs.length ? 'Start in Usage Analyzer: tap a quick-add button or generate sample data.'
      : f ? '💡 ' + f.tip : '✅ Great job! No waste detected this week.';
    const waste = FG.D.findings.reduce((a, x) => a + x.waste, 0);
    const cards = [['Today', FG.U.fmt(t)], ['7-day average', FG.U.fmt(FG.C.avg(last)) + '/day'],
      ['Active alerts', FG.A.active().length], ['Est. monthly saving', FG.U.fmt(waste * 30 / 7)]];
    FG.U.$('#cards').innerHTML = cards.map(c => `<div class="card"><small>${c[0]}</small><h3>${c[1]}</h3></div>`).join('');
    FG.A.render();
  }
};
