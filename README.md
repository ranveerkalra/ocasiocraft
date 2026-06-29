# EventFlow CRM — Static Prototype

A clean CRM prototype for an event management company. It runs fully in the browser and can be deployed directly to **Vercel** or **Cloudflare Pages**.

## Features

- Demo login screen
- Dashboard metrics
- Lead pipeline
- Add/view/search/filter leads
- Change lead status
- Follow-up dates
- Events board
- Tasks list
- Vendor database
- Payment tracker
- Reports view
- CSV export for leads
- Data saved in browser `localStorage`

## Important

This is a **frontend prototype**, not a production CRM.

It does **not** have:

- Real backend
- Real authentication
- Cloud database
- Staff roles
- Server-side security
- Payment gateway
- WhatsApp Business API

Use this version to validate the idea with event planners before building the backend.

## Folder Structure

```txt
eventflow-crm-static/
├── index.html
├── styles.css
├── app.js
├── package.json
├── .gitignore
├── _headers
└── README.md
```

## Run Locally

Option 1: Open directly

```txt
Open index.html in Chrome
```

Option 2: Use a local server

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial EventFlow CRM prototype"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploy on Vercel

Recommended settings:

```txt
Framework Preset: Other
Build Command: leave blank
Output Directory: .
Install Command: leave blank
```

Steps:

1. Go to Vercel.
2. Click New Project.
3. Import your GitHub repository.
4. Use the settings above.
5. Click Deploy.

## Deploy on Cloudflare Pages

Recommended settings:

```txt
Framework Preset: None
Build Command: leave blank
Build Output Directory: .
Root Directory: /
Production Branch: main
```

Steps:

1. Go to Cloudflare Dashboard.
2. Go to Workers & Pages.
3. Create application > Pages > Connect to Git.
4. Select your GitHub repository.
5. Use the settings above.
6. Click Save and Deploy.

## Next Development Roadmap

### Version 2

- Edit lead details
- Follow-up reminders
- Convert won lead into event
- Quotation builder
- Better mobile view

### Version 3

- Flask/Node backend
- PostgreSQL database
- Real login
- Admin/sales/event manager roles
- PDF quotation and invoice generation
- WhatsApp integration
- Deployment with backend hosting
