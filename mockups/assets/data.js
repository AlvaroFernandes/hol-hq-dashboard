// Mockup data. Pages show {{key}} placeholders; the values come from here.
// This file has SAMPLE (made-up) data and is the one on GitHub.
// Real data goes in assets/data.local.js (same keys) — kept on this computer only.
window.HQ = {
  names: {}, clients: [],
  load(d) { Object.assign(this.names, d.names || {}); if (d.clients) this.clients = d.clients; },
  fill(s, js) {
    return s.replace(/\{\{(\w+)\}\}/g, (m, k) => {
      if (!(k in HQ.names)) return m;
      const v = HQ.names[k];
      return js ? v.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/`/g, '\\`') : v;
    });
  },
  boot() {
    // 1. names in the page text and attributes
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) if (n.parentNode.nodeName !== 'SCRIPT' && n.nodeValue.includes('{{')) n.nodeValue = HQ.fill(n.nodeValue);
    document.querySelectorAll('*').forEach(el => {
      for (const a of el.attributes) if (a.value.includes('{{')) a.value = HQ.fill(a.value, a.name.startsWith('on'));
    });
    document.title = HQ.fill(document.title);
    // 2. lists
    document.querySelectorAll('datalist[data-hq="clients"]').forEach(dl => {
      HQ.clients.forEach(c => { const o = document.createElement('option'); o.value = c; dl.appendChild(o); });
    });
    // 3. the page's own scripts, with the names filled in
    document.querySelectorAll('script[type="text/hq"]').forEach(s => {
      const r = document.createElement('script'); r.textContent = HQ.fill(s.textContent, true); s.replaceWith(r);
    });
  }
};

HQ.load({
  names: {
    "client_brightside": "Brightside Displays",
    "client_brightside_short": "Brightside",
    "client_valuemart": "Value Mart",
    "client_crowdline": "Crowdline",
    "client_expoworks": "ExpoWorks",
    "client_ridgeway": "Ridgeway Contracting",
    "code_ridgeway_sun": "RWC-SUN",
    "client_summit": "Summit Stand Events",
    "client_inkwell": "Inkwell Group",
    "client_eyecatch": "Eyecatch",
    "client_expolink": "Expolink",
    "client_pxg": "PXG",
    "client_northwind": "Northwind",
    "site_pharmacy": "Pharmacy Plus Sunbury",
    "site_auto": "Auto Penrith",
    "site_grandstore": "Grand Store",
    "event_tennis": "Tennis Open",
    "site_bathline": "Bathline",
    "brand_aurora": "Aurora",
    "brand_luxe": "Luxe Lingerie",
    "staff_ella": "Ella Hart",
    "staff_ella_short": "Ella H.",
    "staff_ella_first": "Ella",
    "staff_grace": "Grace Lin",
    "staff_grace_short": "Grace L.",
    "staff_grace_first": "Grace",
    "staff_noah": "Noah Bell",
    "staff_ruby": "Ruby Stone",
    "staff_tom": "Tom Hale",
    "me_first": "Sam"
  },
  clients: [
    "Apex Exhibits",
    "Bluegum Events",
    "Brightside Displays",
    "Coastal Hire",
    "Crowdline",
    "Delta Fitouts",
    "Ember Studios",
    "ExpoWorks",
    "Expolink",
    "Eyecatch",
    "Foundry Displays",
    "Harbour Expo Services",
    "Inkwell Group",
    "Ironbark Builds",
    "Juniper Retail",
    "Keystone Shopfitters",
    "Lumen Stands",
    "Maple Creative",
    "Northwind",
    "Nova Event Group",
    "Orbit Displays",
    "PXG",
    "Pacific Stagecraft",
    "Quarry Fitouts",
    "Redline Exhibits",
    "Ridgeway Contracting",
    "Saltwater Events",
    "Summit Stand Events",
    "Tidewater Hire",
    "Value Mart"
  ]
});

// On this computer, also load the real data (missing on GitHub, so samples stay)
if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:')
  document.write('<script src="assets/data.local.js?v=' + Date.now() + '"><\/script>');
document.addEventListener('DOMContentLoaded', () => HQ.boot());
