const OL = window.OL || {};
OL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    OL.router.init();
  },
  applyTheme() {
    let t = OL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = OL.storage.getSettings(); s.theme = theme; OL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    OL.storage.saveItems([
      { id: 'i1', name: 'Sample Entry 1', category: 'demo', status: 'active', notes: 'Demo data for OrbitLog' },
      { id: 'i2', name: 'Sample Entry 2', category: 'demo', status: 'active', notes: '' }
    ]);
    OL.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    OL.utils.toast('Sample data loaded', 'success');
    OL.router.navigate('dashboard');
  }
};
window.OL = OL;
