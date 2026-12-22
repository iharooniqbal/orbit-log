document.addEventListener('DOMContentLoaded', () => {
  OL.router.register('dashboard', el => OL.modules.dashboard.render(el));
  OL.router.register('items', el => OL.modules.items.render(el));
  OL.router.register('logs', el => OL.modules.logs.render(el));
  OL.router.register('settings', el => OL.modules.settings.render(el));
  OL.app.init();
});
