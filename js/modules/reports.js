// reports.js: history table, date filtering, summary, clearing history
FG.R = {
  init() {
    ['#from', '#to'].forEach(s => FG.U.$(s).addEventListener('change', () => this.render()));
    FG.U.$('#clearBtn').addEventListener('click', () => {
      if (confirm('Delete all usage history and alerts?')) { FG.S.saveRecords([]); FG.S.saveAlerts([]); FG.refresh(); }
    });
    FG.U.$('#histBody').addEventListener('click', e => {
      const id = e.target.dataset.id;
      if (id) { FG.S.removeRecord(id); FG.refresh(); }
    });
  },
  render() {
    const f = FG.U.$('#from').value, t = FG.U.$('#to').value;
    const recs = FG.S.records().filter(r => (!f || r.date >= f) && (!t || r.date <= t)).sort((a, b) => b.date.localeCompare(a.date));
    const tot = recs.reduce((s, r) => s + r.liters, 0), n = Object.keys(FG.C.daily(recs)).length;
    FG.U.$('#summary').textContent = `${recs.length} records · ${n} days · total ${FG.U.fmt(tot)} · average ${FG.U.fmt(n ? tot / n : 0)}/day`;
    FG.U.$('#histBody').innerHTML = recs.slice(0, 200).map(r =>
      `<tr><td>${r.date}</td><td>${FG.CFG.cats[r.cat].label}</td><td>${r.qty} ${FG.CFG.cats[r.cat].unit}</td><td>${FG.U.fmt(r.liters)}</td><td><button data-id="${r.id}" title="Delete">✕</button></td></tr>`).join('');
  }
};
