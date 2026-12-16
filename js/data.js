/* data.js — the single storage API. Every screen talks only to DB.list/get/create/update/remove,
   so localStorage can later be swapped for a real API without touching the screens. */
const DB = (function () {
  const KEY = 'cloudischool_db_v1';
  // Records in these modules are never erased: use Cancel/Reverse with a reason.
  const NO_DELETE = ['challans', 'payments', 'expenses', 'payroll', 'auditlog', 'subscriptions', 'subpayments'];

  let cache = null;

  function load() {
    if (cache) return cache;
    try {
      const raw = localStorage.getItem(KEY);
      cache = raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('Could not read saved data:', e);
      cache = null;
    }
    if (!cache) cache = seedDatabase();
    return cache;
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(cache));
    } catch (e) {
      toast('Could not save: browser storage is full or blocked.', 'error');
    }
  }

  function nextId(rows) {
    return rows.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0) + 1;
  }

  function audit(action, module, id, detail) {
    const log = cache.auditlog;
    log.push({
      id: nextId(log),
      action: action,
      module: module,
      recordId: id,
      detail: detail || '',
      user: (window.currentRole || 'admin'),
      date: new Date().toISOString().slice(0, 10),
      time: new Date().toTimeString().slice(0, 5)
    });
  }

  function table(m) {
    const db = load();
    if (!db[m]) db[m] = [];
    return db[m];
  }

  return {
    NO_DELETE,
    seedIfEmpty: function () { if (!localStorage.getItem(KEY)) { cache = seedDatabase(); persist(); } },
    list: function (m) { return table(m).slice(); },
    get: function (m, id) {
      const r = table(m).find(function (x) { return String(x.id) === String(id); });
      return r ? Object.assign({}, r) : null;
    },
    create: function (m, data) {
      const rows = table(m);
      const rec = Object.assign({ id: nextId(rows) }, data);
      rows.push(rec);
      audit('create', m, rec.id, rec.name || rec.title || rec.student || '');
      persist();
      return Object.assign({}, rec);
    },
    update: function (m, id, data) {
      const rows = table(m);
      const i = rows.findIndex(function (x) { return String(x.id) === String(id); });
      if (i === -1) throw new Error('Record not found.');
      rows[i] = Object.assign({}, rows[i], data);
      audit('update', m, id, rows[i].name || rows[i].title || rows[i].student || '');
      persist();
      return Object.assign({}, rows[i]);
    },
    remove: function (m, id) {
      if (NO_DELETE.indexOf(m) !== -1) {
        throw new Error('Records in this module are permanent. Use Cancel or Reverse with a reason.');
      }
      const rows = table(m);
      const i = rows.findIndex(function (x) { return String(x.id) === String(id); });
      if (i === -1) throw new Error('Record not found.');
      const gone = rows.splice(i, 1)[0];
      audit('delete', m, id, gone.name || gone.title || gone.student || '');
      persist();
    },
    // Cancel/Reverse: keeps the record, marks it cancelled with a reason.
    cancel: function (m, id, reason) {
      if (!reason || !reason.trim()) throw new Error('A reason is required to cancel or reverse a record.');
      return this.update(m, id, { status: 'Cancelled', cancelReason: reason.trim(), cancelledBy: window.currentRole || 'admin' });
    },
    logAudit: function (action, module, id, detail) { audit(action, module, id, detail); persist(); },
    exportJSON: function () { return JSON.stringify(load(), null, 2); },
    importJSON: function (text) {
      const data = JSON.parse(text); // throws on invalid JSON — caller shows the error
      if (!data || typeof data !== 'object') throw new Error('Not a valid data file.');
      cache = data;
      persist();
    },
    reset: function () { localStorage.removeItem(KEY); cache = seedDatabase(); persist(); }
  };
})();