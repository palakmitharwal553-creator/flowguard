// simulator.js: what-if savings estimate; never modifies stored records
FG.SIM = {
  red: {},
  init() {
    const box = FG.U.$('#sliders');
    box.innerHTML = Object.entries(FG.CFG.cats).map(([k, c]) =>
      `<label>${c.label}: <output id="o_${k}">0</output>% less<input type="range" min="0" max="100" step="5" value="0" data-cat="${k}"></label>`).join('');
    box.addEventListener('input', e => {
      const k = e.target.dataset.cat;
      if (!k) return;
      this.red[k] = +e.target.value;
      FG.U.$('#o_' + k).textContent = e.target.value;
      this.render();
    });
  },
  render() {
    const by = FG.C.byCat(FG.C.lastDays(FG.S.records(), 7)), base = FG.C.sum(by), sv = FG.C.savings(by, this.red);
    const card = (l, v) => `<div class="card"><small>${l}</small><h3>${v}</h3></div>`;
    FG.U.$('#simOut').innerHTML = base
      ? `<div class="cards">${card('Last 7 days', FG.U.fmt(base))}${card('Weekly saving', FG.U.fmt(sv))}${card('Est. monthly saving', FG.U.fmt(sv * 30 / 7))}${card('Reduction', (sv / base * 100).toFixed(1) + '%')}</div>`
      : '<p class="muted">Add usage data to run simulations.</p>';
  }
};
