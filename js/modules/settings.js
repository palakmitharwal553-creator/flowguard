// settings.js: threshold and preference form
FG.ST = {
  fields: ['dailyLimit', 'perPerson', 'household', 'spike', 'dominance'],
  load() { const s = FG.S.settings(); this.fields.forEach(f => FG.U.$('#s_' + f).value = s[f]); },
  init() {
    this.load();
    FG.U.$('#settingsForm').addEventListener('submit', e => {
      e.preventDefault();
      const s = {};
      this.fields.forEach(f => s[f] = +FG.U.$('#s_' + f).value);
      const err = FG.V.settings(s);
      FG.U.$('#settingsMsg').textContent = err || 'Saved.';
      if (!err) { FG.S.saveSettings(s); FG.refresh(); }
    });
    FG.U.$('#resetSettings').addEventListener('click', () => {
      FG.S.saveSettings(FG.CFG.defaults);
      this.load();
      FG.U.$('#settingsMsg').textContent = 'Defaults restored.';
      FG.refresh();
    });
  }
};
