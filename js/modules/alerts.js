// alerts.js: turns detector findings into stored alerts and toasts
FG.A = {
  sync(findings) {
    // rebuild alerts from current findings so messages never go stale; keep dismissed state
    const prev = new Map(FG.S.alerts().map(a => [a.id, a]));
    FG.S.saveAlerts(findings.map(x => ({ ...x, dismissed: prev.has(x.id) ? prev.get(x.id).dismissed : false })));
    findings.filter(x => !prev.has(x.id) && x.sev !== 'info').slice(0, 3).forEach(x => this.toast(x));
  },
  status() {
    const s = FG.S.settings(), recs = FG.S.records();
    const t = FG.C.daily(recs)[FG.U.today()] || 0, pct = t / s.dailyLimit * 100, el = FG.U.$('#statusBar');
    let cls = 'ok', msg = recs.length ? `✅ On track: ${FG.U.fmt(t)} used today (${Math.round(pct)}% of your limit).` : `👋 Welcome! Add today's usage in Usage Analyzer to start monitoring.`;
    if (pct > 100) { cls = 'crit'; msg = `🚨 Limit exceeded! ${FG.U.fmt(t)} used today, ${FG.U.fmt(t - s.dailyLimit)} over your ${FG.U.fmt(s.dailyLimit)} limit.`; }
    else if (pct >= 80) { cls = 'warn'; msg = `⚠️ Warning: ${Math.round(pct)}% of your daily limit used. Only ${FG.U.fmt(s.dailyLimit - t)} left today.`; }
    el.className = 'statusbar ' + cls;
    el.textContent = msg;
  },
  toast(x) {
    const t = document.createElement('div');
    t.className = 'toast ' + x.sev;
    t.textContent = x.msg;
    FG.U.$('#toasts').appendChild(t);
    setTimeout(() => t.remove(), x.sev === 'critical' ? 8000 : 5000);
  },
  active: () => FG.S.alerts().filter(a => !a.dismissed),
  render() {
    const a = this.active().sort((x, y) => y.date.localeCompare(x.date)).slice(0, 5);
    FG.U.$('#alertList').innerHTML = a.length
      ? a.map(x => `<div class="alert ${x.sev}"><span><b>${x.date}</b> ${FG.U.esc(x.msg)}</span><button data-id="${x.id}">Dismiss</button></div>`).join('')
      : '<p class="muted">No active alerts.</p>';
  },
  init() {
    FG.U.$('#alertList').addEventListener('click', e => {
      const id = e.target.dataset.id;
      if (!id) return;
      FG.S.saveAlerts(FG.S.alerts().map(a => a.id === id ? { ...a, dismissed: true } : a));
      FG.refresh();
    });
  }
};
