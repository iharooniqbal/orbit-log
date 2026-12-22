const OL = window.OL || {}; OL.modules = OL.modules || {};
OL.modules.items = {
  render(c) {
    const items = OL.storage.getItems();
    c.innerHTML = `
      <div class="page-header flex-between"><div><h1>Objects</h1><p class="subtitle">${items.length} entries</p></div>
      <button class="btn btn-primary" id="add">+ Add</button></div>
      <div class="card-grid">${items.length === 0 ? '<div class="empty-state full"><p>No items yet. Add one or load sample data.</p></div>' :
        items.map(i => `<article class="card"><div class="card-header"><h3>${OL.utils.escapeHtml(i.name)}</h3>
          <span class="badge">${OL.utils.escapeHtml(i.category || '')}</span></div>
          <div class="card-body">${i.notes ? '<p class="notes">' + OL.utils.escapeHtml(i.notes) + '</p>' : '<p class="muted">No notes</p>'}</div>
          <div class="card-actions"><button class="btn btn-danger btn-sm" data-del="${i.id}">Delete</button></div></article>`).join('')}</div>
      <div id="modal" class="modal hidden"><div class="modal-backdrop"></div><div class="modal-content">
        <h2>Add Objects</h2>
        <form id="form">
          <div class="form-row"><label>Name *</label><input class="input" id="name" required></div>
          <div class="form-row"><label>Category</label><input class="input" id="cat"></div>
          <div class="form-row"><label>Notes</label><textarea class="input" id="notes" rows="2"></textarea></div>
          <div class="form-actions"><button type="button" class="btn btn-ghost" id="cancel">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
        </form></div></div>`;
    const modal = c.querySelector('#modal');
    c.querySelector('#add').onclick = () => modal.classList.remove('hidden');
    c.querySelector('#cancel').onclick = () => modal.classList.add('hidden');
    modal.querySelector('.modal-backdrop').onclick = () => modal.classList.add('hidden');
    c.querySelector('#form').onsubmit = e => {
      e.preventDefault();
      OL.storage.addItem({ id: OL.utils.uid('i'), name: c.querySelector('#name').value.trim(), category: c.querySelector('#cat').value.trim(), notes: c.querySelector('#notes').value.trim(), status: 'active' });
      OL.utils.toast('Added', 'success'); modal.classList.add('hidden'); this.render(c);
    };
    c.querySelector('.card-grid').onclick = e => {
      const del = e.target.closest('[data-del]')?.dataset.del;
      if (del && confirm('Delete this entry?')) { OL.storage.deleteItem(del); this.render(c); }
    };
  }
};
window.OL = OL;
