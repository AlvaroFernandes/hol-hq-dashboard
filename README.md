# Hands On — Company HQ redesign

Mockups for reorganizing https://dash.handsonlabour.com.au/

## View
```
cd mockups && python3 -m http.server 8765
```
Open http://127.0.0.1:8765 (or just double-click `mockups/index.html`, the Home page; the Mockup map is `mockups/map.html`).

## Idea
The current dash groups ~45 tabs by **team** (Account Manager / Booking Team / Accounts / Insights / Admin), then splits them again into sub-menus. Some tabs appear in several groups.
The mockups follow the layout guide (navy sidebar, team areas): the sidebar keeps the 6 team areas, and each area gets 1–3 sub-tabs instead of dropdowns, about 10 pages in all.

| Sidebar area | Sub-pages |
|---|---|
| Home | Overview (`index.html`, built from the layout guide) |
| Account Manager | **Email:** Inbox · Requests (`jobs.html`, week calendar of new requests + New booking form) · Updates (`updates.html`, same calendar, changes to jobs already created) — **Missing info** (`missing.html`) — **Calendar check** (`checks.html`, every job by day & state with all its checks) — **Audit** (`audit.html`, Claude cloud agent audit at 7am and 12pm + follow-up chat) — **Quotes** (`quotes.html`, build, send and follow up quotes; accepted → booking) · **Documents** (`docs.html`, Subcontractor Statements & SWMS) — **Crew capacity** (`capacity.html`) — **Clients & rates** |
| Booking Team | Board · **Calendar check** (`bt-checks.html`, same as the AM one) · Group Check · Crew & roster (Job Detail · Allocation · Crew capacity · **Crew list** `crew-list.html`, everyone in Connecteam + Update crew list button) |
| Accounts | Timesheets & pay · Invoicing |
| Insights | Insights |
| Admin | Settings · **Automations** (`automations.html`, moved from Group Check; admin only) |

Which old tabs each page replaces:

| New page | Replaces |
|---|---|
| Home · Overview (`index.html`) | Overview, Reminders, Actions, Follow-ups, My hours |
| Inbox (`inbox.html`) | Emails, Requests, Email/Client Requests, Doubts, Pay Doubts, Updates |
| Jobs (`jobs.html`) | Asana, Job Tracker, Job Numbers, Job Detail, New Booking, Email ⇄ Asana, Documents, Quotes, Calendar |
| Group Check (`today.html`, was Today; tomorrow’s jobs, chat groups and check-ins, accordion per job) | Day Board, Check-in, Actions |
| Crew & roster › Job Detail (`jobdetail.html`), Allocation (`allocation.html`) › Job page (`job.html`) | Crew · Connecteam, Job Detail |
| Timesheets & pay (`money.html`) | Timesheets, Cross-Check, Payroll, Pay Rates |
| Invoicing (`invoices.html`) | Invoices, Not invoiced yet |
| Clients & rates (`clients.html`) | Clients, Rate Card, client Rules |
| Insights (`insights.html`) | Insights, Job profit, Reports, Check KPIs |
| Settings (`settings.html`) | People & Access, Rules, Connecteam, Security, Who changed what, Storage, Speed, Dash watch |

## Structure
- `mockups/assets/app.css` — shared design tokens and components
- `mockups/assets/shell.js` — sidebar, top bar and per-area sub-tabs injected into every page (edit `AREAS` here)
- All data is sample data.

## Ideas for future features (shown in mockups)
- Suggested crew for open shifts (skill + availability + show-up rate)
- Drag-and-drop roster
- Bulk invoice creation in Xero
- Global search in the top bar
- Role-based landing pages

## Data (sample vs real)
Names in the pages are placeholders like `{{client_brightside}}`. Their values come from:
- `mockups/assets/data.js` — **sample** (made-up) names. This is what GitHub and the public site show.
- `mockups/assets/data.local.js` — **real** names, same keys. Kept on this computer only (in `.gitignore`), and loaded only when the pages are opened locally (127.0.0.1 / localhost).

To add a name: put `{{new_key}}` in the page, then add `new_key` to both files.
