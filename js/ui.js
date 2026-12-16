/* ui.js — the generic CRUD engine. One config from modules.js becomes a full screen:
   searchable, filterable, sortable, paginated table + detail view + validated form +
   delete confirmation (or Cancel/Reverse for permanent records). */
const UI = (function () {
  const PAGE_SIZE = 8;
  const state = {}; // key -> {search, filters, sort, dir, page}

  function st(key) {
    if (!state[key]) state[key] = { search: '', filters: {}, sort: null, dir: 1, page: 1 };
    return state[key];
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtMoney(n) { return 'PKR ' + Number(n || 0).toLocaleString('en-PK'); }

  function cellValue(rec, col) {
    const v = rec[col.f];
    if (col.kind === 'badge') return '<span class="badge ' + esc(v) + '">' + esc(v) + '</span>';
    if (col.kind === 'percent') {
      const t = Number(rec.total), o = Number(rec.obtained);
      return t ? ((o / t) * 100).toFixed(1) + '%' : '—';
    }
    if (['amount', 'fare', 'monthlyFee', 'basic', 'net', 'price'].indexOf(col.f) !== -1) return esc(fmtMoney(v));
    return esc(v == null || v === '' ? '—' : v);
  }

  function render(key, main) {
    const cfg = moduleByKey(key);
    if (!cfg) { main.innerHTML = '<h1>Module not found</h1>'; return; }
    const s = st(key);
    let rows = DB.list(key);

    // search
    if (s.search) {
      const q = s.search.toLowerCase();
      rows = rows.filter(function (r) {
        return (cfg.searchable || []).some(function (f) { return String(r[f] || '').toLowerCase().indexOf(q) !== -1; });
      });
    }
    // filters
    (cfg.filters || []).forEach(function (f) {
      const val = s.filters[f];
      if (val) rows = rows.filter(function (r) { return String(r[f]) === val; });
    });
    // sort
    if (s.sort) {
      rows.sort(function (a, b) {
        const x = a[s.sort], y = b[s.sort];
        if (!isNaN(x) && !isNaN(y) && x !== '' && y !== '') return (Number(x) - Number(y)) * s.dir;
        return String(x).localeCompare(String(y)) * s.dir;
      });
    }
    const total = rows.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (s.page > pages) s.page = pages;
    const pageRows = rows.slice((s.page - 1) * PAGE_SIZE, s.page * PAGE_SIZE);

    let html = '<div class="page-head"><h1>' + esc(cfg.title) + '</h1>';
    if (!cfg.readOnly) html += '<button type="button" class="btn btn-primary" data-new="' + key + '">Add new</button>';
    html += '<button type="button" class="btn" data-print="1">Print report</button></div>';

    // toolbar
    html += '<div class="toolbar">' +
      '<input type="search" id="searchBox" placeholder="Search ' + esc(cfg.title.toLowerCase()) + '" aria-label="Search" value="' + esc(s.search) + '">' +
      (cfg.filters || []).map(function (f) {
        const opts = Array.from(new Set(DB.list(key).map(function (r) { return String(r[f] || ''); }).filter(Boolean)));
        return '<select data-filter="' + f + '" aria-label="Filter by ' + esc(f) + '"><option value="">' + esc(f) + ': all</option>' +
          opts.map(function (o) { return '<option' + (s.filters[f] === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
      }).join('') +
      '</div>';

    // table
    if (pageRows.length === 0) {
      html += '<div class="card"><div class="empty"><p><strong>Nothing here yet.</strong></p><p>' +
        (cfg.readOnly ? 'Actions will appear automatically as you use the app.' : 'Click "Add new" to create the first record.') + '</p></div></div>';
    } else {
      html += '<div class="table-wrap"><table><thead><tr>' +
        cfg.columns.map(function (c) {
          const arrow = s.sort === c.f ? (s.dir === 1 ? ' ▲' : ' ▼') : '';
          return '<th><button type="button" data-sort="' + esc(c.f) + '">' + esc(c.label || c.f) + arrow + '</button></th>';
        }).join('') + '<th>Actions</th></tr></thead><tbody>' +
        pageRows.map(function (r) {
          return '<tr>' + cfg.columns.map(function (c) { return '<td>' + cellValue(r, c) + '</td>'; }).join('') +
            '<td><button type="button" class="btn btn-sm" data-view="' + r.id + '">View</button> ' +
            (cfg.readOnly ? '' : '<button type="button" class="btn btn-sm" data-edit="' + r.id + '">Edit</button> ') +
            (cfg.noDelete ? '<button type="button" class="btn btn-sm" data-cancel="' + r.id + '">Cancel</button>' :
              '<button type="button" class="btn btn-sm btn-danger" data-del="' + r.id + '">Delete</button>') +
            '</td></tr>';
        }).join('') + '</tbody></table></div>';
      html += '<div class="pager">' +
        '<button type="button" class="btn btn-sm" data-page="' + (s.page - 1) + '"' + (s.page === 1 ? ' disabled' : '') + '>Previous</button>' +
        '<span class="page-info">Page ' + s.page + ' of ' + pages + ' — ' + total + ' record' + (total === 1 ? '' : 's') + '</span>' +
        '<button type="button" class="btn btn-sm" data-page="' + (s.page + 1) + '"' + (s.page === pages ? ' disabled' : '') + '>Next</button></div>';
    }
    main.innerHTML = html;
    wireEvents(cfg, main, s, key);
  }

  function wireEvents(cfg, main, s, key) {
    const searchBox = main.querySelector('#searchBox');
    let timer;
    searchBox.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { s.search = searchBox.value; s.page = 1; render(key, main); main.querySelector('#searchBox').focus(); }, 200);
    });
    main.querySelectorAll('[data-filter]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        s.filters[sel.dataset.filter] = sel.value; s.page = 1; render(key, main);
      });
    });
    main.querySelectorAll('[data-sort]').forEach(function (b) {
      b.addEventListener('click', function () {
        const f = b.dataset.sort;
        if (s.sort === f) s.dir = -s.dir; else { s.sort = f; s.dir = 1; }
        render(key, main);
      });
    });
    main.querySelectorAll('[data-page]').forEach(function (b) {
      b.addEventListener('click', function () { s.page = Number(b.dataset.page); render(key, main); });
    });
    main.querySelectorAll('[data-new]').forEach(function (b) { b.addEventListener('click', function () { openForm(cfg, null); }); });
    main.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () { openDetail(cfg, b.dataset.view); });
    });
    main.querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () { openForm(cfg, DB.get(key, b.dataset.edit)); });
    });
    main.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { confirmDelete(cfg, b.dataset.del); });
    });
    main.querySelectorAll('[data-cancel]').forEach(function (b) {
      b.addEventListener('click', function () { confirmCancel(cfg, b.dataset.cancel); });
    });
    main.querySelectorAll('[data-print]').forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
  }

  function openDetail(cfg, id) {
    const rec = DB.get(cfg.key, id);
    if (!rec) { toast('Record not found.', 'error'); return; }
    const html = '<dl class="detail-list">' + cfg.columns.map(function (c) {
      return '<div><dt>' + esc(c.label || c.f) + '</dt><dd>' + cellValue(rec, c) + '</dd></div>';
    }).join('') + '</dl>';
    openModal(cfg.title + ' — record #' + rec.id, html,
      [{ label: 'Close', cls: 'btn' }, { label: 'Print', cls: 'btn-primary', onclick: function () { window.print(); } }]);
  }

  function fieldHTML(f, rec) {
    const v = rec ? rec[f.f] : (f.def !== undefined ? f.def : '');
    const id = 'fld-' + f.f;
    let control;
    if (f.type === 'select') {
      control = '<select id="' + id + '" name="' + f.f + '">' + f.opts.map(function (o) {
        return '<option' + (String(v) === o ? ' selected' : '') + '>' + esc(o) + '</option>';
      }).join('') + '</select>';
    } else if (f.type === 'textarea') {
      control = '<textarea id="' + id + '" name="' + f.f + '" rows="3">' + esc(v) + '</textarea>';
    } else {
      control = '<input id="' + id + '" name="' + f.f + '" type="' + f.type + '"' +
        (f.min !== undefined ? ' min="' + f.min + '"' : '') + (f.max !== undefined ? ' max="' + f.max + '"' : '') +
        ' value="' + esc(v) + '">';
    }
    return '<div><label for="' + id + '">' + esc(f.label) + (f.req ? ' *' : '') + '</label>' + control +
      '<p class="field-error" data-err="' + f.f + '"></p></div>';
  }

  function openForm(cfg, rec) {
    const body = '<form id="crudForm" novalidate><div class="form-grid two">' +
      cfg.fields.map(function (f) { return fieldHTML(f, rec); }).join('') + '</div></form>';
    openModal((rec ? 'Edit' : 'Add new') + ' — ' + cfg.title, body, [
      { label: 'Cancel', cls: 'btn', onclick: closeModal },
      { label: rec ? 'Save changes' : 'Create', cls: 'btn-primary', onclick: function () { saveForm(cfg, rec); } }
    ]);
    const first = document.getElementById('crudForm').querySelector('input, select, textarea');
    if (first) first.focus();
  }

  function saveForm(cfg, rec) {
    const form = document.getElementById('crudForm');
    const data = {};
    let ok = true;
    cfg.fields.forEach(function (f) {
      const el = form.elements[f.f];
      const errEl = form.querySelector('[data-err="' + f.f + '"]');
      let v = el.value.trim();
      el.removeAttribute('aria-invalid'); errEl.textContent = '';
      if (f.req && !v) { errEl.textContent = f.label + ' is required.'; el.setAttribute('aria-invalid', 'true'); ok = false; return; }
      if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        errEl.textContent = 'Enter a valid email address.'; el.setAttribute('aria-invalid', 'true'); ok = false; return;
      }
      if (f.type === 'number' && v !== '') {
        v = Number(v);
        if (isNaN(v) || (f.min !== undefined && v < f.min) || (f.max !== undefined && v > f.max)) {
          errEl.textContent = 'Enter a valid number' + (f.min !== undefined ? ' (min ' + f.min + ')' : '') + '.';
          el.setAttribute('aria-invalid', 'true'); ok = false; return;
        }
      }
      data[f.f] = v;
    });
    if (!ok) { toast('Please fix the highlighted fields.', 'error'); return; }
    try {
      if (rec) { DB.update(cfg.key, rec.id, data); toast('Record updated.', 'success'); }
      else { DB.create(cfg.key, data); toast('Record created.', 'success'); }
      closeModal();
      render(cfg.key, document.getElementById('main'));
    } catch (e) { toast(e.message, 'error'); }
  }

  function confirmDelete(cfg, id) {
    const rec = DB.get(cfg.key, id);
    openModal('Delete this record?', '<p>This will permanently remove record #' + esc(id) +
      (rec && rec.name ? ' — ' + esc(rec.name) : '') + '.</p><p>You cannot undo this.</p>', [
      { label: 'Keep it', cls: 'btn', onclick: closeModal },
      { label: 'Yes, delete', cls: 'btn-danger', onclick: function () {
        try { DB.remove(cfg.key, id); toast('Record deleted.', 'success'); }
        catch (e) { toast(e.message, 'error'); }
        closeModal(); render(cfg.key, document.getElementById('main'));
      } }
    ]);
  }

  function confirmCancel(cfg, id) {
    openModal('Cancel or reverse this record?',
      '<p>Records in ' + esc(cfg.title) + ' are never erased. Cancelling keeps the full history.</p>' +
      '<label for="cancelReason">Reason (required)</label>' +
      '<textarea id="cancelReason" rows="3" placeholder="For example: payment bounced, entered twice"></textarea>', [
      { label: 'Keep as is', cls: 'btn', onclick: closeModal },
      { label: 'Cancel record', cls: 'btn-danger', onclick: function () {
        const reason = document.getElementById('cancelReason').value;
        try { DB.cancel(cfg.key, id, reason); toast('Record cancelled with reason recorded.', 'success'); }
        catch (e) { toast(e.message, 'error'); }
        closeModal(); render(cfg.key, document.getElementById('main'));
      } }
    ]);
    document.getElementById('cancelReason').focus();
  }

  // Modal helpers
  function openModal(title, bodyHTML, actions) {
    const root = document.getElementById('modalRoot');
    root.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<h2>' + esc(title) + '</h2>' + bodyHTML +
      '<div class="modal-actions">' + actions.map(function (a, i) {
        return '<button type="button" class="' + a.cls + '" data-act="' + i + '">' + esc(a.label) + '</button>';
      }).join('') + '</div></div></div>';
    root.querySelectorAll('[data-act]').forEach(function (b) {
      b.addEventListener('click', function () { actions[Number(b.dataset.act)].onclick(); });
    });
    root.querySelector('.modal-backdrop').addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
    document.addEventListener('keydown', escClose);
  }
  function escClose(e) { if (e.key === 'Escape') closeModal(); }
  function closeModal() {
    document.getElementById('modalRoot').innerHTML = '';
    document.removeEventListener('keydown', escClose);
  }

  return { render: render, openModal: openModal, closeModal: closeModal, esc: esc, fmtMoney: fmtMoney };
})();