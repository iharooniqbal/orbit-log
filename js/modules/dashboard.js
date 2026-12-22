const OL = window.OL || {}; OL.modules = OL.modules || {};
OL.modules.dashboard = {
  render(c) {
    const items = OL.storage.getItems();
    const logs = OL.storage.getLogs();
    c.innerHTML = `
      <div class="page-header"><h1>Dashboard</h1><p class="subtitle">Astronomy Observation Log</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${items.length}</div><div class="stat-label">Objects</div></div>
        <div class="stat-card"><div class="stat-value">${logs.length}</div><div class="stat-label">Observations</div></div>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-header"><h2>Objects</h2><a href="#items" class="text-link">Manage</a></div>
          <div class="panel-body">${items.length === 0 ? '<div class="empty-state"><p>No entries yet.</p><button class="btn btn-primary btn-sm" id="ls">Load sample</button></div>' :
            '<ul class="mini-plant-list">' + items.slice(0,6).map(i => '<li><strong>' + OL.utils.escapeHtml(i.name) + '</strong><span class="muted">' + OL.utils.escapeHtml(i.category||'') + '</span></li>').join('') + '</ul>'}</div></section>
        <section class="panel"><div class="panel-header"><h2>Recent Observations</h2><a href="#logs" class="text-link">All</a></div>
          <div class="panel-body">${logs.length === 0 ? '<p class="muted">No logs yet.</p>' :
            '<ul class="task-list">' + logs.slice().reverse().slice(0,5).map(l => '<li class="task-item"><div class="task-info"><div class="task-title">' + OL.utils.escapeHtml(l.title) + '</div><div class="task-meta">' + OL.utils.formatDate(l.date) + '</div></div></li>').join('') + '</ul>'}</div></section>
      </div>`;
    c.querySelector('#ls')?.addEventListener('click', () => OL.app.loadSample());
  }
};
window.OL = OL;
