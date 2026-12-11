// utils.js: date, formatting and DOM helpers
FG.U = {
  $: s => document.querySelector(s),
  $$: s => [...document.querySelectorAll(s)],
  today: () => new Date().toISOString().slice(0, 10),
  daysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); },
  fmt: n => Math.round(n).toLocaleString() + ' L',
  uid: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  weekKey(date) { const d = new Date(date); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); },
  esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
};
