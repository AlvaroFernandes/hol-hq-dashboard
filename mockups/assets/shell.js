// Builds the shared sidebar + top bar (layout guide: navy sidebar, team areas)
// and the sub-tabs inside each area.
// Usage: <body data-page="jobs"> ... <main class="page">…</main>
(function () {
  const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = {
    home: I('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
    mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'),
    dollar: I('<path d="M12 3v18"/><path d="M17 7H9.5a3 3 0 000 6h5a3 3 0 010 6H6"/>'),
    chart: I('<path d="M4 4v16h16"/><path d="M7 14l4-4 3 3 5-6"/>'),
    key: I('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>'),
    clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    help: I('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>'),
    map: I('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>'),
    search: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    refresh: I('<path d="M20 12a8 8 0 11-2.3-5.7L20 8"/><path d="M20 3v5h-5"/>'),
    chat: I('<path d="M4 5h16v11H8l-4 4z"/>'),
    audit: I('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
    bell: I('<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>'),
  };

  // Team areas (sidebar) → pages inside each area (sub-tabs)
  const AREAS = [
    { id: 'home', label: 'Home', icon: 'home', pages: [
      { id: 'home', label: 'Overview', href: 'home.html' } ]},
    { id: 'am', label: 'Account Manager', icon: 'mail', href: 'checks.html', pages: [
      { id: 'checks', label: 'Calendar check', href: 'checks.html', group: 'Calendar check' },
      { id: 'audit', label: 'Audit', href: 'audit.html', group: 'Audit' },
      { id: 'inbox', label: 'Inbox', href: 'inbox.html', count: 7, group: 'Email' },
      { id: 'jobs', label: 'Requests', href: 'jobs.html', count: 5, group: 'Email' },
      { id: 'updates', label: 'Updates', href: 'updates.html', count: 6, group: 'Email' },
      { id: 'missing', label: 'Missing info', href: 'missing.html', count: 10, group: 'Missing info' },
      { id: 'docs', label: 'Documents', href: 'docs.html', count: 3, group: 'Quotes & docs' },
      { id: 'quotes', label: 'Quotes', href: 'quotes.html', count: 4, group: 'Quotes & docs' },
      { id: 'capacity', label: 'Crew capacity', href: 'capacity.html', group: 'Crew' },
      { id: 'clients', label: 'Clients & rates', href: 'clients.html', group: 'Clients & rates' } ]},
    { id: 'booking', label: 'Booking Team', icon: 'target', href: 'board.html', pages: [
      { id: 'board', label: 'Board', href: 'board.html', count: 13, group: 'Board' },
      { id: 'today', label: 'Today', href: 'today.html', count: 5, group: 'Today' },
      { id: 'jobdetail', label: 'Job Detail', href: 'jobdetail.html', group: 'Crew & roster' },
      { id: 'allocation', label: 'Allocation Attention', href: 'allocation.html', group: 'Crew & roster' },
      { id: 'btcapacity', label: 'Crew capacity', href: 'bt-capacity.html', group: 'Crew & roster' } ]},
    { id: 'accounts', label: 'Accounts', icon: 'dollar', pages: [
      { id: 'money', label: 'Timesheets & pay', href: 'money.html', count: 7 },
      { id: 'invoices', label: 'Invoicing', href: 'invoices.html', count: 9 } ]},
    { id: 'insights', label: 'Insights', icon: 'chart', pages: [
      { id: 'insights', label: 'Insights', href: 'insights.html' } ]},
    { id: 'admin', label: 'Admin', icon: 'key', pages: [
      { id: 'settings', label: 'Settings', href: 'settings.html' } ]},
  ];

  const page = document.body.dataset.page;
  const area = AREAS.find(a => a.pages.some(p => p.id === page));
  const main = document.querySelector('main');

  const cur = area && area.pages.find(p => p.id === page);
  // Areas whose pages carry a `group` get a submenu in the sidebar: group → pages
  const submenu = a => {
    if (!a.pages.some(p => p.group)) return '';
    const groups = [...new Set(a.pages.map(p => p.group))];
    return `<div class="subm${a === area ? ' open' : ''}">` + groups.map(g => {
      const ps = a.pages.filter(p => p.group === g);
      const link = p => `<a href="${p.href}" class="${p.id === page ? 'on' : ''}">${p.label}${p.count ? `<span class="count">${p.count}</span>` : ''}</a>`;
      if (ps.length === 1 && ps[0].label === g) return `<div class="sg">${link(ps[0]).replace('<a ', '<a data-top="1" ')}</div>`;
      return `<div class="sg"><div class="sg-t${cur && cur.group === g ? ' on' : ''}">${g}</div>${ps.map(link).join('')}</div>`;
    }).join('') + `</div>`;
  };
  const nav = AREAS.map(a => `
    <a href="${a.href || a.pages[0].href}" class="${a === area ? 'active' : ''}${a.pages.some(p => p.group) ? ' has-sub' : ''}">${ICON[a.icon]}${a.label}${a.pages.some(p => p.group) ? '<span class="caret">▾</span>' : ''}</a>${submenu(a)}`).join('');

  const app = document.createElement('div');
  app.className = 'app';
  app.innerHTML = `
    <aside class="sidebar">
      <div class="logo"><div class="badge">HO</div><div><b>HANDS ON</b><small>Company HQ</small></div></div>
      <nav class="nav">${nav}</nav>
      <div class="bottom">
        <nav class="nav">
          <a href="#">${ICON.clock}My hours</a>
          <a href="#">${ICON.help}Help</a>
          <a href="index.html" class="${page === 'map' ? 'active' : ''}">${ICON.map}Mockup map</a>
        </nav>
        <div class="me"><div class="avatar">A</div>My account</div>
      </div>
    </aside>
    <div class="main">
      <header class="topbar">
        <div class="search">${ICON.search.replace('<svg', '<svg width="16" height="16"')} Search jobs, crew or clients</div>
        <div class="spacer"></div>
        <span class="live">Live · 09:45 · Tue 15 Dec</span>
        <button class="btn">${ICON.refresh.replace('<svg', '<svg width="15" height="15"')} Refresh</button>
        <div class="iconbtn" title="Messages">${ICON.chat}<span class="dot blue">7</span></div>
        <div class="iconbtn" title="Notifications">${ICON.bell}<span class="dot">28</span></div>
      </header>
    </div>`;
  document.body.prepend(app);
  app.querySelectorAll('.nav a.has-sub .caret').forEach(c => c.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation(); c.closest('a').nextElementSibling.classList.toggle('open'); }));
  app.querySelector('.main').appendChild(main);

  // Sub-tabs for areas with more than one page
  const tabs = area ? (cur && cur.group ? area.pages.filter(p => p.group === cur.group) : area.pages) : [];
  if (tabs.length > 1) {
    const sub = document.createElement('div');
    sub.className = 'subnav';
    sub.innerHTML = tabs.map(p =>
      `<a href="${p.href}" class="${p.id === page ? 'on' : ''}">${p.label}${p.count ? `<span class="count">${p.count}</span>` : ''}</a>`).join('');
    main.prepend(sub);
  }

  const tpl = document.getElementById('note');
  if (tpl) {
    const n = document.createElement('div');
    n.className = 'note';
    n.innerHTML = `<span class="x" title="Hide">✕</span>` + tpl.innerHTML;
    n.querySelector('.x').onclick = () => n.remove();
    document.body.appendChild(n);
  }
})();
