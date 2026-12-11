// validators.js: form validation; each function returns an error message or ''
FG.V = {
  usage(r) {
    if (!FG.CFG.cats[r.cat]) return 'Choose an activity.';
    if (!(r.qty > 0 && r.qty <= 1000)) return 'Quantity must be between 1 and 1000.';
    if (!r.date || r.date > FG.U.today()) return 'Pick a valid date (not in the future).';
    return '';
  },
  settings(s) {
    if (!(s.dailyLimit > 0 && s.perPerson > 0 && s.household >= 1 && s.spike > 1 && s.dominance > 0 && s.dominance <= 100))
      return 'Limits must be positive, spike factor above 1, dominance 1–100.';
    return '';
  }
};
