// storage.js: the only module that reads or writes LocalStorage
FG.S = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { console.warn('Storage unavailable'); } },
  records() { return this.get(FG.CFG.keys.rec, []); },
  saveRecords(r) { this.set(FG.CFG.keys.rec, r); },
  addRecords(a) { this.saveRecords(this.records().concat(a)); },
  removeRecord(id) { this.saveRecords(this.records().filter(r => r.id !== id)); },
  settings() { return Object.assign({}, FG.CFG.defaults, this.get(FG.CFG.keys.set, {})); },
  saveSettings(s) { this.set(FG.CFG.keys.set, s); },
  alerts() { return this.get(FG.CFG.keys.alt, []); },
  saveAlerts(a) { this.set(FG.CFG.keys.alt, a); }
};
