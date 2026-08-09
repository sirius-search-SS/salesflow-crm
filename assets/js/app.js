/* ==========================================================================
   SalesFlow CRM — application
   Zero dependencies. Hash router, in-memory store, hand-built SVG charts.
   ========================================================================== */
(function () {
'use strict';

/* --------------------------------------------------------------- ICONS -- */
const P = {
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10V20h13V10"/><path d="M9.5 20v-6h5v6"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.4 6-5.4s6 2.1 6 5.4"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6"/><path d="M18 14.9c2 .7 3.4 2.4 3.4 5.1"/>',
  building:'<rect x="4" y="3" width="10" height="18" rx="1.5"/><path d="M14 9h5a1.5 1.5 0 0 1 1.5 1.5V21"/><path d="M7 7h4M7 11h4M7 15h4M17 13h1M17 17h1"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M3 12h18"/>',
  columns:'<rect x="3" y="4" width="5" height="16" rx="1.4"/><rect x="9.5" y="4" width="5" height="11" rx="1.4"/><rect x="16" y="4" width="5" height="14" rx="1.4"/>',
  check2:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m8 12 2.6 2.6L16 9.4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  chart:'<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="12" width="3" height="5" rx="1"/><rect x="12" y="8" width="3" height="9" rx="1"/><rect x="17" y="10" width="3" height="7" rx="1"/>',
  bell:'<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6"/><path d="M10.5 19a2 2 0 0 0 3 0"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 14.5a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.4 1z"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.6-3.6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  filter:'<path d="M4 5h16l-6.2 7.3V19l-3.6-2v-4.7z"/>',
  chevD:'<path d="m6 9 6 6 6-6"/>',
  chevL:'<path d="m15 6-6 6 6 6"/>',
  chevR:'<path d="m9 6 6 6-6 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5"/>',
  more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  download:'<path d="M12 4v11"/><path d="m8 11.5 4 4 4-4"/><path d="M4 19h16"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  phone:'<path d="M6 3.5h3l1.6 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.7 2 2 0 0 1 6 3.5z"/>',
  pin:'<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  up:'<path d="M6 15.5 12 9l6 6.5"/>',
  down:'<path d="M6 8.5 12 15l6-6.5"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
  trash:'<path d="M4 7h16M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7"/><path d="M6.5 7 7.4 20h9.2L17.5 7"/>',
  arrowUR:'<path d="M8 16 16 8"/><path d="M9.5 8H16v6.5"/>',
  spark:'<path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z"/><path d="M18.5 16.5 19.2 18.6 21.3 19.3 19.2 20 18.5 22 17.8 20 15.8 19.3 17.8 18.6z"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.2"/>',
  dollar:'<path d="M12 3v18"/><path d="M16.5 7.2A4 4 0 0 0 13 5.5h-1.6a3.2 3.2 0 0 0 0 6.4h1.2a3.2 3.2 0 0 1 0 6.4H11a4 4 0 0 1-3.5-1.8"/>',
  activity:'<path d="M3 12h4l2.5-7 5 14L17 12h4"/>',
  alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10v4"/><circle cx="12" cy="17" r=".8" fill="#000" stroke="none"/>',
  user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c0-3.8 3.3-6.2 7.5-6.2s7.5 2.4 7.5 6.2"/>',
  shield:'<path d="M12 3.5 19 6v6c0 4.2-2.9 7.4-7 8.5-4.1-1.1-7-4.3-7-8.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  palette:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.4-1.3-1.7-1.3-2.9 0-.8.7-1.5 1.6-1.5h1.6A4.6 4.6 0 0 0 20.5 9c-.6-3.2-4.2-5.5-8.5-5.5z"/><circle cx="8" cy="10" r="1.1" fill="#000" stroke="none"/><circle cx="12" cy="7.6" r="1.1" fill="#000" stroke="none"/><circle cx="15.8" cy="10" r="1.1" fill="#000" stroke="none"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-13.7-5.2L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 13.7 5.2L20 16"/><path d="M20 20v-4h-4"/>',
  inbox:'<path d="M3 13h5l1.5 3h5l1.5-3h5"/><path d="M5.4 5h13.2l2.4 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"/>',
  file:'<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z"/><path d="M14 3.5V8.5h5"/>',
  grip:'<circle cx="9" cy="7" r="1.2" fill="#000" stroke="none"/><circle cx="15" cy="7" r="1.2" fill="#000" stroke="none"/><circle cx="9" cy="12" r="1.2" fill="#000" stroke="none"/><circle cx="15" cy="12" r="1.2" fill="#000" stroke="none"/><circle cx="9" cy="17" r="1.2" fill="#000" stroke="none"/><circle cx="15" cy="17" r="1.2" fill="#000" stroke="none"/>'
};

function svgURL(inner){
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>" + inner + "</svg>";
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, "%27") + '")';
}
const ICON_CACHE = {};
function iconURL(name){
  if (!ICON_CACHE[name]) ICON_CACHE[name] = svgURL(P[name] || P.home);
  return ICON_CACHE[name];
}
function icon(name, extra){
  const u = iconURL(name);
  return '<span class="i ' + (extra || '') + '" aria-hidden="true" style="-webkit-mask-image:' + u + ';mask-image:' + u + '"></span>';
}

/* --------------------------------------------------------------- STATE -- */
const NAV = [
  { id:'dashboard',     label:'Dashboard',     icon:'home'      },
  { id:'leads',         label:'Leads',         icon:'users',    count:() => store.leads.length },
  { id:'customers',     label:'Customers',     icon:'building'  },
  { id:'deals',         label:'Deals',         icon:'briefcase' },
  { id:'pipeline',      label:'Pipeline',      icon:'columns'   },
  { id:'tasks',         label:'Tasks',         icon:'check2',   count:() => store.tasks.filter(t => !t.done).length },
  { id:'calendar',      label:'Calendar',      icon:'calendar'  },
  { id:'reports',       label:'Reports',       icon:'chart'     },
  { id:'notifications', label:'Notifications', icon:'bell',     count:() => store.notifications.filter(n => !n.read).length },
  { id:'settings',      label:'Settings',      icon:'settings'  }
];

const store = {
  leads: LEADS.slice(),
  customers: CUSTOMERS.slice(),
  deals: DEALS.slice(),
  tasks: TASKS.slice(),
  events: EVENTS.slice(),
  notifications: NOTIFICATIONS.slice(),
  toggles: { emailDigest:true, dealAlerts:true, taskReminders:true, weeklyReport:false, twoFactor:true, compactRows:false }
};

const ui = {
  route:'dashboard',
  params:{},
  theme:'dark',
  selected:new Set(),
  sort:{ key:'createdAt', dir:'desc' },
  page:1,
  perPage:8,
  taskFilter:'open',
  calView:'month',
  calMonth:7,           // August
  calYear:2026,
  settingsTab:'profile',
  paletteIndex:0,
  booted:false
};

const TODAY = '2026-08-06';

/* ------------------------------------------------------------- HELPERS -- */
const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const moneyK = n => n >= 1000 ? '$' + (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k' : '$' + n;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
const member = n => TEAM.find(t => t.name === n) || { initials: initials(n || '?'), name: n };
const stageColor = s => (STAGES.find(x => x.id === s) || {}).color || '#94A3B8';

function fmtDate(iso){
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
}
function relDate(iso){
  const diff = Math.round((new Date(iso) - new Date(TODAY)) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff < 0 && diff > -7) return Math.abs(diff) + 'd ago';
  return fmtDate(iso);
}
function statusChip(s){
  const map = { New:'info', Contacted:'warning', Qualified:'success', Active:'success', Trial:'info', 'At risk':'danger', Won:'success', Lost:'danger' };
  return '<span class="chip chip--' + (map[s] || '') + '">' + esc(s) + '</span>';
}

/* ---------------------------------------------------------------- CSV --- */
function exportCSV(filename, rows){
  const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
  toast('Export ready', filename + ' downloaded', 'ok');
}

/* -------------------------------------------------------------- TOASTS -- */
function toast(title, body, kind){
  const wrap = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (kind === 'info' ? ' toast--info' : kind === 'warn' ? ' toast--warn' : '');
  el.innerHTML = '<span class="toast__icon">' + icon(kind === 'warn' ? 'alert' : kind === 'info' ? 'activity' : 'check') + '</span>' +
                 '<span class="toast__text"><strong>' + esc(title) + '</strong>' + (body ? '<small>' + esc(body) + '</small>' : '') + '</span>';
  wrap.appendChild(el);
  setTimeout(() => { el.classList.add('is-out'); setTimeout(() => el.remove(), 220); }, 3200);
}

/* ==========================================================================
   CHARTS
   ========================================================================== */
function areaChart(data, opts){
  const o = Object.assign({ w:760, h:260, pad:{ t:16, r:16, b:28, l:48 }, key:'revenue', xKey:'month' }, opts || {});
  const iw = o.w - o.pad.l - o.pad.r, ih = o.h - o.pad.t - o.pad.b;
  const max = Math.max.apply(null, data.map(d => d[o.key])) * 1.12;
  const x = i => o.pad.l + (iw / (data.length - 1)) * i;
  const y = v => o.pad.t + ih - (v / max) * ih;

  let grid = '', axisY = '';
  for (let i = 0; i <= 4; i++){
    const gy = o.pad.t + (ih / 4) * i;
    grid += '<line x1="' + o.pad.l + '" y1="' + gy + '" x2="' + (o.w - o.pad.r) + '" y2="' + gy + '"/>';
    axisY += '<text class="chart-axis" x="' + (o.pad.l - 10) + '" y="' + (gy + 4) + '" text-anchor="end">' + moneyK(max - (max / 4) * i) + '</text>';
  }
  const pts = data.map((d, i) => x(i) + ',' + y(d[o.key]));
  const line = 'M' + pts.join(' L');
  const area = line + ' L' + x(data.length - 1) + ',' + (o.pad.t + ih) + ' L' + o.pad.l + ',' + (o.pad.t + ih) + ' Z';
  const dots = data.map((d, i) => '<circle class="chart-dot" cx="' + x(i) + '" cy="' + y(d[o.key]) + '" r="3.5"><title>' + d[o.xKey] + ': ' + money(d[o.key]) + '</title></circle>').join('');
  const axisX = data.map((d, i) => '<text class="chart-axis" x="' + x(i) + '" y="' + (o.h - 6) + '" text-anchor="middle">' + d[o.xKey] + '</text>').join('');

  return '<svg class="chart-figure" viewBox="0 0 ' + o.w + ' ' + o.h + '" role="img" aria-label="Revenue trend chart">' +
    '<defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="var(--primary)" stop-opacity=".34"/>' +
    '<stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/></linearGradient></defs>' +
    '<g class="chart-grid">' + grid + '</g>' + axisY +
    '<path d="' + area + '" fill="url(#gArea)"/><path class="chart-line" d="' + line + '"/>' + dots + axisX + '</svg>';
}

function barChart(data, opts){
  const o = Object.assign({ w:760, h:260, pad:{ t:16, r:16, b:30, l:56 }, key:'value', xKey:'stage', color:null }, opts || {});
  const iw = o.w - o.pad.l - o.pad.r, ih = o.h - o.pad.t - o.pad.b;
  const max = Math.max.apply(null, data.map(d => d[o.key])) * 1.15;
  const slot = iw / data.length, bw = Math.min(56, slot * 0.55);

  let grid = '', axisY = '';
  for (let i = 0; i <= 4; i++){
    const gy = o.pad.t + (ih / 4) * i;
    grid += '<line x1="' + o.pad.l + '" y1="' + gy + '" x2="' + (o.w - o.pad.r) + '" y2="' + gy + '"/>';
    axisY += '<text class="chart-axis" x="' + (o.pad.l - 10) + '" y="' + (gy + 4) + '" text-anchor="end">' + moneyK(max - (max / 4) * i) + '</text>';
  }
  const bars = data.map((d, i) => {
    const h = (d[o.key] / max) * ih;
    const bx = o.pad.l + slot * i + (slot - bw) / 2;
    const by = o.pad.t + ih - h;
    const c = o.color ? o.color(d, i) : 'var(--primary)';
    return '<rect class="bar" x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + Math.max(h, 2) + '" rx="7" fill="' + c + '">' +
           '<title>' + d[o.xKey] + ': ' + money(d[o.key]) + '</title></rect>' +
           '<text class="chart-axis" x="' + (bx + bw / 2) + '" y="' + (by - 7) + '" text-anchor="middle" fill="var(--text)" font-weight="600">' + moneyK(d[o.key]) + '</text>';
  }).join('');
  const axisX = data.map((d, i) => '<text class="chart-axis" x="' + (o.pad.l + slot * i + slot / 2) + '" y="' + (o.h - 8) + '" text-anchor="middle">' + d[o.xKey] + '</text>').join('');

  return '<svg class="chart-figure" viewBox="0 0 ' + o.w + ' ' + o.h + '" role="img" aria-label="Bar chart">' +
    '<g class="chart-grid">' + grid + '</g>' + axisY + bars + axisX + '</svg>';
}

function donutChart(data){
  const total = data.reduce((s, d) => s + d.leads, 0);
  const R = 62, r = 42, cx = 80, cy = 80;
  let a0 = -Math.PI / 2, arcs = '';
  data.forEach(d => {
    const a1 = a0 + (d.leads / total) * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const p = (rad, ang) => [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
    const [x1, y1] = p(R, a0), [x2, y2] = p(R, a1), [x3, y3] = p(r, a1), [x4, y4] = p(r, a0);
    arcs += '<path d="M' + x1 + ' ' + y1 + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2 +
            ' L' + x3 + ' ' + y3 + ' A' + r + ' ' + r + ' 0 ' + large + ' 0 ' + x4 + ' ' + y4 + ' Z" fill="' + d.color + '" class="bar">' +
            '<title>' + d.source + ': ' + d.leads + ' leads</title></path>';
    a0 = a1;
  });
  const legend = data.map(d =>
    '<li class="legend__item"><span class="legend__swatch" style="background:' + d.color + '"></span>' +
    esc(d.source) + '<span class="legend__value">' + d.leads + ' · ' + Math.round(d.leads / total * 100) + '%</span></li>').join('');

  return '<div class="donut-wrap">' +
    '<svg viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="Lead sources donut chart">' + arcs +
    '<text x="80" y="76" text-anchor="middle" fill="var(--text)" font-size="24" font-weight="700" font-family="Inter">' + total + '</text>' +
    '<text x="80" y="94" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="Inter">new leads</text></svg>' +
    '<ul class="legend" style="flex:1;flex-direction:column;gap:10px;min-width:190px">' + legend + '</ul></div>';
}

function hBarChart(data){
  const max = Math.max.apply(null, data.map(d => d.quota));
  return '<ul class="stack" style="gap:16px">' + data.map(d => {
    const pct = Math.round(d.revenue / d.quota * 100);
    return '<li><div class="row" style="margin-bottom:8px">' +
      '<span class="avatar avatar--xs">' + initials(d.name) + '</span>' +
      '<strong style="font-size:13px">' + esc(d.name) + '</strong>' +
      '<span class="spacer"></span>' +
      '<span class="mono-num" style="font-weight:600">' + money(d.revenue) + '</span>' +
      '<span class="caption">/ ' + moneyK(d.quota) + '</span></div>' +
      '<div style="height:9px;border-radius:9px;background:var(--card-2);overflow:hidden">' +
      '<div style="height:100%;width:' + (d.revenue / max * 100) + '%;border-radius:9px;background:linear-gradient(90deg,var(--primary),#8AB0FF)"></div></div>' +
      '<div class="caption" style="margin-top:6px">' + pct + '% of quota</div></li>';
  }).join('') + '</ul>';
}

/* ==========================================================================
   SHARED FRAGMENTS
   ========================================================================== */
function pageHeader(title, sub, actions){
  return '<header class="page-header"><div class="page-header__text">' +
    '<h1 class="page-title">' + esc(title) + '</h1>' +
    (sub ? '<p class="page-sub">' + esc(sub) + '</p>' : '') +
    '</div>' + (actions ? '<div class="page-header__actions">' + actions + '</div>' : '') + '</header>';
}

function kpiCard(o){
  const dirCls = o.dir === 'down' ? 'down' : o.dir === 'flat' ? 'flat' : 'up';
  const arrow = o.dir === 'down' ? icon('down') : o.dir === 'flat' ? icon('clock') : icon('up');
  return '<article class="card kpi"><div class="kpi__top">' +
    '<span class="kpi__icon">' + icon(o.icon) + '</span>' +
    '<span class="kpi__delta kpi__delta--' + dirCls + '">' + arrow + esc(o.delta) + '</span></div>' +
    '<p class="kpi__label">' + esc(o.label) + '</p>' +
    '<p class="kpi__value" data-count="' + o.raw + '" data-prefix="' + (o.prefix || '') + '" data-suffix="' + (o.suffix || '') + '">' + esc(o.value) + '</p>' +
    '<p class="kpi__foot">' + esc(o.foot) + '</p></article>';
}

function emptyState(title, body, actionLabel, action){
  return '<div class="empty"><span class="empty__icon">' + icon('inbox') + '</span>' +
    '<h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' +
    (actionLabel ? '<button class="btn btn--primary btn--sm" data-action="' + action + '" style="margin-top:8px">' + esc(actionLabel) + '</button>' : '') + '</div>';
}

function chartCard(title, sub, body, badge){
  return '<section class="card"><div class="chart-head"><div>' +
    '<h2 class="section-title">' + esc(title) + '</h2><p class="caption">' + esc(sub) + '</p></div>' +
    (badge ? '<span class="chip chip--plain">' + esc(badge) + '</span>' : '') + '</div>' + body + '</section>';
}

/* ==========================================================================
   PAGE: DASHBOARD
   ========================================================================== */
function viewDashboard(){
  const open = store.deals.filter(d => ['New','Contacted','Qualified','Proposal','Negotiation'].includes(d.stage));
  const won  = store.deals.filter(d => d.stage === 'Won');
  const openValue = open.reduce((s, d) => s + d.value, 0);
  const wonValue  = won.reduce((s, d) => s + d.value, 0);
  const dueToday  = store.tasks.filter(t => !t.done);

  const kpis =
    kpiCard({ icon:'users', delta:'+18%', dir:'up', label:'New Leads', value:String(store.leads.length), raw:store.leads.length, foot:'24 added this week' }) +
    kpiCard({ icon:'briefcase', delta:'+12%', dir:'up', label:'Active Deals', value:moneyK(openValue), raw:openValue, prefix:'$', foot:open.length + ' open opportunities' }) +
    kpiCard({ icon:'dollar', delta:'+7%', dir:'up', label:'Closed Deals', value:moneyK(wonValue), raw:wonValue, prefix:'$', foot:won.length + ' won this month' }) +
    kpiCard({ icon:'check2', delta:'Due today', dir:'flat', label:'Tasks', value:String(dueToday.length), raw:dueToday.length, foot:dueToday.filter(t => t.priority === 'High').length + ' high priority' });

  const recent = store.leads.slice(0, 5).map(l =>
    '<tr data-action="openLead" data-id="' + l.id + '" style="cursor:pointer">' +
    '<td data-label="Lead"><div class="cell-main"><span class="avatar avatar--xs">' + initials(l.name) + '</span>' +
      '<span class="cell-main__text"><strong>' + esc(l.name) + '</strong><small>' + esc(l.company) + '</small></span></div></td>' +
    '<td data-label="Source"><span class="chip chip--plain">' + esc(l.source) + '</span></td>' +
    '<td data-label="Status">' + statusChip(l.status) + '</td>' +
    '<td data-label="Value" class="mono-num">' + money(l.value) + '</td>' +
    '<td data-label="Created" class="muted">' + relDate(l.createdAt) + '</td></tr>').join('');

  const tasksList = dueToday.slice(0, 5).map(t =>
    '<li class="task"><input class="checkbox" type="checkbox" data-action="toggleTask" data-id="' + t.id + '" aria-label="Complete ' + esc(t.title) + '">' +
    '<span class="task__text"><span class="task__title">' + esc(t.title) + '</span>' +
    '<span class="task__sub">' + esc(t.related) + ' · ' + esc(t.due) + '</span></span>' +
    '<span class="chip chip--' + (t.priority === 'High' ? 'danger' : t.priority === 'Medium' ? 'warning' : 'success') + '">' + t.priority + '</span></li>').join('');

  const timeline = store.customers[0].timeline.map(t =>
    '<li class="tl-item" data-kind="' + t.kind + '"><div class="tl-head"><span class="tl-title">' + esc(t.title) + '</span>' +
    '<span class="tl-time">' + esc(t.time) + '</span></div><p class="tl-body">' + esc(t.body) + '</p></li>').join('');

  return pageHeader('Dashboard', 'Thursday, 6 August 2026 — here is where the quarter stands.',
      '<button class="btn btn--sm" data-action="exportPipeline">' + icon('download') + ' Export</button>' +
      '<button class="btn btn--primary btn--sm" data-action="newLead">' + icon('plus') + ' New lead</button>') +
    '<div class="grid grid--4">' + kpis + '</div>' +
    '<div class="split">' +
      chartCard('Revenue trend', 'Monthly recurring revenue and closed deals for the last 12 months.', areaChart(CHARTS.revenue, {}), 'Last 12 months') +
      chartCard('Lead sources', 'Where new opportunities come from.', donutChart(CHARTS.sources)) +
    '</div>' +
    '<div class="split">' +
      chartCard('Pipeline value', 'Total pipeline value grouped by sales stage.', barChart(CHARTS.pipeline, { color:d => stageColor(d.stage) })) +
      '<section class="card"><div class="chart-head"><div><h2 class="section-title">AI insight</h2>' +
        '<p class="caption">Generated from this week\'s activity.</p></div><span class="kpi__icon">' + icon('spark') + '</span></div>' +
        '<p style="font-size:15px;line-height:1.6">Deals in the <strong>Negotiation</strong> stage close at <strong>78%</strong>. ' +
        'Three deals worth <strong>' + money(60000) + '</strong> have had no contact in 5 days — XYZ Ltd. is the highest-value follow-up today.</p>' +
        '<div class="row" style="margin-top:18px;gap:8px"><button class="btn btn--primary btn--sm" data-goto="pipeline">Open pipeline</button>' +
        '<button class="btn btn--sm" data-goto="tasks">Review tasks</button></div></section>' +
    '</div>' +
    '<div class="split">' +
      '<section class="card card--flush"><div class="toolbar"><h2 class="section-title">Recent leads</h2><span class="spacer"></span>' +
        '<button class="btn btn--ghost btn--sm" data-goto="leads">View all ' + icon('arrowUR') + '</button></div>' +
        '<div class="table-wrap"><table class="responsive-table"><thead><tr><th scope="col">Lead</th><th scope="col">Source</th>' +
        '<th scope="col">Status</th><th scope="col">Value</th><th scope="col">Created</th></tr></thead><tbody>' + recent + '</tbody></table></div></section>' +
      '<section class="card card--flush"><div class="toolbar"><h2 class="section-title">Today\'s tasks</h2><span class="spacer"></span>' +
        '<button class="btn btn--ghost btn--sm" data-goto="tasks">All tasks ' + icon('arrowUR') + '</button></div>' +
        '<ul>' + tasksList + '</ul></section>' +
    '</div>' +
    '<section class="card"><div class="chart-head"><div><h2 class="section-title">Activity timeline</h2>' +
      '<p class="caption">Everything happening on ABC Company.</p></div><span class="chip chip--success">Live</span></div>' +
      '<ul class="timeline">' + timeline + '</ul></section>';
}

/* ==========================================================================
   PAGE: LEADS
   ========================================================================== */
function filteredLeads(){
  const q  = (ui.params.q || '').toLowerCase();
  const st = ui.params.status || 'all';
  const src= ui.params.source || 'all';
  const own= ui.params.owner  || 'all';
  let rows = store.leads.filter(l =>
    (!q || (l.name + l.company + l.email).toLowerCase().includes(q)) &&
    (st === 'all'  || l.status.toLowerCase() === st.toLowerCase()) &&
    (src === 'all' || l.source.toLowerCase() === src.toLowerCase()) &&
    (own === 'all' || l.owner === own));
  const k = ui.sort.key, dir = ui.sort.dir === 'asc' ? 1 : -1;
  rows.sort((a, b) => (typeof a[k] === 'number' ? a[k] - b[k] : String(a[k]).localeCompare(String(b[k]))) * dir);
  return rows;
}

function viewLeads(){
  const rows = filteredLeads();
  const pages = Math.max(1, Math.ceil(rows.length / ui.perPage));
  if (ui.page > pages) ui.page = pages;
  const slice = rows.slice((ui.page - 1) * ui.perPage, ui.page * ui.perPage);
  const allChecked = slice.length > 0 && slice.every(l => ui.selected.has(l.id));

  const opt = (list, cur) => list.map(v =>
    '<option value="' + v.toLowerCase() + '"' + (String(cur).toLowerCase() === v.toLowerCase() ? ' selected' : '') + '>' + v + '</option>').join('');

  const sortBtn = (key, label) =>
    '<button data-action="sort" data-key="' + key + '">' + label +
    (ui.sort.key === key ? icon(ui.sort.dir === 'asc' ? 'up' : 'down') : '') + '</button>';

  const body = slice.map(l =>
    '<tr>' +
    '<td data-label=""><input class="checkbox" type="checkbox" data-action="selectRow" data-id="' + l.id + '"' +
      (ui.selected.has(l.id) ? ' checked' : '') + ' aria-label="Select ' + esc(l.name) + '"></td>' +
    '<td data-label="Lead"><div class="cell-main"><span class="avatar avatar--xs">' + initials(l.name) + '</span>' +
      '<span class="cell-main__text"><strong>' + esc(l.name) + '</strong><small>' + esc(l.company) + '</small></span></div></td>' +
    '<td data-label="Source"><span class="chip chip--plain">' + esc(l.source) + '</span></td>' +
    '<td data-label="Status">' + statusChip(l.status) + '</td>' +
    '<td data-label="Value" class="mono-num">' + money(l.value) + '</td>' +
    '<td data-label="Owner"><div class="cell-main"><span class="avatar avatar--xs">' + member(l.owner).initials + '</span>' +
      '<span>' + esc(l.owner.split(' ')[0]) + '</span></div></td>' +
    '<td data-label="Created" class="muted">' + fmtDate(l.createdAt) + '</td>' +
    '<td data-label=""><div class="row-actions">' +
      '<button class="icon-btn" style="width:32px;height:32px;--mask:' + iconURL('arrowUR') + '" data-action="openLead" data-id="' + l.id + '" aria-label="Open ' + esc(l.name) + '"></button>' +
      '<button class="icon-btn" style="width:32px;height:32px;--mask:' + iconURL('trash') + '" data-action="deleteLead" data-id="' + l.id + '" aria-label="Delete ' + esc(l.name) + '"></button>' +
    '</div></td></tr>').join('');

  const table = rows.length === 0
    ? emptyState('No leads match those filters', 'Try clearing the search or switching the status filter back to “All”.', 'Clear filters', 'clearFilters')
    : '<div class="table-wrap"><table class="responsive-table"><thead><tr>' +
      '<th scope="col"><input class="checkbox" type="checkbox" data-action="selectAll"' + (allChecked ? ' checked' : '') + ' aria-label="Select all on this page"></th>' +
      '<th scope="col">' + sortBtn('name', 'Lead') + '</th><th scope="col">Source</th><th scope="col">Status</th>' +
      '<th scope="col">' + sortBtn('value', 'Value') + '</th><th scope="col">Owner</th>' +
      '<th scope="col">' + sortBtn('createdAt', 'Created') + '</th><th scope="col"><span class="caption">Actions</span></th>' +
      '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="table-foot"><span class="caption">Showing ' + ((ui.page - 1) * ui.perPage + 1) + '–' +
      Math.min(ui.page * ui.perPage, rows.length) + ' of ' + rows.length + ' leads</span>' + pager(pages) + '</div>';

  const bulk = ui.selected.size
    ? '<div class="bulkbar">' + ui.selected.size + ' selected' +
      '<span class="spacer"></span>' +
      '<button class="btn btn--sm" data-action="bulkQualify">Mark qualified</button>' +
      '<button class="btn btn--sm btn--danger" data-action="bulkDelete">Delete</button>' +
      '<button class="btn btn--ghost btn--sm" data-action="clearSelection">Clear</button></div>'
    : '';

  return pageHeader('Leads', 'Every inbound and outbound lead, with owner and status.',
      '<button class="btn btn--sm" data-action="exportLeads">' + icon('download') + ' Export CSV</button>' +
      '<button class="btn btn--primary btn--sm" data-action="newLead">' + icon('plus') + ' Add lead</button>') +
    '<section class="card card--flush">' +
      '<div class="toolbar">' +
        '<label class="search-input">' + icon('search') +
          '<input class="input" type="search" placeholder="Search leads by name, company or email" value="' + esc(ui.params.q || '') + '" data-action="search" aria-label="Search leads"></label>' +
        '<select class="select" data-action="filter" data-key="status" aria-label="Filter by status" style="width:auto"><option value="all">All statuses</option>' + opt(['New','Contacted','Qualified'], ui.params.status) + '</select>' +
        '<select class="select" data-action="filter" data-key="source" aria-label="Filter by source" style="width:auto"><option value="all">All sources</option>' + opt(['Website','LinkedIn','Facebook','Referral','Events'], ui.params.source) + '</select>' +
        '<select class="select" data-action="filterOwner" aria-label="Filter by owner" style="width:auto"><option value="all">All owners</option>' +
          TEAM.map(t => '<option value="' + t.name + '"' + (ui.params.owner === t.name ? ' selected' : '') + '>' + t.name + '</option>').join('') + '</select>' +
      '</div>' + bulk + table + '</section>';
}

function pager(pages){
  let html = '<div class="pager"><button data-action="page" data-page="' + (ui.page - 1) + '"' + (ui.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">‹</button>';
  for (let i = 1; i <= pages; i++)
    html += '<button data-action="page" data-page="' + i + '" aria-current="' + (i === ui.page) + '">' + i + '</button>';
  return html + '<button data-action="page" data-page="' + (ui.page + 1) + '"' + (ui.page === pages ? ' disabled' : '') + ' aria-label="Next page">›</button></div>';
}

/* ==========================================================================
   PAGE: CUSTOMERS
   ========================================================================== */
function viewCustomers(){
  const q = (ui.params.q || '').toLowerCase();
  const list = store.customers.filter(c => !q || (c.company + c.industry + c.location).toLowerCase().includes(q));

  const cards = list.map(c =>
    '<article class="card" data-action="openCustomer" data-id="' + c.id + '" style="cursor:pointer">' +
      '<div class="row"><span class="avatar">' + initials(c.company) + '</span>' +
        '<span class="cell-main__text"><strong style="font-size:15px">' + esc(c.company) + '</strong>' +
        '<small>' + esc(c.industry) + ' · ' + esc(c.location) + '</small></span>' +
        '<span class="spacer"></span>' + statusChip(c.status) + '</div>' +
      '<div class="grid grid--2" style="margin-top:18px;gap:12px">' +
        '<div><p class="caption">Total revenue</p><p style="font-size:19px;font-weight:700" class="mono-num">' + money(c.revenue) + '</p></div>' +
        '<div><p class="caption">Open deals</p><p style="font-size:19px;font-weight:700">' + c.openDeals + '</p></div>' +
      '</div>' +
      '<div class="row" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">' +
        '<span class="avatar avatar--xs">' + member(c.owner).initials + '</span>' +
        '<span class="caption">' + esc(c.owner) + '</span><span class="spacer"></span>' +
        '<span class="caption">' + esc(c.lastActivity) + '</span></div>' +
    '</article>').join('');

  return pageHeader('Customers', store.customers.length + ' accounts — ' + store.customers.filter(c => c.status === 'Active').length + ' active, ' + store.customers.filter(c => c.status === 'At risk').length + ' at risk.',
      '<button class="btn btn--sm" data-action="exportCustomers">' + icon('download') + ' Export CSV</button>') +
    '<section class="card card--flush"><div class="toolbar">' +
      '<label class="search-input">' + icon('search') +
      '<input class="input" type="search" placeholder="Search by company, industry or city" value="' + esc(ui.params.q || '') + '" data-action="search" aria-label="Search customers"></label>' +
      '<span class="chip chip--plain">' + list.length + ' shown</span></div></section>' +
    (list.length ? '<div class="grid grid--3">' + cards + '</div>'
                 : '<section class="card">' + emptyState('No customers found', 'No account matches that search. Try a company name or a city.', 'Clear search', 'clearFilters') + '</section>');
}

function customerDrawer(id){
  const c = store.customers.find(x => x.id === id);
  if (!c) return;
  const deals = store.deals.filter(d => d.company === c.company);
  openDrawer(c.company,
    '<div class="row"><span class="avatar" style="width:52px;height:52px;font-size:16px">' + initials(c.company) + '</span>' +
      '<span class="cell-main__text"><strong style="font-size:17px">' + esc(c.company) + '</strong>' +
      '<small>' + esc(c.industry) + ' · ' + esc(c.location) + '</small></span>' +
      '<span class="spacer"></span>' + statusChip(c.status) + '</div>' +
    '<div class="row row--wrap" style="gap:8px">' +
      '<a class="chip chip--plain" href="mailto:' + esc(c.email) + '">' + icon('mail') + ' ' + esc(c.email) + '</a>' +
      '<span class="chip chip--plain">' + icon('phone') + ' ' + esc(c.phone) + '</span></div>' +
    '<div class="grid grid--2" style="gap:12px">' +
      infoTile('Customer since', c.since) + infoTile('Account owner', c.owner) +
      infoTile('Open deals', c.openDeals + ' opportunities') + infoTile('Last activity', c.lastActivity) +
    '</div>' +
    '<div class="grid grid--2" style="gap:12px">' +
      '<div class="card" style="padding:16px"><p class="caption">Total revenue</p>' +
        '<p style="font-size:24px;font-weight:700" class="mono-num">' + money(c.revenue) + '</p>' +
        '<p class="kpi__delta kpi__delta--' + (c.growth < 0 ? 'down' : 'up') + '">' + (c.growth >= 0 ? '+' : '') + c.growth + '% YoY</p></div>' +
      '<div class="card" style="padding:16px"><p class="caption">Invoices paid</p>' +
        '<p style="font-size:24px;font-weight:700">' + c.invoices + '</p><p class="caption">On time</p></div>' +
    '</div>' +
    '<div><p class="field__label" style="margin-bottom:6px">Notes</p><p class="muted">' + esc(c.notes) + '</p></div>' +
    (deals.length ? '<div><p class="field__label" style="margin-bottom:8px">Open deals</p>' + deals.map(d =>
      '<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)">' +
      '<span class="chip chip--plain" style="background:' + stageColor(d.stage) + '22;color:' + stageColor(d.stage) + '">' + d.stage + '</span>' +
      '<span class="spacer"></span><strong class="mono-num">' + money(d.value) + '</strong></div>').join('') + '</div>' : '') +
    '<div><p class="field__label" style="margin-bottom:12px">Activity timeline</p><ul class="timeline">' +
      c.timeline.map(t => '<li class="tl-item" data-kind="' + t.kind + '"><div class="tl-head"><span class="tl-title">' + esc(t.title) + '</span>' +
      '<span class="tl-time">' + esc(t.time) + '</span></div><p class="tl-body">' + esc(t.body) + '</p></li>').join('') + '</ul></div>'
  );
}

function infoTile(label, value){
  return '<div><p class="caption">' + esc(label) + '</p><p style="font-weight:600;margin-top:2px">' + esc(value) + '</p></div>';
}

/* ==========================================================================
   PAGE: DEALS
   ========================================================================== */
function viewDeals(){
  const q = (ui.params.q || '').toLowerCase();
  const st = ui.params.stage || 'all';
  const list = store.deals.filter(d =>
    (!q || (d.company + d.contact).toLowerCase().includes(q)) &&
    (st === 'all' || d.stage.toLowerCase() === st.toLowerCase()));

  const total = list.reduce((s, d) => s + d.value, 0);
  const weighted = list.reduce((s, d) => s + d.value * d.probability / 100, 0);

  const body = list.map(d =>
    '<tr data-action="openDeal" data-id="' + d.id + '" style="cursor:pointer">' +
    '<td data-label="Company"><div class="cell-main"><span class="avatar avatar--xs">' + initials(d.company) + '</span>' +
      '<span class="cell-main__text"><strong>' + esc(d.company) + '</strong><small>' + esc(d.contact) + '</small></span></div></td>' +
    '<td data-label="Value" class="mono-num" style="font-weight:600">' + money(d.value) + '</td>' +
    '<td data-label="Stage"><span class="chip chip--plain" style="background:' + stageColor(d.stage) + '22;color:' + stageColor(d.stage) + '">' + d.stage + '</span></td>' +
    '<td data-label="Probability"><div class="row" style="gap:8px;min-width:110px">' +
      '<div style="flex:1;height:6px;border-radius:6px;background:var(--card-2);overflow:hidden">' +
      '<div style="height:100%;width:' + d.probability + '%;background:var(--primary)"></div></div>' +
      '<span class="caption mono-num">' + d.probability + '%</span></div></td>' +
    '<td data-label="Close date" class="muted">' + fmtDate(d.closeDate) + '</td>' +
    '<td data-label="Owner"><div class="cell-main"><span class="avatar avatar--xs">' + member(d.owner).initials + '</span>' +
      '<span>' + esc(d.owner.split(' ')[0]) + '</span></div></td></tr>').join('');

  return pageHeader('Deals', list.length + ' deals worth ' + money(total) + ' — ' + money(weighted) + ' weighted.',
      '<button class="btn btn--sm" data-action="exportDeals">' + icon('download') + ' Export CSV</button>' +
      '<button class="btn btn--primary btn--sm" data-goto="pipeline">' + icon('columns') + ' Open pipeline</button>') +
    '<div class="grid grid--4">' +
      kpiCard({ icon:'briefcase', delta:'+12%', dir:'up', label:'Total pipeline', value:moneyK(total), raw:total, prefix:'$', foot:list.length + ' deals' }) +
      kpiCard({ icon:'target', delta:'+5%', dir:'up', label:'Weighted forecast', value:moneyK(weighted), raw:Math.round(weighted), prefix:'$', foot:'Probability adjusted' }) +
      kpiCard({ icon:'dollar', delta:'+7%', dir:'up', label:'Average deal size', value:moneyK(total / (list.length || 1)), raw:Math.round(total / (list.length || 1)), prefix:'$', foot:'Across all stages' }) +
      kpiCard({ icon:'clock', delta:'-3 days', dir:'up', label:'Avg. sales cycle', value:'28', raw:28, suffix:' days', foot:'First contact to close' }) +
    '</div>' +
    '<section class="card card--flush"><div class="toolbar">' +
      '<label class="search-input">' + icon('search') +
      '<input class="input" type="search" placeholder="Search deals by company or contact" value="' + esc(ui.params.q || '') + '" data-action="search" aria-label="Search deals"></label>' +
      '<select class="select" data-action="filter" data-key="stage" aria-label="Filter by stage" style="width:auto"><option value="all">All stages</option>' +
        STAGES.map(s => '<option value="' + s.id.toLowerCase() + '"' + (String(ui.params.stage).toLowerCase() === s.id.toLowerCase() ? ' selected' : '') + '>' + s.id + '</option>').join('') + '</select></div>' +
      (list.length ? '<div class="table-wrap"><table class="responsive-table"><thead><tr><th scope="col">Company</th><th scope="col">Value</th>' +
        '<th scope="col">Stage</th><th scope="col">Probability</th><th scope="col">Close date</th><th scope="col">Owner</th></tr></thead>' +
        '<tbody>' + body + '</tbody></table></div>'
        : emptyState('No deals in this view', 'Nothing matches the current stage or search. Reset the filters to see the full pipeline.', 'Reset filters', 'clearFilters')) +
    '</section>';
}

function dealDrawer(id){
  const d = store.deals.find(x => x.id === id);
  if (!d) return;
  openDrawer(d.company,
    '<div class="row"><span class="avatar" style="width:52px;height:52px;font-size:16px">' + initials(d.company) + '</span>' +
      '<span class="cell-main__text"><strong style="font-size:17px">' + esc(d.company) + '</strong><small>' + esc(d.contact) + ' · ' + d.id + '</small></span></div>' +
    '<div class="card" style="padding:18px"><p class="caption">Deal value</p>' +
      '<p style="font-size:30px;font-weight:700;letter-spacing:-.02em" class="mono-num">' + money(d.value) + '</p>' +
      '<div class="row" style="margin-top:10px;gap:8px"><span class="chip chip--plain" style="background:' + stageColor(d.stage) + '22;color:' + stageColor(d.stage) + '">' + d.stage + '</span>' +
      '<span class="chip chip--' + (d.priority === 'high' ? 'danger' : d.priority === 'medium' ? 'warning' : 'success') + '">' + d.priority + ' priority</span></div></div>' +
    '<div class="grid grid--2" style="gap:12px">' + infoTile('Probability', d.probability + '%') + infoTile('Expected close', fmtDate(d.closeDate)) +
      infoTile('Owner', d.owner) + infoTile('Source', d.source) + '</div>' +
    '<label class="field"><span class="field__label">Change stage</span>' +
      '<select class="select" data-action="changeStage" data-id="' + d.id + '">' +
      STAGES.map(s => '<option value="' + s.id + '"' + (s.id === d.stage ? ' selected' : '') + '>' + s.id + '</option>').join('') + '</select></label>' +
    '<div><p class="field__label" style="margin-bottom:6px">Notes</p><p class="muted">' + esc(d.notes) + '</p></div>' +
    '<div><p class="field__label" style="margin-bottom:8px">Attachments</p>' +
      '<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)">' + icon('file') +
      '<span>' + esc(d.company.split(' ')[0]) + '-proposal-v3.pdf</span><span class="spacer"></span><span class="caption">1.2 MB</span></div>' +
      '<div class="row" style="padding:10px 0">' + icon('file') + '<span>pricing-comparison.xlsx</span>' +
      '<span class="spacer"></span><span class="caption">318 KB</span></div></div>' +
    '<div><p class="field__label" style="margin-bottom:12px">Activity feed (' + d.activities + ')</p><ul class="timeline">' +
      '<li class="tl-item"><div class="tl-head"><span class="tl-title">Stage set to ' + d.stage + '</span><span class="tl-time">Today</span></div>' +
      '<p class="tl-body">Updated by ' + esc(d.owner) + '</p></li>' +
      '<li class="tl-item" data-kind="success"><div class="tl-head"><span class="tl-title">Call completed</span><span class="tl-time">Yesterday</span></div>' +
      '<p class="tl-body">Spoke with ' + esc(d.contact) + ' about scope and timeline</p></li>' +
      '<li class="tl-item" data-kind="warning"><div class="tl-head"><span class="tl-title">Proposal sent</span><span class="tl-time">Aug 4</span></div>' +
      '<p class="tl-body">Version 3 shared with the buying committee</p></li></ul></div>' +
    '<button class="btn btn--primary btn--block" data-action="closeDrawer">Done</button>'
  );
}

/* ==========================================================================
   PAGE: PIPELINE (Kanban)
   ========================================================================== */
function viewPipeline(){
  const cols = STAGES.map(s => {
    const items = store.deals.filter(d => d.stage === s.id);
    const total = items.reduce((a, d) => a + d.value, 0);
    const cards = items.map(d =>
      '<article class="deal-card" draggable="true" data-deal="' + d.id + '" data-action="openDeal" data-id="' + d.id + '" tabindex="0" aria-label="' + esc(d.company) + ', ' + money(d.value) + ', ' + d.stage + '">' +
        '<span class="prio prio--' + d.priority + '" aria-hidden="true"></span>' +
        '<div class="deal-card__body"><div class="deal-card__top">' +
          '<div><p class="deal-card__company">' + esc(d.company) + '</p>' +
          '<p class="deal-card__meta">' + esc(d.source) + ' · ' + esc(d.owner.split(' ')[0]) + '</p></div>' +
          '<span class="avatar avatar--xs">' + member(d.owner).initials + '</span></div>' +
          '<p class="deal-card__value mono-num">' + money(d.value) + '</p>' +
          '<div class="deal-card__foot"><span class="deal-card__stat">' + icon('clock') + relDate(d.closeDate) + '</span>' +
          '<span class="deal-card__stat">' + icon('activity') + d.activities + '</span>' +
          '<span class="spacer"></span><span class="deal-card__stat mono-num">' + d.probability + '%</span></div></div>' +
      '</article>').join('');

    return '<section class="column" data-stage="' + s.id + '" aria-label="' + s.id + ' stage">' +
      '<header class="column__head"><span class="column__dot" style="background:' + s.color + '"></span>' +
      '<span class="column__name">' + s.id + '</span><span class="column__count">' + items.length + '</span>' +
      '<span class="column__total mono-num">' + moneyK(total) + '</span></header>' +
      '<div class="column__body">' + (cards || '<p class="caption" style="text-align:center;padding:22px 0">Drop a deal here</p>') + '</div></section>';
  }).join('');

  const openTotal = store.deals.filter(d => !['Won','Lost'].includes(d.stage)).reduce((a, d) => a + d.value, 0);

  return pageHeader('Sales pipeline', 'Drag a deal between columns to move it through the funnel. ' + money(openTotal) + ' currently open.',
      '<button class="btn btn--sm" data-action="exportPipeline">' + icon('download') + ' Export CSV</button>' +
      '<button class="btn btn--primary btn--sm" data-action="newLead">' + icon('plus') + ' New deal</button>') +
    '<div class="board" id="board">' + cols + '</div>';
}

/* ==========================================================================
   PAGE: TASKS
   ========================================================================== */
function viewTasks(){
  const f = ui.taskFilter;
  const list = store.tasks.filter(t => f === 'all' ? true : f === 'done' ? t.done : !t.done);
  const items = list.map(t =>
    '<li class="task' + (t.done ? ' is-done' : '') + '">' +
      '<input class="checkbox" type="checkbox" data-action="toggleTask" data-id="' + t.id + '"' + (t.done ? ' checked' : '') +
      ' aria-label="Complete ' + esc(t.title) + '">' +
      '<span class="task__text"><span class="task__title">' + esc(t.title) + '</span>' +
      '<span class="task__sub">' + esc(t.related) + ' · ' + esc(t.due) + ' · ' + esc(t.owner) + '</span></span>' +
      '<span class="chip chip--' + (t.priority === 'High' ? 'danger' : t.priority === 'Medium' ? 'warning' : 'success') + '">' + t.priority + '</span>' +
      '<button class="icon-btn" style="width:32px;height:32px;--mask:' + iconURL('trash') + '" data-action="deleteTask" data-id="' + t.id + '" aria-label="Delete task"></button>' +
    '</li>').join('');

  const tabBtn = (id, label) => '<button class="tab" role="tab" aria-selected="' + (f === id) + '" data-action="taskFilter" data-filter="' + id + '">' + label + '</button>';

  return pageHeader('Tasks', store.tasks.filter(t => !t.done).length + ' open · ' + store.tasks.filter(t => t.done).length + ' completed.',
      '<button class="btn btn--primary btn--sm" data-action="newTask">' + icon('plus') + ' Add task</button>') +
    '<section class="card card--flush">' +
      '<div class="toolbar" style="padding-bottom:0;border-bottom:0"><div class="tabs" role="tablist" aria-label="Task filter">' +
        tabBtn('open', 'Open') + tabBtn('done', 'Completed') + tabBtn('all', 'All') + '</div></div>' +
      (list.length ? '<ul>' + items + '</ul>' : emptyState('Nothing here', f === 'done' ? 'No tasks completed yet — check the Open tab.' : 'You are all caught up. Add a task to plan your next follow-up.', 'Add task', 'newTask')) +
    '</section>';
}

/* ==========================================================================
   PAGE: CALENDAR
   ========================================================================== */
const EV_CLASS = { meeting:'ev--meeting', call:'ev--call', followup:'ev--followup', deadline:'ev--deadline' };

function viewCalendar(){
  const monthName = new Date(ui.calYear, ui.calMonth, 1).toLocaleDateString('en-US', { month:'long', year:'numeric' });
  const viewBtn = (id, label) => '<button class="btn btn--sm' + (ui.calView === id ? ' btn--primary' : '') + '" data-action="calView" data-view="' + id + '">' + label + '</button>';

  let body;
  if (ui.calView === 'agenda') body = agendaView();
  else if (ui.calView === 'week') body = weekView();
  else body = monthView();

  return pageHeader('Calendar', 'Meetings, calls, follow-ups and deadlines across the team.',
      '<button class="btn btn--primary btn--sm" data-action="newEvent">' + icon('plus') + ' New event</button>') +
    '<section class="card">' +
      '<div class="cal-head">' +
        '<button class="icon-btn" style="--mask:' + iconURL('chevL') + '" data-action="calPrev" aria-label="Previous month"></button>' +
        '<button class="icon-btn" style="--mask:' + iconURL('chevR') + '" data-action="calNext" aria-label="Next month"></button>' +
        '<h2 class="section-title" style="margin-left:6px">' + monthName + '</h2>' +
        '<span class="spacer"></span>' + viewBtn('month', 'Month') + viewBtn('week', 'Week') + viewBtn('agenda', 'Agenda') +
      '</div>' + body +
      '<ul class="legend">' +
        '<li class="legend__item"><span class="legend__swatch" style="background:var(--primary)"></span>Meeting</li>' +
        '<li class="legend__item"><span class="legend__swatch" style="background:var(--success)"></span>Call</li>' +
        '<li class="legend__item"><span class="legend__swatch" style="background:var(--warning)"></span>Follow-up</li>' +
        '<li class="legend__item"><span class="legend__swatch" style="background:var(--danger)"></span>Deadline</li></ul>' +
    '</section>';
}

function monthView(){
  const first = new Date(ui.calYear, ui.calMonth, 1);
  const startDow = (first.getDay() + 6) % 7;               // Monday-first
  const daysInMonth = new Date(ui.calYear, ui.calMonth + 1, 0).getDate();
  const prevDays = new Date(ui.calYear, ui.calMonth, 0).getDate();
  const dows = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => '<div class="cal-dow">' + d + '</div>').join('');

  let cells = '';
  for (let i = 0; i < 42; i++){
    const n = i - startDow + 1;
    const out = n < 1 || n > daysInMonth;
    const dayNum = out ? (n < 1 ? prevDays + n : n - daysInMonth) : n;
    const iso = out ? '' : ui.calYear + '-' + String(ui.calMonth + 1).padStart(2, '0') + '-' + String(n).padStart(2, '0');
    const evs = iso ? store.events.filter(e => e.date === iso) : [];
    const shown = evs.slice(0, 3).map(e =>
      '<button class="cal-event ' + EV_CLASS[e.type] + '" data-action="openEvent" data-id="' + e.id + '">' + e.time.replace(':00', '') + ' ' + esc(e.title) + '</button>').join('');
    cells += '<div class="cal-cell' + (out ? ' is-out' : '') + (iso === TODAY ? ' is-today' : '') + '">' +
      '<span class="cal-date">' + dayNum + '</span>' + shown +
      (evs.length > 3 ? '<span class="caption">+' + (evs.length - 3) + ' more</span>' : '') + '</div>';
  }
  return '<div class="cal-grid">' + dows + cells + '</div>';
}

function weekView(){
  const base = new Date(TODAY + 'T00:00:00');
  const monday = new Date(base); monday.setDate(base.getDate() - ((base.getDay() + 6) % 7));
  let out = '<div class="cal-grid" style="grid-template-columns:repeat(7,1fr)">';
  const days = [];
  for (let i = 0; i < 7; i++){
    const d = new Date(monday); d.setDate(monday.getDate() + i);
    const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    days.push({ iso, label: d.toLocaleDateString('en-US', { weekday:'short', day:'numeric' }) });
  }
  out += days.map(d => '<div class="cal-dow">' + d.label + '</div>').join('');
  out += days.map(d => {
    const evs = store.events.filter(e => e.date === d.iso);
    return '<div class="cal-cell' + (d.iso === TODAY ? ' is-today' : '') + '" style="min-height:220px">' +
      (evs.length ? evs.map(e => '<button class="cal-event ' + EV_CLASS[e.type] + '" data-action="openEvent" data-id="' + e.id + '">' + e.time + ' — ' + esc(e.title) + '</button>').join('')
                  : '<span class="caption">No events</span>') + '</div>';
  }).join('');
  return out + '</div>';
}

function agendaView(){
  const upcoming = store.events.filter(e => e.date >= TODAY).sort((a, b) => a.date.localeCompare(b.date));
  if (!upcoming.length) return emptyState('Nothing scheduled', 'Your calendar is clear from here on. Add an event to fill it.', 'New event', 'newEvent');
  const groups = {};
  upcoming.forEach(e => { (groups[e.date] = groups[e.date] || []).push(e); });
  return '<div style="border:1px solid var(--line);border-radius:var(--r);overflow:hidden">' +
    Object.keys(groups).map(date =>
      '<div class="agenda-day"><div class="row" style="margin-bottom:10px">' +
        '<strong>' + fmtDate(date) + '</strong><span class="chip chip--plain">' + relDate(date) + '</span></div>' +
        groups[date].map(e =>
          '<button class="row" data-action="openEvent" data-id="' + e.id + '" style="width:100%;background:none;border:0;padding:8px 0;cursor:pointer;text-align:left">' +
          '<span class="cal-event ' + EV_CLASS[e.type] + '" style="width:auto;flex:none">' + e.type + '</span>' +
          '<span style="font-weight:500">' + esc(e.title) + '</span><span class="spacer"></span>' +
          '<span class="caption">' + e.time + ' · ' + esc(e.owner.split(' ')[0]) + '</span></button>').join('') +
      '</div>').join('') + '</div>';
}

/* ==========================================================================
   PAGE: REPORTS
   ========================================================================== */
function viewReports(){
  const won = store.deals.filter(d => d.stage === 'Won');
  const wonValue = won.reduce((s, d) => s + d.value, 0);
  const teamRows = CHARTS.team.map(t =>
    '<tr><td data-label="Rep"><div class="cell-main"><span class="avatar avatar--xs">' + initials(t.name) + '</span><strong>' + t.name + '</strong></div></td>' +
    '<td data-label="Closed" class="mono-num">' + money(t.revenue) + '</td>' +
    '<td data-label="Quota" class="mono-num muted">' + money(t.quota) + '</td>' +
    '<td data-label="Attainment"><span class="chip chip--' + (t.revenue / t.quota >= 0.85 ? 'success' : t.revenue / t.quota >= 0.7 ? 'warning' : 'danger') + '">' +
      Math.round(t.revenue / t.quota * 100) + '%</span></td></tr>').join('');

  return pageHeader('Reports', 'Performance for August 2026, compared with the previous quarter.',
      '<button class="btn btn--sm" data-action="exportReport">' + icon('download') + ' Export CSV</button>' +
      '<button class="btn btn--sm" data-action="printReport">' + icon('file') + ' Print / PDF</button>') +
    '<div class="grid grid--4">' +
      kpiCard({ icon:'dollar', delta:'+14%', dir:'up', label:'Revenue', value:moneyK(wonValue), raw:wonValue, prefix:'$', foot:'Closed-won this month' }) +
      kpiCard({ icon:'target', delta:'+3%', dir:'up', label:'Conversion', value:'24%', raw:24, suffix:'%', foot:'Lead to customer' }) +
      kpiCard({ icon:'briefcase', delta:'+2', dir:'up', label:'Won deals', value:String(won.length), raw:won.length, foot:'Across 4 reps' }) +
      kpiCard({ icon:'activity', delta:'QoQ', dir:'flat', label:'Growth', value:'32%', raw:32, suffix:'%', foot:'Quarter over quarter' }) +
    '</div>' +
    '<div class="split">' +
      chartCard('Revenue trend', 'Monthly recurring revenue for the last 12 months.', areaChart(CHARTS.revenue, {}), '2026') +
      chartCard('Team performance', 'Revenue closed by salesperson this month.', hBarChart(CHARTS.team)) +
    '</div>' +
    '<div class="split">' +
      chartCard('Pipeline by stage', 'Total pipeline value grouped by sales stage.', barChart(CHARTS.pipeline, { color:d => stageColor(d.stage) })) +
      chartCard('Lead sources', 'Distribution of new leads by acquisition channel.', donutChart(CHARTS.sources)) +
    '</div>' +
    '<section class="card card--flush"><div class="toolbar"><h2 class="section-title">Quota attainment</h2>' +
      '<span class="spacer"></span><span class="chip chip--plain">August 2026</span></div>' +
      '<div class="table-wrap"><table class="responsive-table"><thead><tr><th scope="col">Rep</th><th scope="col">Closed</th>' +
      '<th scope="col">Quota</th><th scope="col">Attainment</th></tr></thead><tbody>' + teamRows + '</tbody></table></div></section>';
}

/* ==========================================================================
   PAGE: NOTIFICATIONS
   ========================================================================== */
function viewNotifications(){
  const map = {
    meeting:{ icon:'calendar', cls:'var(--primary)',  soft:'var(--primary-soft)' },
    won:    { icon:'check',    cls:'var(--success)',  soft:'var(--success-soft)' },
    lead:   { icon:'users',    cls:'var(--primary)',  soft:'var(--primary-soft)' },
    alert:  { icon:'alert',    cls:'var(--warning)',  soft:'var(--warning-soft)' }
  };
  const unread = store.notifications.filter(n => !n.read).length;
  const items = store.notifications.map(n => {
    const m = map[n.type] || map.lead;
    return '<li class="notif' + (n.read ? '' : ' is-unread') + '">' +
      '<span class="notif__icon" style="background:' + m.soft + ';color:' + m.cls + '">' + icon(m.icon) + '</span>' +
      '<span class="notif__text"><span class="notif__title">' + esc(n.title) + '</span>' +
      '<span class="notif__body">' + esc(n.body) + '</span></span>' +
      '<span class="caption">' + esc(n.time) + '</span>' +
      (n.read ? '' : '<button class="btn btn--ghost btn--sm" data-action="markRead" data-id="' + n.id + '">Mark read</button>') + '</li>';
  }).join('');

  return pageHeader('Notifications', unread + ' unread of ' + store.notifications.length + ' total.',
      '<button class="btn btn--sm" data-action="markAllRead">' + icon('check') + ' Mark all read</button>') +
    '<section class="card card--flush">' + (store.notifications.length ? '<ul>' + items + '</ul>' :
      emptyState('Inbox zero', 'No notifications right now. New leads, won deals and overdue tasks will appear here.')) + '</section>';
}

/* ==========================================================================
   PAGE: SETTINGS
   ========================================================================== */
function viewSettings(){
  const tabs = [['profile','Profile'],['team','Team'],['permissions','Permissions'],['notifications','Notifications'],['appearance','Appearance'],['security','Security']];
  const tabBar = '<div class="tabs" role="tablist" aria-label="Settings sections">' + tabs.map(([id, label]) =>
    '<button class="tab" role="tab" aria-selected="' + (ui.settingsTab === id) + '" data-action="settingsTab" data-tab="' + id + '">' + label + '</button>').join('') + '</div>';

  const sw = (key, label, desc) =>
    '<div class="setting-row"><span class="setting-row__text"><strong>' + label + '</strong>' +
    '<p class="caption">' + desc + '</p></span>' +
    '<button class="switch" role="switch" aria-checked="' + !!store.toggles[key] + '" data-action="toggle" data-key="' + key + '" aria-label="' + label + '"></button></div>';

  let panel = '';
  if (ui.settingsTab === 'profile'){
    panel = '<div class="row" style="gap:16px;margin-bottom:20px"><span class="avatar" style="width:64px;height:64px;font-size:20px">SJ</span>' +
      '<div><strong style="font-size:16px">Sarah Johnson</strong><p class="caption">Sales Manager · sarah@salesflow.io</p></div>' +
      '<span class="spacer"></span><button class="btn btn--sm">Change photo</button></div>' +
      '<div class="grid grid--2">' +
        field('Full name', 'input', 'Sarah Johnson') + field('Job title', 'input', 'Sales Manager') +
        field('Email', 'input', 'sarah@salesflow.io') + field('Phone', 'input', '+66 2 123 4567') +
        field('Time zone', 'select', ['Asia/Bangkok (GMT+7)','Asia/Singapore (GMT+8)','Europe/London (GMT+1)']) +
        field('Language', 'select', ['English','ภาษาไทย','日本語']) +
      '</div><div class="row" style="margin-top:20px;justify-content:flex-end;gap:8px">' +
      '<button class="btn btn--sm">Cancel</button><button class="btn btn--primary btn--sm" data-action="saveSettings">Save changes</button></div>';
  } else if (ui.settingsTab === 'team'){
    panel = '<div class="table-wrap"><table class="responsive-table"><thead><tr><th scope="col">Member</th><th scope="col">Role</th>' +
      '<th scope="col">Email</th><th scope="col">Status</th></tr></thead><tbody>' +
      TEAM.map(t => '<tr><td data-label="Member"><div class="cell-main"><span class="avatar avatar--xs">' + t.initials + '</span><strong>' + t.name + '</strong></div></td>' +
        '<td data-label="Role">' + t.role + '</td><td data-label="Email" class="muted">' + t.email + '</td>' +
        '<td data-label="Status"><span class="chip chip--success">Active</span></td></tr>').join('') +
      '</tbody></table></div><button class="btn btn--primary btn--sm" style="margin-top:18px" data-action="inviteMember">' + icon('plus') + ' Invite member</button>';
  } else if (ui.settingsTab === 'permissions'){
    panel = ['Sales Manager — full access to all records and reports',
             'Account Executive — own and shared deals, no billing access',
             'SDR — leads and tasks only',
             'Read-only — dashboards and reports, no editing']
      .map(r => '<div class="setting-row"><span class="setting-row__text"><strong>' + r.split(' — ')[0] + '</strong>' +
        '<p class="caption">' + r.split(' — ')[1] + '</p></span><button class="btn btn--sm">Edit role</button></div>').join('');
  } else if (ui.settingsTab === 'notifications'){
    panel = sw('emailDigest', 'Daily email digest', 'A summary of new leads and deal movement, sent at 8:00 AM.') +
            sw('dealAlerts', 'Deal stage alerts', 'Get notified the moment a deal moves stage.') +
            sw('taskReminders', 'Task reminders', 'A nudge 30 minutes before each task is due.') +
            sw('weeklyReport', 'Weekly performance report', 'Team quota attainment, sent every Monday.');
  } else if (ui.settingsTab === 'appearance'){
    panel = '<div class="setting-row"><span class="setting-row__text"><strong>Theme</strong>' +
      '<p class="caption">Currently using the ' + ui.theme + ' theme.</p></span>' +
      '<div class="row" style="gap:8px"><button class="btn btn--sm' + (ui.theme === 'dark' ? ' btn--primary' : '') + '" data-action="setTheme" data-theme="dark">' + icon('moon') + ' Dark</button>' +
      '<button class="btn btn--sm' + (ui.theme === 'light' ? ' btn--primary' : '') + '" data-action="setTheme" data-theme="light">' + icon('sun') + ' Light</button></div></div>' +
      sw('compactRows', 'Compact table rows', 'Fit more records on screen by reducing row height.') +
      '<div class="setting-row"><span class="setting-row__text"><strong>Accent colour</strong>' +
      '<p class="caption">Used for primary actions and highlights.</p></span>' +
      '<div class="row" style="gap:8px">' + ['#5B8CFF','#8B5CF6','#22C55E','#F59E0B','#EF4444'].map(c =>
        '<button class="icon-btn" data-action="setAccent" data-color="' + c + '" aria-label="Accent ' + c + '" style="background:' + c + ';border-color:' + c + '"></button>').join('') + '</div></div>';
  } else {
    panel = sw('twoFactor', 'Two-factor authentication', 'Require a one-time code from your authenticator app at sign-in.') +
      '<div class="setting-row"><span class="setting-row__text"><strong>Password</strong>' +
      '<p class="caption">Last changed 3 months ago.</p></span><button class="btn btn--sm">Change password</button></div>' +
      '<div class="setting-row"><span class="setting-row__text"><strong>Active sessions</strong>' +
      '<p class="caption">Chrome on macOS · Bangkok · current session</p></span><button class="btn btn--sm btn--danger">Sign out others</button></div>';
  }

  return pageHeader('Settings', 'Manage your profile, team and workspace preferences.') +
    '<section class="card"><div style="margin:-24px -24px 24px">' + tabBar + '</div>' + panel + '</section>';
}

function field(label, type, value){
  if (type === 'select')
    return '<label class="field"><span class="field__label">' + label + '</span><select class="select">' +
      value.map(v => '<option>' + v + '</option>').join('') + '</select></label>';
  return '<label class="field"><span class="field__label">' + label + '</span>' +
    '<input class="input" value="' + esc(value) + '"></label>';
}

/* ==========================================================================
   OVERLAYS
   ========================================================================== */
let lastFocus = null;

function trapFocus(container){
  const f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', container);
  if (!f.length) return;
  f[0].focus();
  container.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  });
}

function openModal(title, body, foot){
  lastFocus = document.activeElement;
  $('#modal').innerHTML =
    '<div class="modal__head"><h2 class="modal__title" id="modalTitle">' + esc(title) + '</h2>' +
    '<button class="icon-btn" style="--mask:' + iconURL('x') + '" data-close-modal aria-label="Close dialog"></button></div>' +
    '<div class="modal__body">' + body + '</div>' +
    (foot ? '<div class="modal__foot">' + foot + '</div>' : '');
  $('#modalRoot').hidden = false;
  trapFocus($('#modal'));
}
function closeModal(){ $('#modalRoot').hidden = true; $('#modal').innerHTML = ''; if (lastFocus) lastFocus.focus(); }

function openDrawer(title, body){
  lastFocus = document.activeElement;
  $('#drawer').innerHTML =
    '<div class="drawer__head"><h2 class="drawer__title" id="drawerTitle">' + esc(title) + '</h2>' +
    '<button class="icon-btn" style="--mask:' + iconURL('x') + '" data-close-drawer aria-label="Close panel"></button></div>' +
    '<div class="drawer__body">' + body + '</div>';
  $('#drawerRoot').hidden = false;
  trapFocus($('#drawer'));
}
function closeDrawer(){ $('#drawerRoot').hidden = true; $('#drawer').innerHTML = ''; if (lastFocus) lastFocus.focus(); }

/* --------------------------------------------------------- ADD LEAD ----- */
function leadForm(){
  const sel = (name, list) => '<label class="field"><span class="field__label">' + name + '</span><select class="select" id="f-' + name.toLowerCase() + '">' +
    list.map(v => '<option>' + v + '</option>').join('') + '</select></label>';
  openModal('Add new lead',
    '<div class="grid grid--2">' +
      '<label class="field"><span class="field__label">Full name *</span><input class="input" id="f-name" placeholder="e.g. John Smith" required></label>' +
      '<label class="field"><span class="field__label">Company *</span><input class="input" id="f-company" placeholder="e.g. ABC Company" required></label>' +
      '<label class="field"><span class="field__label">Email</span><input class="input" id="f-email" type="email" placeholder="name@company.com"></label>' +
      '<label class="field"><span class="field__label">Phone</span><input class="input" id="f-phone" placeholder="+66 2 000 0000"></label>' +
      sel('Source', ['Website','LinkedIn','Facebook','Referral','Events']) +
      sel('Owner', TEAM.map(t => t.name)) +
      '<label class="field"><span class="field__label">Estimated value (USD)</span><input class="input" id="f-value" type="number" value="5000" min="0"></label>' +
      sel('Status', ['New','Contacted','Qualified']) +
    '</div>' +
    '<label class="field"><span class="field__label">Notes</span><textarea class="textarea" id="f-notes" placeholder="What does this lead need?"></textarea></label>' +
    '<p class="caption" id="f-error" style="color:var(--danger)" hidden>Name and company are required.</p>',
    '<button class="btn btn--sm" data-close-modal>Cancel</button>' +
    '<button class="btn btn--primary btn--sm" data-action="saveLead">Create lead</button>');
}

function saveLead(){
  if (!$('#f-name')) return;
  const name = $('#f-name').value.trim(), company = $('#f-company').value.trim();
  if (!name || !company){ $('#f-error').hidden = false; $('#f-name').focus(); return; }
  const lead = {
    id: 'L-' + (1042 + store.leads.length),
    name, company,
    email: $('#f-email').value.trim() || name.toLowerCase().replace(/\s+/g, '.') + '@example.com',
    phone: $('#f-phone').value.trim() || '—',
    source: $('#f-source').value,
    status: $('#f-status').value,
    owner: $('#f-owner').value,
    createdAt: TODAY,
    value: Number($('#f-value').value) || 0
  };
  store.leads.unshift(lead);
  closeModal();
  toast('Lead created', name + ' at ' + company + ' added to your pipeline');
  go('leads');
}

function taskForm(){
  openModal('Add task',
    '<label class="field"><span class="field__label">Task *</span><input class="input" id="t-title" placeholder="e.g. Call John about the proposal"></label>' +
    '<div class="grid grid--2">' +
      '<label class="field"><span class="field__label">Priority</span><select class="select" id="t-priority"><option>High</option><option selected>Medium</option><option>Low</option></select></label>' +
      '<label class="field"><span class="field__label">Due</span><input class="input" id="t-due" placeholder="e.g. Tomorrow 3:00 PM" value="Tomorrow"></label>' +
      '<label class="field"><span class="field__label">Related to</span><input class="input" id="t-related" placeholder="Account or deal" value="Internal"></label>' +
      '<label class="field"><span class="field__label">Owner</span><select class="select" id="t-owner">' + TEAM.map(t => '<option>' + t.name + '</option>').join('') + '</select></label>' +
    '</div><p class="caption" id="t-error" style="color:var(--danger)" hidden>Give the task a name.</p>',
    '<button class="btn btn--sm" data-close-modal>Cancel</button>' +
    '<button class="btn btn--primary btn--sm" data-action="saveTask">Add task</button>');
}

function saveTask(){
  if (!$('#t-title')) return;
  const title = $('#t-title').value.trim();
  if (!title){ $('#t-error').hidden = false; $('#t-title').focus(); return; }
  store.tasks.unshift({
    id:'T-' + (store.tasks.length + 13), title,
    priority:$('#t-priority').value, due:$('#t-due').value || 'No date',
    related:$('#t-related').value || 'Internal', owner:$('#t-owner').value, done:false
  });
  closeModal(); toast('Task added', title); render();
}

function eventForm(){
  openModal('New event',
    '<label class="field"><span class="field__label">Title *</span><input class="input" id="e-title" placeholder="e.g. Proposal review with ABC"></label>' +
    '<div class="grid grid--2">' +
      '<label class="field"><span class="field__label">Type</span><select class="select" id="e-type"><option value="meeting">Meeting</option>' +
      '<option value="call">Call</option><option value="followup">Follow-up</option><option value="deadline">Deadline</option></select></label>' +
      '<label class="field"><span class="field__label">Date</span><input class="input" id="e-date" type="date" value="' + TODAY + '"></label>' +
      '<label class="field"><span class="field__label">Time</span><input class="input" id="e-time" value="10:00 AM"></label>' +
      '<label class="field"><span class="field__label">Owner</span><select class="select" id="e-owner">' + TEAM.map(t => '<option>' + t.name + '</option>').join('') + '</select></label>' +
    '</div><p class="caption" id="e-error" style="color:var(--danger)" hidden>Give the event a title.</p>',
    '<button class="btn btn--sm" data-close-modal>Cancel</button>' +
    '<button class="btn btn--primary btn--sm" data-action="saveEvent">Add event</button>');
}

function saveEvent(){
  if (!$('#e-title')) return;
  const title = $('#e-title').value.trim();
  if (!title){ $('#e-error').hidden = false; $('#e-title').focus(); return; }
  store.events.push({ id:'E-' + (store.events.length + 1), title, type:$('#e-type').value,
    date:$('#e-date').value, time:$('#e-time').value, owner:$('#e-owner').value });
  closeModal(); toast('Event added', title); render();
}

/* ==========================================================================
   COMMAND PALETTE
   ========================================================================== */
function paletteData(){
  return [].concat(
    NAV.map(n => ({ group:'Pages', label:n.label, hint:'Go to ' + n.label, run:() => go(n.id) })),
    [{ group:'Actions', label:'Add new lead', hint:'Create', run:leadForm },
     { group:'Actions', label:'Add task',     hint:'Create', run:taskForm },
     { group:'Actions', label:'New event',    hint:'Create', run:eventForm },
     { group:'Actions', label:'Toggle theme', hint:'Appearance', run:() => setTheme(ui.theme === 'dark' ? 'light' : 'dark') },
     { group:'Actions', label:'Export leads to CSV', hint:'Data', run:() => act.exportLeads() }],
    store.leads.slice(0, 40).map(l => ({ group:'Leads', label:l.name, hint:l.company, run:() => { go('leads'); setTimeout(() => leadDrawer(l.id), 60); } })),
    store.customers.map(c => ({ group:'Customers', label:c.company, hint:c.industry, run:() => { go('customers'); setTimeout(() => customerDrawer(c.id), 60); } })),
    store.deals.map(d => ({ group:'Deals', label:d.company + ' — ' + money(d.value), hint:d.stage, run:() => { go('deals'); setTimeout(() => dealDrawer(d.id), 60); } }))
  );
}
let paletteMatches = [];

function openPalette(){
  lastFocus = document.activeElement;
  $('#paletteRoot').hidden = false;
  $('#paletteInput').value = '';
  ui.paletteIndex = 0;
  renderPalette('');
  $('#paletteInput').focus();
}
function closePalette(){ $('#paletteRoot').hidden = true; if (lastFocus) lastFocus.focus(); }

function renderPalette(q){
  const term = q.toLowerCase().trim();
  paletteMatches = paletteData().filter(i => !term || (i.label + ' ' + i.hint).toLowerCase().includes(term)).slice(0, 24);
  if (ui.paletteIndex >= paletteMatches.length) ui.paletteIndex = 0;
  if (!paletteMatches.length){
    $('#paletteResults').innerHTML = '<p class="caption" style="padding:26px;text-align:center">No matches for “' + esc(q) + '”. Try a company, a person, or a page name.</p>';
    return;
  }
  let html = '', group = '';
  paletteMatches.forEach((m, i) => {
    if (m.group !== group){ group = m.group; html += '<p class="palette__group">' + group + '</p>'; }
    html += '<button class="palette__item" role="option" data-pi="' + i + '" aria-selected="' + (i === ui.paletteIndex) + '">' +
      icon(m.group === 'Pages' ? 'arrowUR' : m.group === 'Actions' ? 'spark' : 'search') +
      '<span>' + esc(m.label) + '</span><small>' + esc(m.hint) + '</small></button>';
  });
  $('#paletteResults').innerHTML = html;
}

function runPalette(i){
  const m = paletteMatches[i];
  if (!m) return;
  closePalette();
  m.run();
}

function leadDrawer(id){
  const l = store.leads.find(x => x.id === id);
  if (!l) return;
  openDrawer(l.name,
    '<div class="row"><span class="avatar" style="width:52px;height:52px;font-size:16px">' + initials(l.name) + '</span>' +
      '<span class="cell-main__text"><strong style="font-size:17px">' + esc(l.name) + '</strong><small>' + esc(l.company) + '</small></span>' +
      '<span class="spacer"></span>' + statusChip(l.status) + '</div>' +
    '<div class="row row--wrap" style="gap:8px">' +
      '<a class="chip chip--plain" href="mailto:' + esc(l.email) + '">' + icon('mail') + ' ' + esc(l.email) + '</a>' +
      '<span class="chip chip--plain">' + icon('phone') + ' ' + esc(l.phone) + '</span></div>' +
    '<div class="grid grid--2" style="gap:12px">' + infoTile('Source', l.source) + infoTile('Owner', l.owner) +
      infoTile('Estimated value', money(l.value)) + infoTile('Created', fmtDate(l.createdAt)) + '</div>' +
    '<label class="field"><span class="field__label">Move status</span>' +
      '<select class="select" data-action="changeLeadStatus" data-id="' + l.id + '">' +
      ['New','Contacted','Qualified'].map(s => '<option' + (s === l.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></label>' +
    '<div class="row" style="gap:8px"><button class="btn btn--primary btn--sm" data-action="closeDrawer">Done</button>' +
    '<button class="btn btn--sm btn--danger" data-action="deleteLead" data-id="' + l.id + '">Delete lead</button></div>');
}

/* ==========================================================================
   ACTIONS
   ========================================================================== */
const act = {
  newLead: leadForm,
  saveLead,
  newTask: taskForm,
  saveTask,
  newEvent: eventForm,
  saveEvent,
  closeDrawer,
  clearFilters(){ ui.params = {}; ui.page = 1; syncURL(); render(); },
  clearSelection(){ ui.selected.clear(); render(); },
  sort(el){
    const k = el.dataset.key;
    ui.sort = { key:k, dir: ui.sort.key === k && ui.sort.dir === 'desc' ? 'asc' : 'desc' };
    render();
  },
  page(el){ const p = Number(el.dataset.page); if (p >= 1){ ui.page = p; render(); } },
  selectRow(el){ el.checked ? ui.selected.add(el.dataset.id) : ui.selected.delete(el.dataset.id); render(); },
  selectAll(el){
    const rows = filteredLeads().slice((ui.page - 1) * ui.perPage, ui.page * ui.perPage);
    rows.forEach(l => el.checked ? ui.selected.add(l.id) : ui.selected.delete(l.id));
    render();
  },
  bulkQualify(){
    store.leads.forEach(l => { if (ui.selected.has(l.id)) l.status = 'Qualified'; });
    toast('Leads updated', ui.selected.size + ' leads marked qualified');
    ui.selected.clear(); render();
  },
  bulkDelete(){
    const n = ui.selected.size;
    store.leads = store.leads.filter(l => !ui.selected.has(l.id));
    ui.selected.clear();
    toast('Leads deleted', n + ' records removed', 'warn'); render();
  },
  deleteLead(el){
    const l = store.leads.find(x => x.id === el.dataset.id);
    store.leads = store.leads.filter(x => x.id !== el.dataset.id);
    closeDrawer();
    toast('Lead deleted', l ? l.name + ' removed' : '', 'warn'); render();
  },
  openLead(el){ leadDrawer(el.dataset.id); },
  openCustomer(el){ customerDrawer(el.dataset.id); },
  openDeal(el){ dealDrawer(el.dataset.id); },
  openEvent(el){
    const e = store.events.find(x => x.id === el.dataset.id);
    if (!e) return;
    openModal(e.title,
      '<div class="row" style="gap:8px"><span class="cal-event ' + EV_CLASS[e.type] + '" style="width:auto">' + e.type + '</span>' +
      '<span class="chip chip--plain">' + fmtDate(e.date) + '</span><span class="chip chip--plain">' + e.time + '</span></div>' +
      '<div class="grid grid--2" style="gap:12px">' + infoTile('Owner', e.owner) + infoTile('When', relDate(e.date) + ' at ' + e.time) + '</div>' +
      '<p class="muted">Calendar entries sync with deal close dates and task reminders, so moving a deal updates the schedule automatically.</p>',
      '<button class="btn btn--sm" data-close-modal>Close</button>' +
      '<button class="btn btn--primary btn--sm" data-close-modal>Join meeting</button>');
  },
  toggleTask(el){
    const t = store.tasks.find(x => x.id === el.dataset.id);
    if (!t) return;
    t.done = el.checked;
    toast(t.done ? 'Task completed' : 'Task reopened', t.title);
    render();
  },
  deleteTask(el){
    store.tasks = store.tasks.filter(t => t.id !== el.dataset.id);
    toast('Task deleted', '', 'warn'); render();
  },
  taskFilter(el){ ui.taskFilter = el.dataset.filter; render(); },
  changeStage(el){
    const d = store.deals.find(x => x.id === el.dataset.id);
    if (!d) return;
    d.stage = el.value;
    d.probability = { New:10, Contacted:25, Qualified:45, Proposal:60, Negotiation:78, Won:100, Lost:0 }[el.value];
    toast('Deal moved', d.company + ' → ' + el.value, 'info');
    render();
  },
  changeLeadStatus(el){
    const l = store.leads.find(x => x.id === el.dataset.id);
    if (!l) return;
    l.status = el.value;
    toast('Lead updated', l.name + ' → ' + el.value, 'info');
    render();
  },
  markRead(el){
    const n = store.notifications.find(x => x.id === el.dataset.id);
    if (n) n.read = true;
    render();
  },
  markAllRead(){ store.notifications.forEach(n => n.read = true); toast('All caught up', 'Notifications marked as read'); render(); },
  calPrev(){ ui.calMonth--; if (ui.calMonth < 0){ ui.calMonth = 11; ui.calYear--; } render(); },
  calNext(){ ui.calMonth++; if (ui.calMonth > 11){ ui.calMonth = 0; ui.calYear++; } render(); },
  calView(el){ ui.calView = el.dataset.view; render(); },
  settingsTab(el){ ui.settingsTab = el.dataset.tab; render(); },
  toggle(el){
    const k = el.dataset.key;
    store.toggles[k] = !store.toggles[k];
    el.setAttribute('aria-checked', String(store.toggles[k]));
    toast('Preference saved', el.getAttribute('aria-label') + ' ' + (store.toggles[k] ? 'on' : 'off'), 'info');
  },
  setTheme(el){ setTheme(el.dataset.theme); render(); },
  setAccent(el){
    document.documentElement.style.setProperty('--primary', el.dataset.color);
    document.documentElement.style.setProperty('--primary-soft', el.dataset.color + '24');
    toast('Accent updated', el.dataset.color, 'info');
  },
  saveSettings(){ toast('Profile saved', 'Your changes are live'); },
  inviteMember(){
    openModal('Invite a team member',
      '<label class="field"><span class="field__label">Work email</span><input class="input" type="email" placeholder="name@company.com"></label>' +
      '<label class="field"><span class="field__label">Role</span><select class="select">' +
      ['Sales Manager','Account Executive','SDR','Read-only'].map(r => '<option>' + r + '</option>').join('') + '</select></label>',
      '<button class="btn btn--sm" data-close-modal>Cancel</button>' +
      '<button class="btn btn--primary btn--sm" data-action="sendInvite">Send invite</button>');
  },
  sendInvite(){ closeModal(); toast('Invite sent', 'They will get an email in a moment'); },
  printReport(){ window.print(); },
  exportLeads(){
    exportCSV('salesflow-leads.csv', [['ID','Name','Company','Email','Phone','Source','Status','Owner','Value','Created']]
      .concat(filteredLeads().map(l => [l.id, l.name, l.company, l.email, l.phone, l.source, l.status, l.owner, l.value, l.createdAt])));
  },
  exportCustomers(){
    exportCSV('salesflow-customers.csv', [['ID','Company','Industry','Location','Status','Owner','Revenue','Open deals']]
      .concat(store.customers.map(c => [c.id, c.company, c.industry, c.location, c.status, c.owner, c.revenue, c.openDeals])));
  },
  exportDeals(){
    exportCSV('salesflow-deals.csv', [['ID','Company','Contact','Value','Stage','Probability','Owner','Close date']]
      .concat(store.deals.map(d => [d.id, d.company, d.contact, d.value, d.stage, d.probability, d.owner, d.closeDate])));
  },
  exportPipeline(){
    exportCSV('salesflow-pipeline.csv', [['Stage','Deals','Value']]
      .concat(STAGES.map(s => {
        const items = store.deals.filter(d => d.stage === s.id);
        return [s.id, items.length, items.reduce((a, d) => a + d.value, 0)];
      })));
  },
  exportReport(){
    exportCSV('salesflow-report-aug-2026.csv', [['Rep','Closed','Quota','Attainment %']]
      .concat(CHARTS.team.map(t => [t.name, t.revenue, t.quota, Math.round(t.revenue / t.quota * 100)])));
  }
};

/* ==========================================================================
   ROUTER + RENDER
   ========================================================================== */
const VIEWS = {
  dashboard: viewDashboard, leads: viewLeads, customers: viewCustomers, deals: viewDeals,
  pipeline: viewPipeline, tasks: viewTasks, calendar: viewCalendar, reports: viewReports,
  notifications: viewNotifications, settings: viewSettings
};

function parseHash(){
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  ui.route = VIEWS[path] ? path : 'dashboard';
  ui.params = {};
  if (qs) qs.split('&').forEach(p => {
    const [k, v] = p.split('=');
    if (k) ui.params[decodeURIComponent(k)] = decodeURIComponent(v || '');
  });
}
function syncURL(){
  const qs = Object.keys(ui.params).filter(k => ui.params[k] && ui.params[k] !== 'all')
    .map(k => encodeURIComponent(k) + '=' + encodeURIComponent(ui.params[k])).join('&');
  const next = '#/' + ui.route + (qs ? '?' + qs : '');
  if (location.hash !== next) history.replaceState(null, '', next);
}
function go(route){
  ui.route = route; ui.params = {}; ui.page = 1; ui.selected.clear();
  const target = '#/' + route;
  if (location.hash === target) render(); else location.hash = target;
  closeSidebar();
}

function renderNav(){
  $('#nav').innerHTML = '<p class="nav__label">Workspace</p>' + NAV.map((n, i) => {
    const c = n.count ? n.count() : null;
    return (i === 8 ? '<p class="nav__label">Account</p>' : '') +
      '<button class="nav__item" data-goto="' + n.id + '"' + (ui.route === n.id ? ' aria-current="page"' : '') + '>' +
      icon(n.icon) + '<span>' + n.label + '</span>' + (c ? '<span class="nav__count">' + c + '</span>' : '') + '</button>';
  }).join('');
  const unread = store.notifications.filter(n => !n.read).length;
  const bell = $('#bellCount');
  bell.textContent = unread;
  bell.hidden = unread === 0;
}

function animateCounters(){
  $$('[data-count]').forEach(el => {
    const target = Number(el.dataset.count);
    if (!isFinite(target) || target === 0) return;
    const final = el.textContent, dur = 620, t0 = performance.now();
    const isMoney = final.indexOf('$') === 0;
    function step(t){
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = p === 1 ? final : (isMoney ? moneyK(target * eased) : Math.round(target * eased) + (el.dataset.suffix || ''));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function render(){
  renderNav();
  syncURL();
  $('#view').innerHTML = VIEWS[ui.route]();
  document.title = NAV.find(n => n.id === ui.route).label + ' — SalesFlow CRM';
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) animateCounters();
  if (ui.route === 'pipeline') wireBoard();
  $('#main').scrollTo ? window.scrollTo({ top:0, behavior:'smooth' }) : null;
}

/* --------------------------------------------------------- DRAG & DROP -- */
let dragId = null;
function wireBoard(){
  $$('.deal-card').forEach(card => {
    card.addEventListener('dragstart', e => {
      dragId = card.dataset.deal;
      card.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', dragId);
    });
    card.addEventListener('dragend', () => { card.classList.remove('is-dragging'); dragId = null; });
    card.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const d = store.deals.find(x => x.id === card.dataset.deal);
      const i = STAGES.findIndex(s => s.id === d.stage) + (e.key === 'ArrowRight' ? 1 : -1);
      if (i < 0 || i >= STAGES.length) return;
      moveDeal(d.id, STAGES[i].id);
    });
  });
  $$('.column').forEach(col => {
    col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('is-over'); });
    col.addEventListener('dragleave', () => col.classList.remove('is-over'));
    col.addEventListener('drop', e => {
      e.preventDefault();
      col.classList.remove('is-over');
      const id = dragId || e.dataTransfer.getData('text/plain');
      moveDeal(id, col.dataset.stage);
    });
  });
}
function moveDeal(id, stage){
  const d = store.deals.find(x => x.id === id);
  if (!d || d.stage === stage) return;
  d.stage = stage;
  d.probability = { New:10, Contacted:25, Qualified:45, Proposal:60, Negotiation:78, Won:100, Lost:0 }[stage];
  render();
  const kind = stage === 'Won' ? 'ok' : stage === 'Lost' ? 'warn' : 'info';
  toast(stage === 'Won' ? 'Deal won' : 'Deal moved', d.company + ' → ' + stage + ' · ' + money(d.value), kind);
  const moved = $('[data-deal="' + id + '"]');
  if (moved) moved.focus();
}

/* ------------------------------------------------------------- THEME ---- */
function setTheme(t){
  ui.theme = t;
  document.documentElement.dataset.theme = t;
  const btn = $('#themeBtn');
  btn.style.setProperty('--mask', iconURL(t === 'dark' ? 'sun' : 'moon'));
  btn.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme');
}

/* ------------------------------------------------------------ SIDEBAR --- */
function openSidebar(){ $('#sidebar').classList.add('is-open'); $('#scrim').hidden = false; }
function closeSidebar(){ $('#sidebar').classList.remove('is-open'); $('#scrim').hidden = true; }

/* ==========================================================================
   BOOT + EVENT WIRING
   ========================================================================== */
let bootDone = false;
function boot(){
  if (bootDone) return;
  bootDone = true;
  document.documentElement.style.setProperty('--m-search', iconURL('search'));
  [['#menuBtn','menu'],['#sidebarClose','x'],['#themeBtn','sun'],['#bellBtn','bell'],['#userMenuBtn','more']]
    .forEach(([sel, name]) => $(sel).style.setProperty('--mask', iconURL(name)));
  setTheme('dark');

  // Skeleton first paint
  $('#view').innerHTML =
    '<div class="skeleton sk-line" style="width:220px;height:30px"></div>' +
    '<div class="grid grid--4">' + '<div class="skeleton sk-card"></div>'.repeat(4) + '</div>' +
    '<div class="split"><div class="skeleton sk-chart"></div><div class="skeleton sk-chart"></div></div>';

  parseHash();
  setTimeout(() => { ui.booted = true; render(); }, 550);

  window.addEventListener('hashchange', () => { parseHash(); ui.page = 1; render(); });

  /* Delegated clicks */
  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-goto]');
    if (nav){ go(nav.dataset.goto); return; }

    if (e.target.closest('[data-close-modal]')) return closeModal();
    if (e.target.closest('[data-close-drawer]')) return closeDrawer();
    if (e.target.closest('[data-close-palette]')) return closePalette();

    const pi = e.target.closest('[data-pi]');
    if (pi) return runPalette(Number(pi.dataset.pi));

    const a = e.target.closest('[data-action]');
    if (a && a.tagName !== 'INPUT' && a.tagName !== 'SELECT' && act[a.dataset.action]) {
      e.preventDefault();
      act[a.dataset.action](a);
    }
  });

  /* Checkboxes + selects */
  document.addEventListener('change', e => {
    const a = e.target.closest('[data-action]');
    if (!a) return;
    const fn = a.dataset.action;
    if (fn === 'filter'){ ui.params[a.dataset.key] = a.value; ui.page = 1; syncURL(); render(); return; }
    if (fn === 'filterOwner'){ ui.params.owner = a.value; ui.page = 1; syncURL(); render(); return; }
    if (act[fn] && (a.tagName === 'INPUT' || a.tagName === 'SELECT')) act[fn](a);
  });

  /* Search inputs (debounced) */
  let tId;
  document.addEventListener('input', e => {
    const a = e.target.closest('[data-action="search"]');
    if (!a) return;
    clearTimeout(tId);
    tId = setTimeout(() => {
      ui.params.q = a.value; ui.page = 1; syncURL();
      const pos = a.selectionStart;
      render();
      const next = $('[data-action="search"]');
      if (next){ next.focus(); next.setSelectionRange(pos, pos); }
    }, 220);
  });

  /* Command palette */
  $('#searchTrigger').addEventListener('click', openPalette);
  $('#paletteInput').addEventListener('input', e => { ui.paletteIndex = 0; renderPalette(e.target.value); });
  $('#paletteInput').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown'){ e.preventDefault(); ui.paletteIndex = Math.min(ui.paletteIndex + 1, paletteMatches.length - 1); renderPalette(e.target.value); }
    if (e.key === 'ArrowUp'){ e.preventDefault(); ui.paletteIndex = Math.max(ui.paletteIndex - 1, 0); renderPalette(e.target.value); }
    if (e.key === 'Enter'){ e.preventDefault(); runPalette(ui.paletteIndex); }
  });

  /* Global shortcuts */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); openPalette(); }
    if (e.key === 'Escape'){
      if (!$('#paletteRoot').hidden) closePalette();
      else if (!$('#modalRoot').hidden) closeModal();
      else if (!$('#drawerRoot').hidden) closeDrawer();
      else closeSidebar();
    }
  });

  $('#menuBtn').addEventListener('click', openSidebar);
  $('#sidebarClose').addEventListener('click', closeSidebar);
  $('#scrim').addEventListener('click', closeSidebar);
  $('#themeBtn').addEventListener('click', () => setTheme(ui.theme === 'dark' ? 'light' : 'dark'));
  $('#quickAdd').addEventListener('click', leadForm);
}

document.addEventListener('DOMContentLoaded', boot);
})();
