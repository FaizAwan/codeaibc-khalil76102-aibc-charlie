# CloudiSchool — School Management System (front-end demo)

A complete vanilla HTML/CSS/JS school management system. No framework, no server, no build step.

## Run
Double-click `index.html`. Everything works offline.

## Structure
- `index.html` — SPA shell, SEO meta, JSON-LD
- `css/style.css` — design tokens and all components (mobile-first)
- `js/data.js` — the single storage API (list/get/create/update/remove per module, audit log, export/import)
- `js/seed.js` — realistic sample data
- `js/modules.js` — configuration for all 33 modules
- `js/ui.js` — generic CRUD engine (search, filter, sort, pagination, detail, forms, delete/cancel)
- `js/app.js` — router, public pages, SaaS pages, dashboard, upgrade page

## Notes
- Data lives in localStorage of this browser only.
- Fee challans, payments, expenses, payroll, subscriptions, subscription payments and the audit log are never deleted — use Cancel with a reason.
- Demo only: no real passwords or card details are collected.
- Next step: replace the inside of `data.js` with fetch calls to a Python/Flask + PostgreSQL backend (see the "Do you want to make this DYNAMIC?" page).