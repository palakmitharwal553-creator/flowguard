// detector.js: rule-based waste detection with estimated waste per finding
FG.D = {
  findings: [],
  run() {
    const s = FG.S.settings(), recs = FG.S.records(), daily = FG.C.daily(recs);
    const days = Object.keys(daily).sort().slice(-7), f = [];
    days.forEach((d, i) => {
      const tot = daily[d], prev = days.slice(0, i).map(x => daily[x]), start = f.length;
      const avg = prev.length ? prev.reduce((a, b) => a + b, 0) / prev.length : 0;
      const add = (t, sev, msg, tip) => f.push({ id: t + '|' + d, date: d, sev, msg, tip, waste: 0 });
      const spiked = avg && tot > avg * s.spike;
      if (tot > s.dailyLimit) add('limit', 'warning', `Daily use ${FG.U.fmt(tot)} exceeds your ${FG.U.fmt(s.dailyLimit)} limit.`, 'Trim the largest category shown in the Analyzer.');
      if (tot / s.household > s.perPerson) add('person', 'warning', `${FG.U.fmt(tot / s.household)} per person exceeds ${s.perPerson} L.`, 'Shorter showers and closing taps while brushing help most.');
      if (spiked) add('spike', 'critical', `Usage was ${(tot / avg).toFixed(1)}× the earlier average. Possible leak or one-off event.`, 'Check taps, toilets and hoses for leaks or running water.');
      const by = FG.C.byCat(recs.filter(r => r.date === d)), top = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
      if (i === days.length - 1 && top && top[1] / tot * 100 > s.dominance) add('dom', 'info', `${FG.CFG.cats[top[0]].label} made up ${Math.round(top[1] / tot * 100)}% of the day.`, `Cut ${FG.CFG.cats[top[0]].label.toLowerCase()} use first. It is your biggest saver.`);
      // count waste once per day: the largest excess among the rules
      if (f.length > start) f[start].waste = Math.max(0, tot - s.dailyLimit, tot - s.perPerson * s.household, spiked ? tot - avg : 0);
    });
    const rank = { critical: 0, warning: 1, info: 2 };
    this.findings = f.sort((a, b) => rank[a.sev] - rank[b.sev] || b.date.localeCompare(a.date));
    const waste = f.reduce((a, x) => a + x.waste, 0);
    FG.U.$('#findings').innerHTML = f.length
      ? `<div class="panel"><b>≈ ${FG.U.fmt(waste)} wasted in 7 days</b> <span class="muted">(about ${FG.U.fmt(waste * 30 / 7)} per month)</span></div>` +
        f.map(x => `<div class="alert ${x.sev}"><span><b>${x.date}</b> ${FG.U.esc(x.msg)}${x.waste ? ` <i>(≈ ${FG.U.fmt(x.waste)} extra)</i>` : ''}<br><small>💡 ${x.tip}</small></span></div>`).join('')
      : '<p class="muted">No unusual consumption found. Add or simulate usage data to analyze.</p>';
    FG.A.sync(this.findings);
  }
};
