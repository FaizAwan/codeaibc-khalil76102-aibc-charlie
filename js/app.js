/* app.js — router, shell (header, sidebar, footer), public pages, SaaS pages,
   dashboard with totals computed from the data, and the "make it DYNAMIC" page. */
(function () {
  const main = document.getElementById('main');
  window.currentRole = sessionStorage.getItem('sms_role') || null;

  function esc(s) { return UI.esc(s); }
  function money(n) { return UI.fmtMoney(n); }

  function toast(msg, kind) {
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.textContent = msg;
    document.getElementById('toasts').appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }
  window.toast = toast;

  // ---------- shell ----------
  function renderNav(route) {
    const pub = document.getElementById('publicNav');
    const links = [['#/', 'Home'], ['#/about', 'About'], ['#/features', 'Features'], ['#/services', 'Services'], ['#/pricing', 'Pricing'], ['#/contact', 'Contact']];
    pub.innerHTML = links.map(function (l) {
      return '<a href="' + l[0] + '"' + (route === l[0] ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
    }).join('');
    const login = document.getElementById('loginLink');
    login.textContent = window.currentRole ? 'Dashboard' : 'Login';
    login.setAttribute('href', window.currentRole ? '#/app' : '#/login');
    document.getElementById('siteFooter').innerHTML =
      '<div class="footer-inner"><span>CloudiSchool demo — data lives only in this browser.</span>' +
      '<span><a href="#/dynamic">Make it dynamic</a> · <a href="#/about">About</a> · <a href="#/contact">Contact</a></span></div>';
  }

  function renderSidebar(activeKey) {
    const groups = [];
    MODULES.forEach(function (m) {
      let g = groups.find(function (x) { return x.name === m.group; });
      if (!g) { g = { name: m.group, items: [] }; groups.push(g); }
      g.items.push(m);
    });
    document.getElementById('sidebar').innerHTML =
      '<a href="#/app"' + (activeKey === 'dashboard' ? ' aria-current="page"' : '') + '>Dashboard</a>' +
      '<a href="#/superadmin"' + (activeKey === 'superadmin' ? ' aria-current="page"' : '') + '>Super admin panel</a>' +
      '<a href="#/data"' + (activeKey === 'data' ? ' aria-current="page"' : '') + '>Export / Import data</a>' +
      groups.map(function (g) {
        return '<p class="group-label">' + esc(g.name) + '</p>' +
          g.items.map(function (m) {
            return '<a href="#/app/' + m.key + '"' + (m.key === activeKey ? ' aria-current="page"' : '') + '>' + esc(m.title) + '</a>';
          }).join('');
      }).join('');
  }

  // ---------- public pages ----------
  function pageHome() {
    main.innerHTML =
      '<section class="hero"><h1>Run your whole school from one screen</h1>' +
      '<p class="lede">Students, attendance, fees, exams and results — 33 modules that work together, in a demo you can open right now in this browser.</p>' +
      '<div class="hero-actions"><a class="btn btn-primary" href="#/login">Open the demo</a>' +
      '<a class="btn" href="#/pricing">See pricing — PKR 6,000 per month</a></div></section>' +
      '<div class="kpi-grid">' +
      '<div class="kpi"><div class="kpi-value">33</div><div class="kpi-label">modules, all with full CRUD</div></div>' +
      '<div class="kpi"><div class="kpi-value">4</div><div class="kpi-label">roles: admin, teacher, student, parent</div></div>' +
      '<div class="kpi"><div class="kpi-value">0</div><div class="kpi-label">servers needed for this demo</div></div>' +
      '</div>' +
      '<section class="card"><h2>What you can try right now</h2><div class="grid-2">' +
      '<div class="card"><h3>Admissions to results</h3><p>Enrol a student, mark attendance, record exam marks and print a result — the numbers are always recalculated from the data.</p></div>' +
      '<div class="card"><h3>Fees without surprises</h3><p>Fee structures generate challans, payments settle them, and the dashboard totals come only from real records.</p></div>' +
      '<div class="card"><h3>Audit you can trust</h3><p>Every create, update and delete is logged automatically. Financial records can be cancelled with a reason, never erased.</p></div>' +
      '<div class="card"><h3>Ready to grow</h3><p>One storage layer (data.js) stands between this demo and a real Python + PostgreSQL backend. See the upgrade page.</p></div>' +
      '</div></section>';
  }

  function pageAbout() {
    main.innerHTML = '<h1>About CloudiSchool</h1>' +
      '<p class="lede">A school management system front end, built to demonstrate how a real SaaS for schools feels day to day.</p>' +
      '<div class="card"><h2>Why this demo exists</h2>' +
      '<p>Most schools still run on registers and spreadsheets. A management system connects admissions, attendance, fees and exams so every number is entered once and used everywhere. This demo shows that idea end to end.</p>' +
      '<h2>What is real and what is simulated</h2>' +
      '<p>Everything you click works: forms validate, tables search, filter, sort and paginate, and every change is saved. What is simulated is the "where": data is stored in your browser only, and logins accept any name because this demo never collects real passwords.</p></div>';
  }

  function pageFeatures() {
    main.innerHTML = '<h1>Features</h1><div class="grid-2">' +
      ['Students and parents — full profiles, guardians linked by name, roll numbers and sections.',
       'Attendance — student and staff attendance with present, absent and late statuses and a live percentage on the dashboard.',
       'Fees — structures, challans, payments, scholarships and discounts, with totals computed from real records.',
       'Exams and results — exams, marks with automatic percentages, and printable result views.',
       'Operations — library, transport, hostel, certificates, events and notices.',
       'Finance — expenses and payroll that can be cancelled with a reason but never erased.',
       'Administration — users and roles, branches, settings, notifications and a read-only audit log.',
       'SaaS layer — tenants, plans at PKR 6,000 per month, subscriptions and subscription payments.']
      .map(function (t) { const i = t.indexOf('—'); return '<div class="card"><h3>' + t.slice(0, i).trim() + '</h3><p>' + t.slice(i + 1).trim() + '</p></div>'; }).join('') +
      '</div>';
  }

  function pageServices() {
    main.innerHTML = '<h1>Services</h1>' +
      '<p class="lede">What a CloudiSchool deployment includes beyond the software.</p>' +
      '<div class="grid-2">' +
      '<div class="card"><h3>Setup and data import</h3><p>We import your existing student, fee and staff records so you start with your real school, not an empty system.</p></div>' +
      '<div class="card"><h3>Staff training</h3><p>Short sessions for the front office, teachers and accounts so daily use starts in the first week.</p></div>' +
      '<div class="card"><h3>Ongoing support</h3><p>Help with challans, payroll and result season, when schools need it most.</p></div>' +
      '<div class="card"><h3>Report printing</h3><p>Every list in the system prints cleanly — attendance registers, fee reports, result cards.</p></div>' +
      '</div>';
  }

  function pageContact() {
    main.innerHTML = '<h1>Contact us</h1>' +
      '<p class="lede">Messages sent here are saved to the Contact messages module in this demo.</p>' +
      '<div class="card" style="max-width:560px"><form id="contactForm" novalidate>' +
      '<div class="form-grid">' +
      '<div><label for="cName">Your name *</label><input id="cName" required><p class="field-error" id="cNameErr"></p></div>' +
      '<div><label for="cEmail">Email</label><input id="cEmail" type="email"><p class="field-error" id="cEmailErr"></p></div>' +
      '<div><label for="cSubject">Subject *</label><input id="cSubject" required><p class="field-error" id="cSubjectErr"></p></div>' +
      '<div><label for="cMsg">Message *</label><textarea id="cMsg" rows="4" required></textarea><p class="field-error" id="cMsgErr"></p></div>' +
      '<div><button class="btn btn-primary" type="submit">Send message</button></div></div></form></div>';
    document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      let ok = true;
      function check(id, errId, cond) {
        const el = document.getElementById(id), err = document.getElementById(errId);
        err.textContent = ''; el.removeAttribute('aria-invalid');
        if (!cond) { err.textContent = 'This field is required.'; el.setAttribute('aria-invalid', 'true'); ok = false; }
      }
      check('cName', 'cNameErr', document.getElementById('cName').value.trim());
      check('cSubject', 'cSubjectErr', document.getElementById('cSubject').value.trim());
      check('cMsg', 'cMsgErr', document.getElementById('cMsg').value.trim());
      const email = document.getElementById('cEmail').value.trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('cEmailErr').textContent = 'Enter a valid email.'; ok = false; }
      if (!ok) { toast('Please fix the highlighted fields.', 'error'); return; }
      DB.create('contacts', {
        name: document.getElementById('cName').value.trim(), email: email,
        phone: '', subject: document.getElementById('cSubject').value.trim(),
        message: document.getElementById('cMsg').value.trim(),
        date: new Date().toISOString().slice(0, 10), status: 'new'
      });
      e.target.reset();
      toast('Message saved to Contact messages.', 'success');
    });
  }

  function pagePricing() {
    main.innerHTML = '<h1>Pricing</h1><p class="lede">One simple price: PKR 6,000 per month per school.</p>' +
      '<div class="grid-2">' +
      '<div class="card"><h3>Starter — PKR 6,000 / month</h3><p>Up to 300 students. Students, parents, admissions, classes, subjects, attendance, homework, exams, results, fees, library, events and notifications.</p></div>' +
      '<div class="card"><h3>Growth — PKR 6,000 / month</h3><p>Up to 1,000 students. Everything in Starter plus teachers, timetable, staff attendance, transport, hostel, certificates, expenses, payroll, users and roles, branches, and the audit log.</p></div>' +
      '</div><p><a class="btn btn-primary" href="#/signup">Sign up</a> <a class="btn" href="#/contact">Ask a question</a></p>';
  }

  function pageSignup() {
    main.innerHTML = '<h1>Sign up</h1>' +
      '<p class="lede">Demo only — this form never collects real passwords or card details.</p>' +
      '<div class="card" style="max-width:560px"><form id="signupForm" novalidate><div class="form-grid">' +
      '<div><label for="sSchool">School name *</label><input id="sSchool" required><p class="field-error" id="sSchoolErr"></p></div>' +
      '<div><label for="sName">Your name *</label><input id="sName" required><p class="field-error" id="sNameErr"></p></div>' +
      '<div><label for="sEmail">Email *</label><input id="sEmail" type="email" required><p class="field-error" id="sEmailErr"></p></div>' +
      '<div><label for="sPlan">Plan</label><select id="sPlan"><option>Starter</option><option>Growth</option></select></div>' +
      '<div><button class="btn btn-primary" type="submit">Create demo tenant</button></div></div></form></div>';
    document.getElementById('signupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const v = function (id) { return document.getElementById(id).value.trim(); };
      let ok = true;
      [['sSchool', 'sSchoolErr'], ['sName', 'sNameErr'], ['sEmail', 'sEmailErr']].forEach(function (p) {
        const el = document.getElementById(p[0]), err = document.getElementById(p[1]);
        err.textContent = ''; el.removeAttribute('aria-invalid');
        if (!v(p[0])) { err.textContent = 'This field is required.'; el.setAttribute('aria-invalid', 'true'); ok = false; }
      });
      if (v('sEmail') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('sEmail'))) { document.getElementById('sEmailErr').textContent = 'Enter a valid email.'; ok = false; }
      if (!ok) { toast('Please fix the highlighted fields.', 'error'); return; }
      const tenant = DB.create('tenants', { school: v('sSchool'), domain: '', owner: v('sName'), email: v('sEmail'), plan: v('sPlan'), status: 'active' });
      DB.create('subscriptions', { tenant: v('sSchool'), plan: v('sPlan'), startDate: new Date().toISOString().slice(0, 10), endDate: '', amount: 72000, status: 'active' });
      toast('Demo tenant "' + tenant.school + '" created. Open Tenants to see it.', 'success');
      e.target.reset();
    });
  }

  function pageLogin() {
    main.innerHTML = '<h1>Login</h1><p class="lede">Demo only — enter any name, pick a role, and you are in. No password is stored.</p>' +
      '<div class="card" style="max-width:480px"><form id="loginForm"><div class="form-grid">' +
      '<div><label for="lName">Your name</label><input id="lName" value="Demo User"></div>' +
      '<div><label for="lRole">Role</label><select id="lRole"><option>admin</option><option>teacher</option><option>student</option><option>parent</option></select></div>' +
      '<div><button class="btn btn-primary" type="submit">Enter dashboard</button></div></div></form></div>';
    document.getElementById('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      window.currentRole = document.getElementById('lRole').value;
      sessionStorage.setItem('sms_role', window.currentRole);
      toast('Logged in as ' + window.currentRole + ' (demo).', 'success');
      location.hash = '#/app';
    });
  }

  // ---------- dashboard ----------
  function pageDashboard() {
    const students = DB.list('students');
    const challans = DB.list('challans');
    const payments = DB.list('payments');
    const attendance = DB.list('attendance');
    const marks = DB.list('marks');
    const expenses = DB.list('expenses');

    const collected = payments.filter(function (p) { return p.status !== 'Cancelled'; }).reduce(function (s, p) { return s + Number(p.amount || 0); }, 0);
    const pending = challans.filter(function (c) { return c.status === 'unpaid'; }).reduce(function (s, c) { return s + Number(c.amount || 0); }, 0);
    const attPct = attendance.length ? (attendance.filter(function (a) { return a.status === 'present' || a.status === 'late'; }).length / attendance.length) * 100 : 0;
    const avgMarks = marks.length ? marks.reduce(function (s, m) { return s + (Number(m.obtained) / Number(m.total)) * 100; }, 0) / marks.length : 0;
    const expTotal = expenses.filter(function (e) { return e.status !== 'Cancelled'; }).reduce(function (s, e) { return s + Number(e.amount || 0); }, 0);
    const audit = DB.list('auditlog').slice(-6).reverse();

    main.innerHTML =
      '<div class="banner"><p><strong>Do you want to make this DYNAMIC?</strong> Right now every record lives only in this browser. See what the next step looks like.</p>' +
      '<a class="btn btn-accent" href="#/dynamic">Learn how</a></div>' +
      '<h1>Dashboard</h1><p class="lede">Signed in as ' + esc(window.currentRole || 'admin') + '. Every figure below is computed live from the records in this browser.</p>' +
      '<div class="kpi-grid">' +
      '<div class="kpi"><div class="kpi-value">' + students.length + '</div><div class="kpi-label">Students</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + money(collected) + '</div><div class="kpi-label">Fees collected</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + money(pending) + '</div><div class="kpi-label">Fees outstanding</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + attPct.toFixed(1) + '%</div><div class="kpi-label">Attendance rate</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + avgMarks.toFixed(1) + '%</div><div class="kpi-label">Average exam score</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + money(expTotal) + '</div><div class="kpi-label">Expenses</div></div>' +
      '</div>' +
      '<div class="grid-2">' +
      '<div class="card"><h2>Recent activity</h2><div class="table-wrap"><table><thead><tr><th>When</th><th>Action</th><th>Module</th><th>User</th></tr></thead><tbody>' +
      (audit.length ? audit.map(function (a) {
        return '<tr><td>' + esc(a.date) + ' ' + esc(a.time) + '</td><td>' + esc(a.action) + '</td><td>' + esc(a.module) + '</td><td>' + esc(a.user) + '</td></tr>';
      }).join('') : '<tr><td colspan="4" class="empty">No activity yet.</td></tr>') +
      '</tbody></table></div><p><a href="#/app/auditlog">Open the audit log</a></p></div>' +
      '<div class="card"><h2>Quick actions</h2><p>' +
      '<a class="btn" href="#/app/students">Add a student</a> <a class="btn" href="#/app/attendance">Mark attendance</a> ' +
      '<a class="btn" href="#/app/challans">Issue a challan</a> <a class="btn" href="#/data">Export data as JSON</a></p>' +
      '<p><button type="button" class="btn" id="dashPrint">Print this report</button></p></div>' +
      '</div>';
    document.getElementById('dashPrint').addEventListener('click', function () { window.print(); });
  }

  // ---------- super admin ----------
  function pageSuperAdmin() {
    const tenants = DB.list('tenants'), plans = DB.list('plans'), subs = DB.list('subscriptions');
    const mrr = subs.filter(function (s) { return s.status === 'active'; }).length * 6000;
    main.innerHTML = '<h1>Super admin panel</h1>' +
      '<p class="lede">The SaaS control room: every school on the platform, their plans and revenue.</p>' +
      '<div class="kpi-grid">' +
      '<div class="kpi"><div class="kpi-value">' + tenants.length + '</div><div class="kpi-label">Tenants</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + plans.length + '</div><div class="kpi-label">Plans</div></div>' +
      '<div class="kpi"><div class="kpi-value">' + money(mrr) + '</div><div class="kpi-label">Monthly recurring revenue</div></div>' +
      '</div>' +
      '<div class="card"><h2>Tenants</h2><div class="table-wrap"><table><thead><tr><th>School</th><th>Plan</th><th>Owner</th><th>Status</th></tr></thead><tbody>' +
      tenants.map(function (t) { return '<tr><td>' + esc(t.school) + '</td><td>' + esc(t.plan) + '</td><td>' + esc(t.owner) + '</td><td><span class="badge ' + esc(t.status) + '">' + esc(t.status) + '</span></td></tr>'; }).join('') +
      '</tbody></table></div><p><a href="#/app/tenants">Manage tenants</a> · <a href="#/app/plans">Manage plans</a> · <a href="#/app/subscriptions">Subscriptions</a></p></div>';
  }

  // ---------- export / import ----------
  function pageData() {
    main.innerHTML = '<h1>Export / Import data</h1>' +
      '<p class="lede">All records live in this browser. Export a JSON backup, or import one to restore.</p>' +
      '<div class="card"><h2>Export</h2><p><button type="button" class="btn btn-primary" id="exportBtn">Download JSON backup</button> ' +
      '<button type="button" class="btn" id="printBtn">Print full data report</button></p></div>' +
      '<div class="card"><h2>Import</h2><label for="importFile">Choose a JSON backup file</label>' +
      '<input type="file" id="importFile" accept="application/json"></div>' +
      '<div class="card"><h2>Reset demo data</h2><p><button type="button" class="btn btn-danger" id="resetBtn">Reset to sample data</button></p></div>';
    document.getElementById('exportBtn').addEventListener('click', function () {
      const blob = new Blob([DB.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'cloudischool-backup.json';
      a.click(); URL.revokeObjectURL(a.href);
      toast('Backup downloaded.', 'success');
    });
    document.getElementById('printBtn').addEventListener('click', function () { window.print(); });
    document.getElementById('importFile').addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        UI.openModal('Replace all data?', '<p>Importing replaces every record in this browser with the backup. Continue?</p>', [
          { label: 'Cancel', cls: 'btn', onclick: UI.closeModal },
          { label: 'Import', cls: 'btn-primary', onclick: function () {
            try { DB.importJSON(reader.result); toast('Data imported.', 'success'); }
            catch (err) { toast('Import failed: ' + err.message, 'error'); }
            UI.closeModal(); route();
          } }
        ]);
      };
      reader.readAsText(file);
    });
    document.getElementById('resetBtn').addEventListener('click', function () {
      UI.openModal('Reset demo data?', '<p>This erases your changes and restores the original sample data.</p>', [
        { label: 'Keep my data', cls: 'btn', onclick: UI.closeModal },
        { label: 'Reset', cls: 'btn-danger', onclick: function () {
          DB.reset(); toast('Sample data restored.', 'success'); UI.closeModal(); route();
        } }
      ]);
    });
  }

  // ---------- dynamic page ----------
  function pageDynamic() {
    main.innerHTML = '<h1>Do you want to make this DYNAMIC?</h1>' +
      '<p class="lede">Here is the honest answer: right now, everything you do lives only in this browser.</p>' +
      '<div class="card"><h2>What that means</h2>' +
      '<p>Your students, fees and marks are saved in localStorage on this device. Clear the browser data and they are gone. Nobody else can see them, two users cannot work at the same time, and logging in from another computer shows an empty school.</p></div>' +
      '<div class="card"><h2>The next step: Python and PostgreSQL</h2>' +
      '<p>The screens do not need to change. They talk to one file — data.js — with list, get, create, update and remove. Swap that file for API calls and the whole app becomes multi-user.</p>' +
      '<ol class="steps">' +
      '<li>Model the data as PostgreSQL tables: students, classes, attendance, challans, payments, exams, marks, users and the rest.</li>' +
      '<li>Build a Python backend (Flask or Django) with real logins — hashed passwords, sessions, roles for admin, teacher, student and parent.</li>' +
      '<li>Turn each module into REST endpoints that validate input and enforce who may see or change each record.</li>' +
      '<li>Replace the inside of data.js with fetch calls to those endpoints — the screens stay exactly as they are.</li>' +
      '<li>Host it on a live server with HTTPS so every teacher, parent and student uses the same real data from anywhere.</li>' +
      '</ol>' +
      '<p><a class="btn btn-primary" href="#/contact">Ask about the upgrade</a> <a class="btn" href="#/app">Back to dashboard</a></p></div>';
  }

  // ---------- router ----------
  function route() {
    const hash = location.hash || '#/';
    const routeKey = hash.split('?')[0];
    document.getElementById('modalRoot').innerHTML = '';
    main.focus();

    if (routeKey === '#/' || routeKey === '#') { renderNav('#/'); renderSidebar(null); pageHome(); }
    else if (routeKey === '#/about') { renderNav('#/about'); renderSidebar(null); pageAbout(); }
    else if (routeKey === '#/features') { renderNav('#/features'); renderSidebar(null); pageFeatures(); }
    else if (routeKey === '#/services') { renderNav('#/services'); renderSidebar(null); pageServices(); }
    else if (routeKey === '#/contact') { renderNav('#/contact'); renderSidebar(null); pageContact(); }
    else if (routeKey === '#/pricing') { renderNav('#/pricing'); renderSidebar(null); pagePricing(); }
    else if (routeKey === '#/signup') { renderNav('#/signup'); renderSidebar(null); pageSignup(); }
    else if (routeKey === '#/login') { renderNav('#/login'); renderSidebar(null); pageLogin(); }
    else if (routeKey === '#/dynamic') { renderNav('#/'); renderSidebar(null); pageDynamic(); }
    else if (routeKey === '#/app') { renderNav('#/login'); renderSidebar('dashboard'); pageDashboard(); }
    else if (routeKey === '#/superadmin') { renderNav('#/login'); renderSidebar('superadmin'); pageSuperAdmin(); }
    else if (routeKey === '#/data') { renderNav('#/login'); renderSidebar('data'); pageData(); }
    else if (routeKey.indexOf('#/app/') === 0) {
      const key = routeKey.slice(5);
      renderNav('#/login'); renderSidebar(key);
      const cfg = moduleByKey(key);
      if (cfg) UI.render(key, main);
      else { main.innerHTML = '<h1>Not found</h1><p><a href="#/app">Back to the dashboard</a></p>'; }
    } else {
      main.innerHTML = '<h1>Not found</h1><p><a href="#/">Go home</a></p>';
    }
    window.scrollTo(0, 0);
  }

  // ---------- boot ----------
  DB.seedIfEmpty();
  document.getElementById('menuToggle').addEventListener('click', function () {
    const sb = document.getElementById('sidebar');
    const open = sb.classList.toggle('open');
    this.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('dynamicBtn').addEventListener('click', function () { location.hash = '#/dynamic'; });
  window.addEventListener('hashchange', route);
  route();
})();