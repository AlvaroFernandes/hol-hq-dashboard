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
    cal: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    bell: I('<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>'),
  };

  // Team areas (sidebar) → pages inside each area (sub-tabs)
  const AREAS = [
    { id: 'home', label: 'Home', icon: 'home', pages: [
      { id: 'home', label: 'Overview', href: 'index.html' } ]},
    { id: 'hocal', label: 'HO Calendar', icon: 'cal', href: 'calendar.html', pages: [
      { id: 'hocal', label: 'HO Calendar', href: 'calendar.html' } ]},
    { id: 'am', label: 'Account Manager', icon: 'mail', href: 'checks.html', pages: [
      { id: 'checks', label: 'Calendar check', href: 'checks.html', group: 'Calendar check' },
      { id: 'audit', label: 'Audit', href: 'audit.html', group: 'Audit' },
      { id: 'inbox', label: 'Inbox', href: 'inbox.html', count: 7, group: 'Email' },
      { id: 'jobs', label: 'Requests', href: 'jobs.html', count: 5, group: 'Email' },
      { id: 'updates', label: 'Updates', href: 'updates.html', count: 6, group: 'Email' },
      { id: 'missing', label: 'Missing info', href: 'missing.html', count: 10, group: 'Missing info' },
      { id: 'docs', label: 'Documents', href: 'docs.html', count: 3, group: 'Quotes & docs' },
      { id: 'quotes', label: 'Quotes', href: 'quotes.html', count: 4, group: 'Quotes & docs' },
      { id: 'variations', label: 'Variations', href: 'variations.html', count: 2, group: 'Quotes & docs' },
      { id: 'capacity', label: 'Crew capacity', href: 'capacity.html', group: 'Crew' },
      { id: 'clients', label: 'Clients & rates', href: 'clients.html', group: 'Clients & rates' } ]},
    { id: 'booking', label: 'Booking Team', icon: 'target', href: 'board.html', pages: [
      { id: 'board', label: 'Board', href: 'board.html', count: 13, group: 'Board' },
      { id: 'btchecks', label: 'Calendar check', href: 'bt-checks.html', group: 'Calendar check' },
      { id: 'jobdetail', label: 'Job Detail', href: 'jobdetail.html', group: 'Crew & roster' },
      { id: 'allocation', label: 'Allocation', href: 'allocation.html', group: 'Crew & roster' },
      { id: 'btcapacity', label: 'Crew capacity', href: 'bt-capacity.html', group: 'Crew & roster' },
      { id: 'crewlist', label: 'Crew list', href: 'crew-list.html', group: 'Crew & roster' },
      { id: 'today', label: 'Connect Chat', href: 'today.html', count: 5, group: 'Group Check' },
      { id: 'gccheckin', label: 'Check-in', href: 'today.html?tab=checkin', count: 6, group: 'Group Check' },
      { id: 'gcts', label: 'Timesheet', href: 'today.html?tab=ts', count: 7, group: 'Group Check' } ]},
    { id: 'accounts', label: 'Accounts', icon: 'dollar', pages: [
      { id: 'money', label: 'Payroll', href: 'money.html', count: 7, group: 'Payroll' },
      { id: 'pemail', label: 'Email', href: 'payroll-email.html', count: 4, group: 'Payroll' },
      { id: 'invcheck', label: 'Invoice Check', href: 'invoice-check.html', count: 4, group: 'Payroll' },
      { id: 'invoices', label: 'Invoices', href: 'invoices.html', count: 9, group: 'Invoices & reports' },
      { id: 'reports', label: 'Reports', href: 'reports.html', group: 'Invoices & reports' },
      { id: 'aclients', label: 'Clients & rates', href: 'clients.html?area=accounts', group: 'Clients & rates' } ]},
    { id: 'insights', label: 'Insights', icon: 'chart', pages: [
      { id: 'insights', label: 'Insights', href: 'insights.html' } ]},
    { id: 'admin', label: 'Admin', icon: 'key', pages: [
      { id: 'settings', label: 'Settings', href: 'settings.html' },
      { id: 'automations', label: 'Automations', href: 'automations.html' } ]},
  ];

  // the same page can live in two areas: ?area=accounts picks the Accounts copy
  const page = (document.body.dataset.page === 'clients' && new URLSearchParams(location.search).get('area') === 'accounts') ? 'aclients' : document.body.dataset.page;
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
    <a href="${a.href || a.pages[0].href}" class="${a === area ? 'active' : ''}${a.pages.some(p => p.group) ? ' has-sub' : ''}" title="${a.label}">${ICON[a.icon]}<span class="lbl">${a.label}</span>${a.pages.some(p => p.group) ? '<span class="caret" title="Show / hide the sub-menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>' : ''}</a>${submenu(a)}`).join('');

  const app = document.createElement('div');
  app.className = 'app';
  const MINI = (() => { try { return localStorage.getItem('hq-nav-mini') === '1'; } catch (e) { return false; } })();
  if (MINI) app.classList.add('nav-mini');
  if (area && (area.id === 'accounts' || area.id === 'insights')) app.classList.add('full-w');
  if (!document.getElementById('navMiniCss')) { const st = document.createElement('style'); st.id = 'navMiniCss'; st.textContent = `
    .app{transition:grid-template-columns .18s ease}
    .app.nav-mini{grid-template-columns:68px 1fr}
    .app.nav-mini .sidebar{padding-left:10px;padding-right:10px;overflow-x:hidden}
    .app.nav-mini .sidebar .lbl,.app.nav-mini .caret,.app.nav-mini .subm,.app.nav-mini .logo>div:not(.badge),.app.nav-mini .me .mel{display:none!important}
    .app.nav-mini .nav a{justify-content:center;padding:10px 0;gap:0}
    .app.nav-mini .logo{justify-content:center} .app.nav-mini .me{justify-content:center;padding-left:0;padding-right:0}
    .navbtn{width:36px;height:36px;border-radius:9px;border:1px solid var(--line);background:#fff;display:grid;place-items:center;cursor:pointer;color:var(--ink-2);font-size:16px;flex:0 0 auto}
    .navbtn:hover{background:#f3f4f6}
    .main>.page{margin-left:auto;margin-right:auto}
    .app.nav-mini .main>.page,.app.full-w .main>.page{max-width:none}`; document.head.appendChild(st); }
  app.innerHTML = `
    <aside class="sidebar">
      <div class="logo"><div class="badge">HO</div><div><b>HANDS ON</b><small>Company HQ</small></div></div>
      <nav class="nav">${nav}</nav>
      <div class="bottom">
        <nav class="nav">
          <a href="#" title="My hours">${ICON.clock}<span class="lbl">My hours</span></a>
          <a href="#" title="Help">${ICON.help}<span class="lbl">Help</span></a>
          <a href="map.html" class="${page === 'map' ? 'active' : ''}" title="Mockup map">${ICON.map}<span class="lbl">Mockup map</span></a>
        </nav>
        <div class="me" title="My account"><div class="avatar">A</div><span class="mel">My account</span></div>
      </div>
    </aside>
    <div class="main">
      <header class="topbar">
        <button class="navbtn" id="navBtn" title="${MINI ? 'Show the menu' : 'Hide the menu'}">${MINI ? '»' : '«'}</button>
        <div class="search">${ICON.search.replace('<svg', '<svg width="16" height="16"')} Search jobs, crew or clients</div>
        <div class="spacer"></div>
        <span class="live">Live · 09:45 · Tue 15 Dec</span>
        <button class="btn">${ICON.refresh.replace('<svg', '<svg width="15" height="15"')} Refresh</button>
        <div class="iconbtn" id="themeBtn" title="Dark / light mode"></div>
        <div class="iconbtn" title="Messages">${ICON.chat}<span class="dot blue">7</span></div>
        <div class="iconbtn" title="Notifications">${ICON.bell}<span class="dot">28</span></div>
      </header>
    </div>`;
  document.body.prepend(app);
  app.querySelectorAll('.nav a.has-sub .caret').forEach(c => c.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation(); c.closest('a').nextElementSibling.classList.toggle('open'); }));
  app.querySelector('.main').appendChild(main);
  app.querySelector('#navBtn').addEventListener('click', e => { const on = app.classList.toggle('nav-mini'); try { localStorage.setItem('hq-nav-mini', on ? '1' : '0'); } catch (x) {}
    e.currentTarget.textContent = on ? '»' : '«'; e.currentTarget.title = on ? 'Show the menu' : 'Hide the menu'; });

  // Sub-tabs for areas with more than one page
  const tabs = area ? (cur && cur.group ? area.pages.filter(p => p.group === cur.group) : area.pages) : [];
  if (tabs.length > 1) {
    const sub = document.createElement('div');
    sub.className = 'subnav';
    sub.innerHTML = tabs.map(p =>
      `<a href="${p.href}" class="${p.id === page ? 'on' : ''}">${p.label}${p.count ? `<span class="count">${p.count}</span>` : ''}</a>`).join('');
    main.prepend(sub);
  }

})();

/* ---- dark / light mode: CSS variables + a colour map for the colours written straight into the pages ---- */
(function(){
  const KEY='hq-theme';
  const get=()=>{try{return localStorage.getItem(KEY)||'light'}catch(e){return 'light'}};
  const ORIG=new Map();            // rule/element style -> original cssText, to switch back
  const rgb2hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
    if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return [h,s,l]};
  const hsl2rgb=(h,s,l)=>{if(!s)return [l,l,l].map(v=>Math.round(v*255));const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
    const f=t=>{t<0&&(t+=1);t>1&&(t-=1);return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return [f(h+1/3),f(h),f(h-1/3)].map(v=>Math.round(v*255))};
  function mapColour(kind,r,g,b){let [h,s,l]=rgb2hsl(r,g,b);
    if(kind==='bg'){ if(l<.3)return null;                     // already dark (toasts, dark buttons)
      if(l>.86){ l=.115+(1-l)*.55; s=Math.min(s,.5)*.55; }    // white / pastel surfaces -> dark surfaces, keep a hint of the tint
      else if(s<.15){ l=.16+(1-l)*.25; } else return null; }   // grey mid tones; keep saturated fills (bars, dots, buttons)
    else if(kind==='fg'){ if(l>.85)return null;                // white text stays
      if(s<.25){ l=1-l*.85; } else { l=Math.max(l,.66); s=Math.min(1,s*1.05); } }
    else { if(l<.5&&s>.25)return null; if(l>.7){ l=.17+(1-l)*.55; s=s*.5; } else if(s<.2) l=.3; else return null; }
    const [R,G,B]=hsl2rgb(h,s,l);return `rgb(${R}, ${G}, ${B})`}
  const kindOf=p=>/^background|^box-shadow/.test(p)?'bg':/^border|^outline/.test(p)?'bd':(p==='color'||p==='fill'||p==='stroke'||p==='caret-color'||p==='text-decoration-color')?'fg':null;
  function darkenStyle(st){if(!st||!st.length)return;if(!ORIG.has(st))ORIG.set(st,st.cssText);
    if(/background(-color)?:\s*var\(--ink\)/.test(st.cssText)&&/(^|;)\s*color:\s*(rgb\(255, 255, 255\)|rgb\(233, 236, 242\))/.test(st.cssText))st.setProperty('color','var(--bg)');   // dark chips/buttons become light, so their text goes dark
    for(let i=0;i<st.length;i++){const p=st[i],k=kindOf(p);if(!k||p==='box-shadow')continue;const v=st.getPropertyValue(p);if(!v||v.includes('var('))continue;
      const nv=v.replace(/rgba?\((\d+),\s*(\d+),\s*(\d+)(,\s*[\d.]+)?\)/g,(m,r,g,b,a)=>{if(a&&parseFloat(a.slice(1))<.5)return m;const c=mapColour(k,+r,+g,+b);return c?(a?c.replace('rgb','rgba').replace(')',a+')'):c):m});
      if(nv!==v)st.setProperty(p,nv,st.getPropertyPriority(p))}}
  function walkRules(rules){for(const r of rules){if(r.style)darkenStyle(r.style);if(r.cssRules)walkRules(r.cssRules)}}
  function applyDark(){for(const sh of document.styleSheets){try{walkRules(sh.cssRules)}catch(e){}}
    document.querySelectorAll('[style]').forEach(el=>darkenStyle(el.style))}
  function restore(){ORIG.forEach((t,st)=>{st.cssText=t});ORIG.clear()}
  let mo=null;
  function set(t){document.documentElement.dataset.theme=t;try{localStorage.setItem(KEY,t)}catch(e){}
    const b=document.getElementById('themeBtn');if(b){b.innerHTML=t==='dark'?'☀︎':'☾';b.title=t==='dark'?'Switch to light mode':'Switch to dark mode'}
    if(t==='dark'){applyDark();if(!mo){mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'){if(!ORIG.has(m.target.style))darkenStyle(m.target.style)}else m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.hasAttribute('style'))darkenStyle(n.style);n.querySelectorAll&&n.querySelectorAll('[style]').forEach(el=>darkenStyle(el.style));if(n.tagName==='STYLE')applyDark()})}});
        mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']})}}
    else{if(mo){mo.disconnect();mo=null}restore()}}
  function boot(){const b=document.getElementById('themeBtn');if(b){b.style.fontSize='17px';b.onclick=()=>set(document.documentElement.dataset.theme==='dark'?'light':'dark')}set(get())}
  document.documentElement.dataset.theme=get();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));else setTimeout(boot,0);
  window.addEventListener('storage',e=>{if(e.key===KEY)set(get())});   // keep tabs and embedded pages in step
})();

/* ---- state filter that can hold more than one state; every page shares the same choice ---- */
window.HQST=(function(){const K='hq-states';
  const MAIN=['NSW','VIC','QLD'];
  const norm=a=>[...new Set(a.map(v=>MAIN.includes(v)?v:'Other'))];   /* WA, NT, … and old 'OTHER' all count as Other */
  const get=()=>{try{return norm(JSON.parse(localStorage.getItem(K)||'[]'))}catch(e){return []}};
  const save=a=>{try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}};
  return {get,save,
    toggle(v){let a=get();if(!v)a=[];else a=a.includes(v)?a.filter(x=>x!==v):[...a,v];save(a);return a},
    label(a,none){return a.length?a.join(' + '):(none||'all states')},
    LIST:['','NSW','VIC','QLD','Other'],
    is(v,st){return v==='Other'?!MAIN.includes(st):st===v},          /* does a job in state st belong to button v */
    ok(a,st){return !a.length||a.some(v=>v==='Other'?!MAIN.includes(st):st===v)}}})();

/* ---- message templates set by admins (Admin › Automations), used by Group Check ---- */
window.HQTPL=(function(){const K='hq-templates';
  const DEF={
    tsLead:'Hi {first_name}, here is the timesheet for {job} ({date}, {start}–{finish}). Please fill in everyone’s start, finish and break times and send it back when the job finishes. Thanks!',
    tsGroup:'Hi team 👋 Please send your timesheet for {job} ({date}): your start time, finish time and breaks. Reply here with a photo of the signed timesheet when you finish. Thanks!'};
  const all=()=>{try{return Object.assign({},DEF,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){return Object.assign({},DEF)}};
  return {DEF,all,get:k=>all()[k],
    set(k,v){try{const o=JSON.parse(localStorage.getItem(K)||'{}');o[k]=v;localStorage.setItem(K,JSON.stringify(o))}catch(e){}},
    reset(k){try{const o=JSON.parse(localStorage.getItem(K)||'{}');delete o[k];localStorage.setItem(K,JSON.stringify(o))}catch(e){}},
    fill(t,v){return t.replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:m)}}})();
