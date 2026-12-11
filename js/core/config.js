// config.js: constants, default thresholds, categories, storage keys
window.FG = {};
FG.CFG = {
  keys: { rec: 'fg_records', set: 'fg_settings', alt: 'fg_alerts' },
  defaults: { dailyLimit: 600, perPerson: 150, household: 4, spike: 1.5, dominance: 50 },
  // rate = litres per unit, sim = typical daily quantity used by the simulated-data generator
  cats: {
    shower:  { label: 'Shower',  unit: 'min',   rate: 9,  sim: 16 },
    tap:     { label: 'Tap',     unit: 'min',   rate: 6,  sim: 20 },
    toilet:  { label: 'Toilet',  unit: 'flush', rate: 6,  sim: 16 },
    laundry: { label: 'Laundry', unit: 'load',  rate: 50, sim: 1 },
    dishes:  { label: 'Dishes',  unit: 'load',  rate: 15, sim: 1 },
    garden:  { label: 'Garden',  unit: 'min',   rate: 15, sim: 8 }
  }
};
