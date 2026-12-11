// analyzer.js: usage entry, simulated usage generation, today's breakdown
FG.AZ = {
  init() {
    const sel = FG.U.$('#cat');
    sel.innerHTML = Object.entries(FG.CFG.cats).map(([k, c]) => `<option value="${k}">${c.label} (${c.unit})</option>`).join('');
    FG.U.$('#date').value = FG.U.today();
    FG.U.$('#usageForm').addEventListener('submit', e => {
      e.preventDefault();
      const r = { cat: sel.value, qty: +FG.U.$('#qty').value, date: FG.U.$('#date').value };
      const err = FG.V.usage(r);
      FG.U.$('#usageErr').textContent = err;
      if (err) return;
      FG.S.addRecords([{ id: FG.U.uid(), date: r.date, cat: r.cat, qty: r.qty, liters: FG.C.liters(r.cat, r.qty) }]);
      e.target.reset();
      FG.U.$('#date').value = FG.U.today();
      FG.refresh();
    });
    FG.U.$('#quick').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const cat = b.dataset.cat, qty = +b.dataset.qty, l = FG.C.liters(cat, qty);
      FG.S.addRecords([{ id: FG.U.uid(), date: FG.U.today(), cat, qty, liters: l }]);
      FG.A.toast({ sev: 'info', msg: `Added ${FG.CFG.cats[cat].label}: ${FG.U.fmt(l)}` });
      FG.refresh();
    });
    FG.U.$('#simBtn').addEventListener('click', () => {
      const out = [];
      for (let d = 13; d >= 0; d--) {
        const spike = Math.random() < 0.2 ? 1.8 : 1;
        for (const [k, c] of Object.entries(FG.CFG.cats)) {
          const q = Math.max(1, Math.round(c.sim * (0.6 + Math.random() * 0.8) * spike));
          out.push({ id: FG.U.uid(), date: FG.U.daysAgo(d), cat: k, qty: q, liters: FG.C.liters(k, q) });
        }
      }
      FG.S.addRecords(out);
      FG.refresh();
    });
  },
  render() {
    const by = FG.C.byCat(FG.S.records().filter(r => r.date === FG.U.today())), tot = FG.C.sum(by);
    FG.U.$('#breakdown').innerHTML = tot
      ? Object.entries(by).map(([k, v]) => `<div class="bar"><span>${FG.CFG.cats[k].label}</span><i style="width:${v / tot * 100}%"></i><b>${FG.U.fmt(v)}</b></div>`).join('')
      : '<p class="muted">No usage logged today yet.</p>';
  }
};
