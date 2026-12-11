// app.js: initialization, navigation, global refresh
FG.refresh = () => {
  FG.D.run();
  FG.DB.render();
  FG.A.status();
  FG.AZ.render();
  FG.AN.render();
  FG.R.render();
  FG.SIM.render();
};
document.addEventListener('DOMContentLoaded', () => {
  const btns = FG.U.$$('.sidebar button'), secs = FG.U.$$('main section');
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.toggle('active', x === b));
    secs.forEach(s => s.hidden = s.id !== b.dataset.sec);
    FG.refresh();
  }));
  FG.AZ.init(); FG.A.init(); FG.SIM.init(); FG.AN.init(); FG.R.init(); FG.ST.init();
  secs.forEach((s, i) => s.hidden = i > 0);
  FG.refresh();
});
