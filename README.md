# EventFlow CRM — Professional Static Prototype

A polished CRM prototype for an event management company. It runs fully in the browser and is ready to upload to GitHub and deploy on Vercel, Netlify, or Cloudflare Pages.

## What is included

- Professional login / demo access screen
- Owner dashboard with business health, metrics, pipeline, follow-ups, upcoming events, and finance snapshot
- Lead management with pipeline stages, filters, status updates, CSV export, call links, and WhatsApp links
- Follow-up system with assigned reminders, due labels, status controls, and WhatsApp action
- Event management board with progress indicators
- Task management with kanban-style status columns
- Vendor database for decorators, caterers, photographers, DJs, AV, venues, and other partners
- Quotation builder with line items, totals, status updates, and downloadable quotation text file
- Payment tracker with pending/paid summaries and CSV export
- Reports view with lead source and event type insights
- Settings page for reset/clear data and deployment instructions
- Browser persistence using `localStorage`

## Important

This is a **frontend prototype**, not a production CRM.

It does not have real backend security yet. Before selling it as a real SaaS, add:

- Real authentication
- Database such as PostgreSQL / Supabase
- User roles and permissions
- Server-side validation
- Backups
- PDF quotation/invoice generation
- WhatsApp Business API integration
- Payment gateway integration

## Folder structure

```txt
eventflow-crm-static/
├── index.html
├── styles.css
├── app.js
├── README.md
├── package.json
├── .gitignore
└── _headers
```

## Run locally

### Option 1: Open directly

Open `index.html` in Chrome.

### Option 2: Run a local server

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Push to GitHub

```bash
git init
git add .
git commit -m "Professional EventFlow CRM prototype"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploy on Vercel

Use these settings:

```txt
Framework preset: Other
Build command: none
Output directory: .
Install command: npm install
```

## Deploy on Cloudflare Pages

Use these settings:

```txt
Framework preset: None
Build command: none
Build output directory: .
Root directory: /
```

## Demo login

Use any email and password, or click **Use demo workspace**.

## Data note

All demo data is stored in the browser. Clearing browser storage or clicking **Clear All Data** in Settings will remove it.
