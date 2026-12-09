/* ============================================================
   RUBIX TENNIS 2.0 — app.js
   Full build: Leaflet + live geo + shop + all buttons wired
   ============================================================ */

/* ── ICONS ──────────────────────────────────────────── */
const ICONS = {
  pin:'<path d="M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5Z"/><circle cx="12" cy="10" r="2.6"/>',
  trophy:'<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0V4Z"/><path d="M7.5 5.5H4.5v1.8a3.2 3.2 0 0 0 3.2 3.2M16.5 5.5h3v1.8a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 14v3.5M9 20.5h6M10.2 17.5h3.6"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="M5.3 6.4A9 9 0 0 1 12 21M18.7 6.4A9 9 0 0 0 12 21"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-3.9 3.4-6 7.5-6s7.5 2.1 7.5 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="3"/><path d="M22 19c0-2.8-2.2-4.5-5-4.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16.5 16.5"/>',
  filter:'<path d="M3.5 6.5h17M6.5 12h11M10 17.5h4"/>',
  calendar:'<rect x="3.5" y="5.5" width="17" height="15" rx="3.5"/><path d="M3.5 10.5h17M8.5 3.5v4M15.5 3.5v4"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  camera:'<path d="M4.5 7.5h3l2-2.5h5l2 2.5h3a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5Z"/><circle cx="12" cy="13" r="3.5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  shield:'<path d="M12 3.5 5 6.5v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5v-5l-7-3Z"/>',
  shield2:'<path d="M12 3.5 5 6.5v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5v-5l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  wallet:'<rect x="3.5" y="6.5" width="17" height="13" rx="3"/><path d="M3.5 10.5h17M16 15h1.5"/>',
  bell:'<path d="M18 16V11a6 6 0 1 0-12 0v5l-2 3h16l-2-3ZM10 21h4"/>',
  locate:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  layers:'<path d="M12 3 2 9l10 6 10-6-10-6Z"/><path d="m2 15 10 6 10-6M2 12l10 6 10-6"/>',
  bag:'<path d="M6 8h12l-1.5 12.5a2 2 0 0 1-2 1.5h-5a2 2 0 0 1-2-1.5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
  chat:'<path d="M20.5 12c0 4.1-3.8 7.4-8.5 7.4-1 0-2-.15-2.9-.42L4.5 20.5l1.3-3.6A6.9 6.9 0 0 1 3.5 12C3.5 7.9 7.3 4.6 12 4.6s8.5 3.3 8.5 7.4Z"/>',
  check:'<path d="M5 12.8 9.6 17.4 19 7.5"/>'
};
function ico(n, cls){
  return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||'')+'</svg>';
}

/* ── UTILITIES ──────────────────────────────────────── */
const $ = (s, r) => (r||document).querySelector(s);
const $$ = (s, r) => Array.from((r||document).querySelectorAll(s));
const fmt = n => n.toLocaleString();
const money = n => '$' + (Math.round(n*100)/100).toFixed(2).replace(/\.00$/, '');
const now = () => Date.now();
const fmtDate = d => new Date(d).toLocaleDateString('en', {month:'short', day:'numeric'});
const timeAgo = ts => {
  const s = Math.floor((now()-ts)/1000);
  if (s<60) return 'just now';
  if (s<3600) return Math.floor(s/60)+'m ago';
  if (s<86400) return Math.floor(s/3600)+'h ago';
  return Math.floor(s/86400)+'d ago';
};
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ── ACCRA COORDINATES ──────────────────────────────── */
const ACCRA_CENTER = { lat: 5.5700, lng: -0.1900 };

const DB = { users: [], courts: [], tournaments: [], shop: [] };

function mkUser(o){
  const initials = (o.name||'? ?').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
  return Object.assign({
    id: o.id, name: o.name, initials,
    hue: o.hue!=null ? o.hue : 158,
    city: o.city || 'Accra', level: o.level || '3.5',
    hand: o.hand || 'Right', surface: o.surface || 'Hard',
    status: o.status || 'Available', avail: o.avail || 'on',
    verified: o.verified === true,
    roles: o.roles || ['player'],
    utr: o.utr || 5.00, utrMove: o.utrMove || 0,
    wins: o.wins || 0, losses: o.losses || 0,
    points: o.points || 800,
    lat: o.lat, lng: o.lng,
    wallet: o.wallet != null ? o.wallet : 0,
    profileComplete: o.profileComplete === true,
    stats: { played:(o.wins||0)+(o.losses||0), wins:o.wins||0, losses:o.losses||0 }
  }, o);
}

DB.users.push(mkUser({id:'me', name:'', hue:158, profileComplete:false,
  wallet:24.50, lat:ACCRA_CENTER.lat, lng:ACCRA_CENTER.lng}));

const RAW = [
  {id:'p1',name:'Maya Okafor',hue:150,level:'4.5',utr:8.42,utrMove:0.15,
   wins:24,losses:11,status:'Available',avail:'on',hand:'Right',surface:'Hard',
   city:'East Legon',lat:5.6350,lng:-0.1550,verified:true,roles:['player','hitter']},
  {id:'p2',name:'Diego Marín',hue:18,level:'4.0',utr:7.81,utrMove:-0.08,
   wins:19,losses:14,status:'In 1 hour',avail:'soon',hand:'Left',surface:'Clay',
   city:'Osu',lat:5.5570,lng:-0.1820,verified:true,roles:['player']},
  {id:'p3',name:'Aiko Tanaka',hue:280,level:'5.0',utr:9.12,utrMove:0.22,
   wins:31,losses:7,status:'Available',avail:'on',hand:'Right',surface:'Hard',
   city:'Airport Hills',lat:5.6050,lng:-0.1720,verified:true,roles:['player','pro']},
  {id:'p4',name:'Sam Whitfield',hue:210,level:'3.5',utr:5.94,utrMove:0.06,
   wins:12,losses:18,status:'Coaching',avail:'off',hand:'Right',surface:'Grass',
   city:'Cantonments',lat:5.5780,lng:-0.1780,verified:true,roles:['player','coach']},
  {id:'p5',name:'Lena Fischer',hue:330,level:'4.5',utr:8.05,utrMove:-0.11,
   wins:22,losses:13,status:'Available',avail:'on',hand:'Left',surface:'Clay',
   city:'Labone',lat:5.5680,lng:-0.1680,verified:true,roles:['player','hitter']},
  {id:'p6',name:'Noah Bergström',hue:195,level:'5.5',utr:10.34,utrMove:0.31,
   wins:38,losses:5,status:'Available',avail:'on',hand:'Right',surface:'Hard',
   city:'Ridge',lat:5.5620,lng:-0.1980,verified:true,roles:['player','pro']},
  {id:'p7',name:'Kwame Mensah',hue:96,level:'4.0',utr:7.20,utrMove:0.09,
   wins:17,losses:12,status:'Available',avail:'on',hand:'Right',surface:'Hard',
   city:'Madina',lat:5.6740,lng:-0.1660,verified:true,roles:['player','hitter']}
];
RAW.forEach(p => DB.users.push(mkUser(Object.assign({profileComplete:true}, p))));

DB.courts = [
  {id:'c1',name:'Health Conscious Tennis Club',rating:4.6,price:12,
   surface:'Hard',courtCount:3,hue:152,status:'open',
   address:'Korle Bu, Accra',lat:5.53644,lng:-0.22923},
  {id:'c2',name:'GAEC Tennis Court',rating:4.2,price:8,
   surface:'Hard',courtCount:2,hue:96,status:'open',
   address:'Kwabenya, Accra',lat:5.66878,lng:-0.23214},
  {id:'c3',name:'Reach Tennis Club',rating:4.4,price:10,
   surface:'Clay',courtCount:4,hue:24,status:'open',
   address:'Ga West, Accra',lat:5.63795,lng:-0.25049},
  {id:'c4',name:'Stanchart Tennis Club',rating:4.7,price:15,
   surface:'Hard',courtCount:5,hue:280,status:'open',
   address:'North Ridge, Accra',lat:5.57201,lng:-0.19091},
  {id:'c5',name:'AMTEC Tennis Club',rating:4.3,price:11,
   surface:'Hard',courtCount:3,hue:180,status:'open',
   address:'Atomic, Accra',lat:5.58706,lng:-0.18234}
];

DB.tournaments = [
  {id:'t1',name:"RUBIX Open · Men's Singles",prize:1200,status:'open',hue:150,
   date: now()+6*86400000, slots:32, filled:18},
  {id:'t2',name:'Accra Clay Classic',prize:800,status:'open',hue:24,
   date: now()+14*86400000, slots:16, filled:9},
  {id:'t3',name:'RUBIX Doubles Cup',prize:600,status:'open',hue:330,
   date: now()+21*86400000, slots:24, filled:6}
];

/* ── VENDOR SHOP ────────────────────────────────────── */
DB.shop = [
  {id:'s1',title:'Wilson Pro Staff 97 v14',price:149,cond:'Used · Excellent',
   emoji:'🎾',hue:150,sellerId:'p1',place:'East Legon',lat:5.635,lng:-0.155},
  {id:'s2',title:'Babolat Pure Aero 2023',price:179,cond:'Used · Good',
   emoji:'🎾',hue:18,sellerId:'p2',place:'Osu',lat:5.557,lng:-0.182},
  {id:'s3',title:'Nike Vapor Cage 4 (UK 9)',price:65,cond:'New · Boxed',
   emoji:'👟',hue:210,sellerId:'p4',place:'Cantonments',lat:5.578,lng:-0.178},
  {id:'s4',title:'Tecnifibre X-One String Set',price:18,cond:'New',
   emoji:'🧵',hue:280,sellerId:'p3',place:'Airport Hills',lat:5.605,lng:-0.172},
  {id:'s5',title:'Head Radical 12R Tour Bag',price:85,cond:'Used · Great',
   emoji:'🎒',hue:330,sellerId:'p5',place:'Labone',lat:5.568,lng:-0.168},
  {id:'s6',title:'Yonex Ezone 98',price:160,cond:'Used · Excellent',
   emoji:'🎾',hue:96,sellerId:'p6',place:'Ridge',lat:5.562,lng:-0.198},
  {id:'s7',title:'Ball Basket (72 balls)',price:40,cond:'Used',
   emoji:'🧺',hue:42,sellerId:'p7',place:'Madina',lat:5.674,lng:-0.166},
  {id:'s8',title:'Adidas Barricade (UK 10)',price:70,cond:'New · Boxed',
   emoji:'👟',hue:6,sellerId:'p1',place:'East Legon',lat:5.635,lng:-0.155}
];

/* ── ROLE BADGES ────────────────────────────────────── */
const ROLES = {
  player:{label:'Player',color:'#7C8A99',bg:'#EFF2EC'},
  coach: {label:'Coach', color:'#12924F',bg:'#DFF7E8'},
  pro:   {label:'Pro',   color:'#A56A00',bg:'#FFF3DE'},
  hitter:{label:'Hitter',color:'#0F6FCC',bg:'#E3F0FF'}
};
function roleBadges(user){
  const list = (user && user.roles && user.roles.length) ? user.roles : ['player'];
  return list.filter(r=>r!=='player').map(r=>{
    const m = ROLES[r]; if(!m) return '';
    return '<span class="lvl" style="background:'+m.bg+';color:'+m.color+'">'+m.label+'</span>';
  }).join(' ');
}

/* ── APP STATE ──────────────────────────────────────── */
const APP = {
  screen:'gate', tab:'home',
  map:null, markers:[], clusterGroup:null,
  courtMarkers:[], playerMarkers:[], shopMarkers:[],
  userMarker:null, accuracyCircle:null,
  tileLayer:null, layerControl:null, locateControl:null,
  watchId:null,
  mapFilter:'all',
  mapQuery:'',
  geoStatus:'idle' // idle | requesting | granted | denied | unsupported
};
function me(){ return DB.users.find(u => u.id==='me'); }

/* ── TOAST / BANNER ─────────────────────────────────── */
let _toastTimer;
function toast(msg, kind){
  let el = $('#toast');
  if(!el){ el = document.createElement('div'); el.id='toast'; el.className='toast'; $('#layer').appendChild(el); }
  el.textContent = msg;
  el.className = 'toast is-on' + (kind ? ' toast--'+kind : '');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(()=>el.classList.remove('is-on'), 2600);
}

function closeLayer(){ const l=$('#layer'); if(l) l.innerHTML=''; }

/* ============================================================
   LEAFLET MAP ENGINE
   ============================================================ */
function destroyMap(){
  if(APP.watchId != null){ try{ navigator.geolocation.clearWatch(APP.watchId); }catch(e){} APP.watchId = null; }
  if(APP.map){ try{ APP.map.remove(); }catch(e){} }
  APP.map = null;
  APP.markers = []; APP.courtMarkers = []; APP.playerMarkers = []; APP.shopMarkers = [];
  APP.clusterGroup = null; APP.userMarker = null; APP.accuracyCircle = null;
  APP.tileLayer = null; APP.layerControl = null; APP.locateControl = null;
}

function buildPlayerPopup(p){
  return `
    <div class="rx-popup">
      <div class="rx-popup__head">
        <div class="rx-popup__av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)">
          <span>${p.initials}</span>
        </div>
        <div class="rx-popup__meta">
          <div class="rx-popup__name">${escapeHTML(p.name)}
            ${p.verified?'<span class="verified">✓</span>':''}
            ${roleBadges(p)}
          </div>
          <div class="rx-popup__sub">UTR ${p.utr.toFixed(2)} · ${p.wins}W–${p.losses}L</div>
          <div class="rx-popup__loc">${escapeHTML(p.city)} · ${p.status}</div>
        </div>
      </div>
      <div class="rx-popup__btns">
        <button class="btn btn--primary btn--sm" data-request="${p.id}">Challenge</button>
        <button class="btn btn--ghost btn--sm" data-chat="${p.id}">Chat</button>
      </div>
    </div>`;
}

function buildCourtPopup(c){
  return `
    <div class="rx-popup">
      <div class="rx-popup__head">
        <div class="rx-popup__av" style="--c1:hsl(${c.hue},55%,55%);--c2:hsl(${c.hue},55%,35%)">
          ${ico('ball')}
        </div>
        <div class="rx-popup__meta">
          <div class="rx-popup__name">${escapeHTML(c.name)}</div>
          <div class="rx-popup__sub">★ ${c.rating} · ${c.surface} · ${c.courtCount} courts</div>
          <div class="rx-popup__loc">${escapeHTML(c.address)}</div>
        </div>
      </div>
      <div class="rx-popup__price">${money(c.price)}<small>/hr</small></div>
      <button class="btn btn--primary btn--sm btn--block" data-book-court="${c.id}">Book court</button>
    </div>`;
}

function buildShopPopup(s){
  const seller = DB.users.find(u => u.id === s.sellerId);
  return `
    <div class="rx-popup">
      <div class="rx-popup__head">
        <div class="rx-popup__av" style="--c1:hsl(${s.hue},60%,58%);--c2:hsl(${s.hue},60%,38%);font-size:22px">
          ${s.emoji}
        </div>
        <div class="rx-popup__meta">
          <div class="rx-popup__name">${escapeHTML(s.title)}</div>
          <div class="rx-popup__sub">${s.cond}</div>
          <div class="rx-popup__loc">${escapeHTML(s.place)}${seller?' · '+escapeHTML(seller.name):''}</div>
        </div>
      </div>
      <div class="rx-popup__price">${money(s.price)}</div>
      <button class="btn btn--primary btn--sm btn--block" data-buy="${s.id}">Contact seller</button>
    </div>`;
}

function createClusterIcon(cluster){
  const count = cluster.getChildCount();
  const size = count < 10 ? 36 : count < 50 ? 42 : 48;
  return L.divIcon({
    html: `<div class="rx-cluster" style="width:${size}px;height:${size}px;font-size:${size*0.35}px">${count}</div>`,
    className: '', iconSize: [size, size], iconAnchor: [size/2, size/2]
  });
}

function initMap(){
  destroyMap();
  const mapEl = $('#map');
  if(!mapEl || typeof L === 'undefined'){ console.warn('Leaflet not loaded'); return; }

  APP.map = L.map('map', {
    center: [ACCRA_CENTER.lat, ACCRA_CENTER.lng],
    zoom: 12,
    zoomControl: false, attributionControl: true, preferCanvas: true,
    tap: false, zoomAnimation: true, fadeAnimation: true, markerZoomAnimation: true
  });

  const darkLayer = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd', maxZoom: 19
    });
  const streetsLayer = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors', maxZoom: 19
    });

  darkLayer.addTo(APP.map);
  APP.tileLayer = darkLayer;

  APP.layerControl = L.control.layers(
    { 'Dark': darkLayer, 'Streets': streetsLayer }, {},
    { position: 'topright', collapsed: true }
  ).addTo(APP.map);

  L.control.scale({ imperial: false, position: 'bottomright', maxWidth: 120 }).addTo(APP.map);

  APP.locateControl = L.control.locate({
    position: 'bottomright', flyTo: true, keepCurrentZoomLevel: false, drawCircle: true,
    locateOptions: { enableHighAccuracy: true, watch: true, maximumAge: 15000, timeout: 20000 },
    strings: { title: 'Find my location' }
  }).addTo(APP.map);

  APP.map.on('locationfound', e => {
    APP.geoStatus = 'granted';
    const meUser = me();
    meUser.lat = e.latlng.lat; meUser.lng = e.latlng.lng;
    updateUserMarker(e.latlng, e.accuracy);
    updateSheetCount();
  });
  APP.map.on('locationerror', e => {
    APP.geoStatus = e.code === 1 ? 'denied' : 'idle';
    if(e.code === 1){
      toast('Location off — showing Accra centre', 'warn');
    }
  });

  APP.clusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false, maxClusterRadius: 48, spiderfyOnMaxZoom: true,
    disableClusteringAtZoom: 17, chunkedLoading: true, chunkInterval: 200,
    chunkDelay: 50, iconCreateFunction: createClusterIcon
  });

  /* Courts */
  DB.courts.forEach(c => {
    const html = `<div class="rx-pin rx-pin--court" style="--c1:hsl(${c.hue},55%,55%);--c2:hsl(${c.hue},55%,35%)">${ico('ball')}</div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[38,38], iconAnchor:[19,19] });
    const m = L.marker([c.lat, c.lng], { icon, riseOnHover: true });
    m.bindPopup(buildCourtPopup(c), { className:'rx-leaflet-popup', maxWidth: 280, closeButton: true });
    m.on('click', () => APP.map.flyTo([c.lat, c.lng], 15, { animate: true, duration: 0.8 }));
    APP.clusterGroup.addLayer(m);
    APP.courtMarkers.push({ marker:m, data:c });
    APP.markers.push(m);
  });

  /* Players */
  DB.users.filter(u => u.id !== 'me' && u.lat).forEach(p => {
    const cls = p.avail === 'on' ? '' : p.avail === 'soon' ? 'rx-pin--soon' : '';
    const html = `<div class="rx-pin ${cls}" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)">${p.initials}<span class="rx-pin__dot"></span></div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[44,44], iconAnchor:[22,22] });
    const m = L.marker([p.lat, p.lng], { icon, riseOnHover: true });
    m.bindPopup(buildPlayerPopup(p), { className:'rx-leaflet-popup', maxWidth: 280, closeButton: true });
    m.on('click', () => APP.map.flyTo([p.lat, p.lng], 16, { animate: true, duration: 0.8 }));
    APP.clusterGroup.addLayer(m);
    APP.playerMarkers.push({ marker:m, data:p });
    APP.markers.push(m);
  });

  /* Shop items */
  DB.shop.forEach(s => {
    const html = `<div class="rx-pin rx-pin--shop" style="--c1:hsl(${s.hue},60%,58%);--c2:hsl(${s.hue},60%,38%);font-size:18px">${s.emoji}</div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[40,40], iconAnchor:[20,20] });
    const m = L.marker([s.lat, s.lng], { icon, riseOnHover: true });
    m.bindPopup(buildShopPopup(s), { className:'rx-leaflet-popup', maxWidth: 280, closeButton: true });
    m.on('click', () => APP.map.flyTo([s.lat, s.lng], 16, { animate: true, duration: 0.8 }));
    APP.clusterGroup.addLayer(m);
    APP.shopMarkers.push({ marker:m, data:s });
    APP.markers.push(m);
  });

  APP.map.addLayer(APP.clusterGroup);
  applyMapFilter();

  /* User marker */
  const meUser = me();
  const meIcon = L.divIcon({
    html: '<div class="rx-me"><div class="rx-me__ring"></div><div class="rx-me__dot"></div></div>',
    className: '', iconSize: [20, 20], iconAnchor: [10, 10]
  });
  APP.userMarker = L.marker([meUser.lat, meUser.lng], { icon: meIcon, interactive: false, zIndexOffset: 1000 }).addTo(APP.map);

  APP.accuracyCircle = L.circle([meUser.lat, meUser.lng], {
    radius: 0, color: '#D8FF3D', weight: 1, opacity: 0.4, fillColor: '#D8FF3D', fillOpacity: 0.08,
    dashArray: '4,6', interactive: false
  }).addTo(APP.map);

  startWatchingPosition();
  setTimeout(() => APP.map.locate({ setView: false, maxZoom: 16 }), 500);
  setTimeout(() => APP.map.invalidateSize(), 200);
}

function updateUserMarker(latlng, accuracy){
  if(APP.userMarker) APP.userMarker.setLatLng(latlng);
  if(APP.accuracyCircle){ APP.accuracyCircle.setLatLng(latlng); APP.accuracyCircle.setRadius(accuracy||30); }
}

function startWatchingPosition(){
  if(!('geolocation' in navigator)){
    APP.geoStatus = 'unsupported';
    toast('No location API — showing Accra', 'warn');
    return;
  }
  if(location.protocol === 'file:'){
    APP.geoStatus = 'unsupported';
    toast('Run on http://localhost for location', 'warn');
    return;
  }
  APP.geoStatus = 'requesting';
  if(APP.watchId != null){ try{ navigator.geolocation.clearWatch(APP.watchId); }catch(e){} }
  APP.watchId = navigator.geolocation.watchPosition(
    pos => {
      APP.geoStatus = 'granted';
      const lat = pos.coords.latitude, lng = pos.coords.longitude, acc = pos.coords.accuracy||30;
      const meUser = me();
      meUser.lat = lat; meUser.lng = lng;
      updateUserMarker({ lat, lng }, acc);
      updateSheetCount();
    },
    err => {
      APP.geoStatus = err.code === 1 ? 'denied' : 'idle';
      if(err.code === 1) toast('Allow location for nearby players', 'warn');
    },
    { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 }
  );
}

function applyMapFilter(){
  if(!APP.clusterGroup) return;
  APP.clusterGroup.clearLayers();
  const f = APP.mapFilter;
  const q = (APP.mapQuery||'').toLowerCase().trim();

  APP.courtMarkers.forEach(({marker, data}) => {
    if(f !== 'all' && f !== 'courts') return;
    if(q && !data.name.toLowerCase().includes(q) && !(data.address||'').toLowerCase().includes(q)) return;
    APP.clusterGroup.addLayer(marker);
  });
  APP.playerMarkers.forEach(({marker, data}) => {
    if(f !== 'all' && f !== 'players') return;
    if(q && !data.name.toLowerCase().includes(q) && !data.city.toLowerCase().includes(q)) return;
    APP.clusterGroup.addLayer(marker);
  });
  APP.shopMarkers.forEach(({marker, data}) => {
    if(f !== 'all' && f !== 'shop') return;
    if(q && !data.title.toLowerCase().includes(q) && !data.place.toLowerCase().includes(q)) return;
    APP.clusterGroup.addLayer(marker);
  });
  updateSheetCount();
}

function updateSheetCount(){
  const el = $('#sheet-count');
  if(!el) return;
  const f = APP.mapFilter;
  let n = 0;
  if(f === 'all') n = DB.courts.length + (DB.users.length-1) + DB.shop.length;
  if(f === 'courts') n = DB.courts.length;
  if(f === 'players') n = DB.users.length-1;
  if(f === 'shop') n = DB.shop.length;
  el.textContent = `${n} nearby · ${DB.courts.length} courts`;
}

function flyToPlayer(playerId){
  const p = DB.users.find(u => u.id === playerId);
  if(!p || !APP.map) return;
  APP.map.flyTo([p.lat, p.lng], 16, { animate: true, duration: 0.9 });
  const entry = APP.playerMarkers.find(x => x.data.id === playerId);
  if(entry) APP.map.once('moveend', () => entry.marker.openPopup());
}

function flyToCourt(courtId){
  const c = DB.courts.find(x => x.id === courtId);
  if(!c || !APP.map) return;
  APP.map.flyTo([c.lat, c.lng], 15, { animate: true, duration: 0.9 });
  const entry = APP.courtMarkers.find(x => x.data.id === courtId);
  if(entry) APP.map.once('moveend', () => entry.marker.openPopup());
}

function flyToShop(shopId){
  const s = DB.shop.find(x => x.id === shopId);
  if(!s || !APP.map) return;
  APP.map.flyTo([s.lat, s.lng], 16, { animate: true, duration: 0.9 });
  const entry = APP.shopMarkers.find(x => x.data.id === shopId);
  if(entry) APP.map.once('moveend', () => entry.marker.openPopup());
}

/* ── Bottom sheet snap ── */
function initSheetSnap(){
  const sheet = $('#sheet');
  if(!sheet) return;
  const snaps = ['peek','half','full'];
  let idx = 1;
  sheet.dataset.snap = snaps[idx];
  let startY = 0, startIdx = idx, dragging = false;
  const zone = sheet.querySelector('.sheet__handle-zone');
  if(zone){
    zone.addEventListener('touchstart', e => { dragging = true; startY = e.touches[0].clientY; startIdx = idx; }, {passive:true});
  }
  window.addEventListener('touchmove', e => {
    if(!dragging) return;
    const dy = e.touches[0].clientY - startY;
    if(dy > 60 && startIdx > 0) idx = startIdx - 1;
    else if(dy < -60 && startIdx < 2) idx = startIdx + 1;
  }, {passive:true});
  window.addEventListener('touchend', () => { if(dragging){ dragging = false; sheet.dataset.snap = snaps[idx]; } });
  zone?.addEventListener('click', () => { idx = (idx + 1) % 3; sheet.dataset.snap = snaps[idx]; });
}

/* ── Map overlay ── */
function mapOverlayHTML(){
  const q = escapeHTML(APP.mapQuery||'');
  return `
    <div class="map-overlay">
      <div class="map-search">
        <div class="map-search__field">
          ${ico('search')}
          <input id="map-search-input" placeholder="Search courts, players, items…" value="${q}" autocomplete="off">
        </div>
        <button class="map-search__btn" id="map-filter-btn" title="Filter">${ico('filter')}</button>
      </div>
      <div class="map-chips" id="map-chips">
        <button class="map-chip ${APP.mapFilter==='all'?'is-on':''}" data-map-filter="all">All</button>
        <button class="map-chip ${APP.mapFilter==='players'?'is-on':''}" data-map-filter="players">Players</button>
        <button class="map-chip ${APP.mapFilter==='courts'?'is-on':''}" data-map-filter="courts">Courts</button>
        <button class="map-chip ${APP.mapFilter==='shop'?'is-on':''}" data-map-filter="shop">Shop</button>
      </div>
    </div>`;
}

function playerRow(p){
  const cls = p.utrMove>=0 ? 'up' : 'down';
  const arrow = p.utrMove>=0 ? '▲' : '▼';
  return `<div class="prow" data-fly-player="${p.id}">
    <div class="av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)"><span class="av__ini">${p.initials}</span></div>
    <div class="prow__main">
      <div class="prow__name">${escapeHTML(p.name)}
        ${p.verified?'<span class="verified">✓</span>':''}
        ${roleBadges(p)}</div>
      <div class="prow__meta">
        <span class="prow__utr">UTR ${p.utr.toFixed(2)}</span>
        <span style="font-size:10px;font-weight:900;color:${cls==='up'?'var(--ok)':'var(--red)'}">${arrow} ${Math.abs(p.utrMove).toFixed(2)}</span>
        <span>${p.wins}W–${p.losses}L</span>
      </div>
    </div>
    <button class="btn btn--primary btn--sm" data-request="${p.id}">Challenge</button>
  </div>`;
}

function shopRow(s){
  const seller = DB.users.find(u => u.id === s.sellerId);
  return `<div class="shop-row" data-fly-shop="${s.id}">
    <div class="shop-row__img" style="--c1:hsl(${s.hue},60%,60%);--c2:hsl(${s.hue},60%,38%)">${s.emoji}</div>
    <div class="shop-row__main">
      <div class="shop-row__title">${escapeHTML(s.title)}</div>
      <div class="shop-row__meta">${escapeHTML(s.cond)} · ${escapeHTML(s.place)}</div>
      ${seller?`<div class="shop-row__seller">${escapeHTML(seller.name)}</div>`:''}
    </div>
    <div class="shop-row__price">${money(s.price)}</div>
  </div>`;
}

/* ── Views ──────────────────────────────────────────── */
function viewGate(){
  return `<div class="gate"><div class="gate__inner">
    <div class="gate__logo">R</div>
    <div class="gate__title">RUBIX</div>
    <div class="gate__sub">Tennis, simplified.<br>Find players · Book courts · Compete.</div>
    <div class="gate__cards">
      <button class="entry-card" data-gate="player">
        <div class="entry-card__ico" style="background:rgba(255,255,255,.08)">${ico('user')}</div>
        <div class="entry-card__main">
          <div class="entry-card__t">Enter as Player</div>
          <div class="entry-card__s">Create your profile and start playing.</div>
        </div>
      </button>
      <button class="entry-card entry-card--admin" data-gate="admin">
        <div class="entry-card__ico">${ico('shield2')}</div>
        <div class="entry-card__main">
          <div class="entry-card__t">Admin Access</div>
          <div class="entry-card__s">Moderate the platform. PIN required.</div>
        </div>
      </button>
    </div>
    <div class="gate__foot">RUBIX TENNIS 2.0</div>
  </div></div>`;
}

function viewOnboarding(){
  const u = me();
  return `<div class="onboard-wrap">
    <div class="onboard-progress">
      <div class="onboard-progress__seg is-on"></div>
      <div class="onboard-progress__seg"></div>
      <div class="onboard-progress__seg"></div>
    </div>
    <div class="onboard-eyebrow">Step 1 of 3</div>
    <div class="onboard-title">Welcome to RUBIX.</div>
    <div class="onboard-sub">Tell us who you are — this is how other players see you.</div>
    <div class="onboard-body">
      <div class="onboard-avatar-drop">
        <div class="onboard-avatar-drop__icon">${ico('camera')}</div>
        <div class="onboard-avatar-drop__label">Add photo</div>
      </div>
      <div class="form-field">
        <label class="form-label">Full name</label>
        <input class="form-input" id="ob-name" placeholder="e.g. Ama Mensah" value="${escapeHTML(u.name||'')}">
      </div>
      <div class="form-row">
        <div class="form-field">
          <label class="form-label">City</label>
          <input class="form-input" id="ob-city" value="${escapeHTML(u.city)}">
        </div>
        <div class="form-field">
          <label class="form-label">Level</label>
          <select class="form-input" id="ob-level">
            ${['2.5','3.0','3.5','4.0','4.5','5.0','5.5'].map(l =>
              `<option value="${l}" ${u.level===l?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>
    <div class="onboard-footer">
      <button class="btn btn--primary btn--block" id="ob-next">Continue</button>
    </div>
  </div>`;
}

function viewHome(){
  const avail = DB.users.filter(u => u.id!=='me' && u.roles).sort((a,b)=>a.utr-b.utr);
  const f = APP.mapFilter;
  const shop = DB.shop;
  return `
    <div id="map"></div>
    ${mapOverlayHTML()}
    <div class="live-strip">
      <div class="live-pill">
        <span class="live-pill__dot"></span>
        <span class="live-pill__text">Health Conscious · Maya O. vs Diego M.</span>
        <span class="live-pill__score">4–3</span>
      </div>
      <div class="live-pill">
        <span class="live-pill__dot"></span>
        <span class="live-pill__text">Stanchart · Aiko T. vs Lena F.</span>
        <span class="live-pill__score">6–4</span>
      </div>
    </div>
    <div class="sheet" id="sheet" data-snap="half">
      <div class="sheet__handle-zone"><div class="sheet__handle"></div></div>
      <div class="sheet__head">
        <div>
          <div class="sheet__title">Near you</div>
          <div class="sheet__sub" id="sheet-count">${avail.length} nearby · ${DB.courts.length} courts</div>
        </div>
        <div class="sheet__actions">
          <button class="icon-btn icon-btn--sm" data-map-recenter title="Centre on me">${ico('locate')}</button>
        </div>
      </div>
      <div class="sheet__scroll">
        ${(f==='all'||f==='players') ? `<div class="sec-label">Players</div>${avail.map(playerRow).join('')}` : ''}
        ${(f==='all'||f==='courts') ? `<div class="sec-label">Courts</div>${DB.courts.map(c => `<div class="court-row" data-fly-court="${c.id}"><div class="court-row__dot" style="background:hsl(${c.hue},60%,55%)"></div><div class="court-row__main"><div class="court-row__name">${escapeHTML(c.name)}</div><div class="court-row__meta">★ ${c.rating} · ${c.surface} · ${money(c.price)}/hr</div></div></div>`).join('')}` : ''}
        ${(f==='all'||f==='shop') ? `<div class="sec-label">Shop</div>${shop.slice(0,4).map(shopRow).join('')}` : ''}
      </div>
    </div>`;
}

function viewPlayers(){
  const all = DB.users.filter(u => u.id!=='me' && u.roles).sort((a,b)=>b.utr-a.utr);
  return `<div class="section-pad" style="padding-top:60px">
    <div class="sec-title">Players <small>${all.length}</small></div>
    ${all.map(p=>`
      <div class="player-card" data-fly-player-tab="${p.id}">
        <div class="av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)"><span class="av__ini">${p.initials}</span></div>
        <div class="player-card__main">
          <div class="player-card__name">${escapeHTML(p.name)}${p.verified?'<span class="verified">✓</span>':''}${roleBadges(p)}</div>
          <div class="player-card__meta">
            <span class="utr">UTR ${p.utr.toFixed(2)}</span>
            <span>${p.wins}W–${p.losses}L</span>
            <span>${p.surface} · Lvl ${p.level}</span>
          </div>
        </div>
        <button class="btn btn--primary btn--sm" data-request="${p.id}">Challenge</button>
      </div>`).join('')}

    <div class="sec-title">Tournaments <small>${DB.tournaments.length}</small></div>
    ${DB.tournaments.map(t=>`
      <div class="tourney-card" data-tourney="${t.id}">
        <div class="tourney-card__banner" style="--c1:hsl(${t.hue},55%,55%);--c2:hsl(${t.hue},55%,30%)">
          <div class="tourney-card__status"><span class="badge badge--green">${t.status}</span></div>
          <div class="tourney-card__prize"><b>${money(t.prize)}</b><span>PRIZE</span></div>
        </div>
        <div class="tourney-card__body">
          <div class="tourney-card__name">${escapeHTML(t.name)}</div>
          <div class="tourney-card__meta">
            <span>${ico('calendar')} ${fmtDate(t.date)}</span>
            <span>${ico('user')} ${t.filled}/${t.slots}</span>
          </div>
        </div>
      </div>`).join('')}
  </div>`;
}

function viewCourts(){
  return `<div class="pad" style="padding-top:60px">
    <div class="sec-title">Courts near you <small>${DB.courts.length}</small></div>
    ${DB.courts.map(c=>`
      <div class="court-card" data-fly-court="${c.id}">
        <div class="court-card__img" style="--c1:hsl(${c.hue},55%,55%);--c2:hsl(${c.hue},55%,35%)">
          <div class="court-card__price">${money(c.price)}<small>/hr</small></div>
        </div>
        <div class="court-card__body">
          <div class="court-card__name">${escapeHTML(c.name)}</div>
          <div class="court-card__meta">
            <span class="star">★</span>${c.rating}
            <span>${c.surface}</span>
            <span>${c.courtCount} courts</span>
          </div>
          <div class="court-card__addr">${escapeHTML(c.address)}</div>
          <button class="btn btn--primary btn--sm btn--block" style="margin-top:10px" data-book-court="${c.id}">Book this court</button>
        </div>
      </div>`).join('')}
  </div>`;
}

function viewShop(){
  const items = DB.shop;
  return `<div class="pad" style="padding-top:60px">
    <div class="shop-hero">
      <div class="shop-hero__inner">
        <div class="shop-hero__label">VENDOR MARKETPLACE</div>
        <div class="shop-hero__title">Buy & sell tennis gear</div>
        <div class="shop-hero__sub">${items.length} listings near you · Sold by players you can meet</div>
      </div>
    </div>
    <button class="btn btn--primary btn--block" style="margin-bottom:18px" data-sell-item>${ico('plus')} List an item</button>
    <div class="sec-title">All listings <small>${items.length}</small></div>
    ${items.map(s=>`
      <div class="shop-card" data-buy="${s.id}">
        <div class="shop-card__img" style="--c1:hsl(${s.hue},60%,60%);--c2:hsl(${s.hue},60%,38%)">${s.emoji}</div>
        <div class="shop-card__body">
          <div class="shop-card__title">${escapeHTML(s.title)}</div>
          <div class="shop-card__meta">${escapeHTML(s.cond)}</div>
          <div class="shop-card__meta">${escapeHTML(s.place)}</div>
        </div>
        <div class="shop-card__price">${money(s.price)}</div>
      </div>`).join('')}
  </div>`;
}

function viewProfile(){
  const u = me();
  const geoLabel = APP.geoStatus === 'granted' ? 'Live'
    : APP.geoStatus === 'denied' ? 'Off'
    : APP.geoStatus === 'unsupported' ? 'N/A' : '…';
  const geoClass = APP.geoStatus === 'granted' ? 'ok' : APP.geoStatus === 'denied' ? 'off' : '';
  return `<div class="pad" style="padding-top:60px">
    <div class="hero" style="margin:0 -18px 18px">
      <div class="hero__cover"></div>
      <div class="hero__inner">
        <div class="hero__avatar-wrap">
          <div class="hero__avatar">
            <div class="av av--xl" style="--c1:hsl(${u.hue},60%,55%);--c2:hsl(${u.hue},60%,40%);width:76px;height:76px;border-radius:28px">
              <span class="av__ini">${u.initials}</span>
            </div>
          </div>
          <button class="btn btn--ghost btn--sm" data-edit-profile>Edit</button>
        </div>
        <div class="hero__name">${escapeHTML(u.name||'Your Name')}</div>
        <div class="hero__loc">${escapeHTML(u.city)} · Level ${u.level}</div>
        <div class="hero__chips">
          <span class="pill">${roleBadges(u)||'Player'}</span>
          <span class="pill">${u.hand}-handed</span>
          <span class="pill">${u.surface}</span>
          <span class="pill pill--geo ${geoClass}">GPS ${geoLabel}</span>
        </div>
      </div>
    </div>
    <div class="stats">
      <div class="stat"><b>${u.stats.played}</b><span>Played</span></div>
      <div class="stat"><b>${u.stats.wins}</b><span>Wins</span></div>
      <div class="stat"><b>${u.stats.losses}</b><span>Losses</span></div>
      <div class="stat stat--hl"><b>${fmt(u.points)}</b><span>Points</span></div>
    </div>
    <div class="sec-title">Wallet</div>
    <div class="wallet-hero">
      <div class="wallet-hero__inner">
        <div class="wallet-hero__label">BALANCE</div>
        <div class="wallet-hero__balance">${money(u.wallet)}</div>
        <button class="btn btn--primary btn--sm" style="margin-top:14px" data-topup>Top up</button>
      </div>
    </div>
    <div class="sec-title">Settings</div>
    <button class="menu-row" data-settings-item="location">
      <div class="menu-row__ico">${ico('locate')}</div>
      <div class="menu-row__main"><div class="menu-row__t">Location services</div><div class="menu-row__s">Status: ${geoLabel}</div></div>
      ${ico('chev')||''}
    </button>
    <button class="menu-row" data-settings-item="notifications">
      <div class="menu-row__ico">${ico('bell')}</div>
      <div class="menu-row__main"><div class="menu-row__t">Notifications</div><div class="menu-row__s">Match invites, chats</div></div>
    </button>
    <button class="menu-row" data-settings-item="about">
      <div class="menu-row__ico">${ico('shield')}</div>
      <div class="menu-row__main"><div class="menu-row__t">About RUBIX</div><div class="menu-row__s">v2.0 · Accra, Ghana</div></div>
    </button>
  </div>`;
}

/* ── Header / tabs ──────────────────────────────────── */
function renderHeader(){
  const hdr = $('#hdr');
  if(APP.screen !== 'app'){ hdr.innerHTML=''; hdr.className=''; return; }
  hdr.className = 'hdr hdr--solid';
  const titles = {home:'', players:'Play', courts:'Courts', shop:'Shop', profile:'Me'};
  hdr.innerHTML = `
    <div class="hdr__title">${titles[APP.tab]||''}</div>
    <div class="hdr__spacer"></div>
    <button class="icon-btn" data-notifications>${ico('bell')}</button>`;
}

function renderTabs(){
  const tabs = $('#tabs');
  if(APP.screen !== 'app'){ tabs.innerHTML=''; tabs.style.display='none'; return; }
  tabs.style.display = '';
  const items = [
    ['home','compass','Map'],
    ['players','users','Play'],
    ['courts','pin','Courts'],
    ['shop','bag','Shop'],
    ['profile','user','Me']
  ];
  tabs.innerHTML = items.map(([k,i,l])=>`
    <button class="tab ${APP.tab===k?'is-active':''}" data-tab="${k}">
      <span class="tab__ico">${ico(i)}</span>${l}
    </button>`).join('');
}

/* ── Render ─────────────────────────────────────────── */
function render(){
  renderHeader();
  renderTabs();
  const main = $('#main');
  const isMap = APP.screen==='app' && APP.tab==='home';
  main.classList.toggle('main--map', isMap);
  main.style.paddingTop = isMap ? '0' : '';

  if(APP.screen === 'gate'){ main.innerHTML = viewGate(); return; }
  if(APP.screen === 'onboarding'){ main.innerHTML = viewOnboarding(); bindOnboarding(); return; }

  const views = {home:viewHome, players:viewPlayers, courts:viewCourts,
    shop:viewShop, profile:viewProfile};
  main.innerHTML = (views[APP.tab] || viewHome)();

  if(isMap){
    requestAnimationFrame(() => {
      initMap();
      initSheetSnap();
      const input = $('#map-search-input');
      if(input){
        input.value = APP.mapQuery || '';
        input.addEventListener('input', e => {
          APP.mapQuery = e.target.value;
          applyMapFilter();
        });
      }
    });
  }
}

function bindOnboarding(){
  const nameEl = $('#ob-name');
  const cityEl = $('#ob-city');
  const lvlEl  = $('#ob-level');
  const btn = $('#ob-next');
  if(!btn) return;
  btn.onclick = () => {
    const n = (nameEl.value||'').trim();
    if(n.length < 2){ toast('Please enter your name'); nameEl.focus(); return; }
    const u = me();
    u.name = n;
    u.initials = n.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
    u.city = (cityEl.value || u.city).trim();
    u.level = lvlEl.value;
    u.profileComplete = true;
    APP.screen = 'app';
    render();
    toast('Welcome to RUBIX 🎾');
  };
}

/* ── Popups (generic) ───────────────────────────────── */
function sheetPopup({title, body, actions}){
  const layer = $('#layer');
  layer.innerHTML = `
    <div class="scrim" data-close></div>
    <div class="popup">
      <div class="popup__handle"></div>
      <h3>${title}</h3>
      <div class="popup__body">${body||''}</div>
      <div class="popup__btns">${actions||''}</div>
    </div>`;
}

function challengePopup(playerId){
  const p = DB.users.find(u => u.id === playerId);
  if(!p) return;
  sheetPopup({
    title: `Challenge ${p.name.split(' ')[0]}?`,
    body: `
      <div class="popup__player">
        <div class="av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)"><span class="av__ini">${p.initials}</span></div>
        <div><b>${escapeHTML(p.name)}</b><div class="popup__sub">UTR ${p.utr.toFixed(2)} · ${p.city}</div></div>
      </div>
      <p style="margin-top:12px">Send a request with your preferred date, time and court.</p>
      <label class="form-label" style="margin-top:14px">When</label>
      <input class="form-input" id="ch-when" placeholder="e.g. Saturday 10am" value="Tomorrow 6pm">
    `,
    actions: `
      <button class="btn btn--ghost" data-close>Cancel</button>
      <button class="btn btn--primary" data-send-challenge="${p.id}">Send challenge</button>
    `
  });
}

function chatPopup(playerId){
  const p = DB.users.find(u => u.id === playerId);
  if(!p) return;
  sheetPopup({
    title: `Message ${p.name.split(' ')[0]}`,
    body: `<p>Start a conversation about a match, court or gear.</p>
      <textarea class="form-input" id="chat-msg" rows="3" style="margin-top:12px" placeholder="Hey! Up for a hit this week?"></textarea>`,
    actions: `<button class="btn btn--ghost" data-close>Cancel</button>
      <button class="btn btn--primary" data-send-chat="${p.id}">Send</button>`
  });
}

function bookCourtPopup(courtId){
  const c = DB.courts.find(x => x.id === courtId);
  if(!c) return;
  sheetPopup({
    title: `Book ${c.name}`,
    body: `<div class="popup__sub">${escapeHTML(c.address)}</div>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
        ${['Today','Tomorrow','Sat','Sun'].map((d,i)=>`<button class="chip ${i===0?'is-on':''}" data-book-day="${d}">${d}</button>`).join('')}
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        ${['7am','9am','11am','4pm','6pm','8pm'].map((t,i)=>`<button class="chip ${i===2?'is-on':''}" data-book-time="${t}">${t}</button>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid var(--line)">
        <div><div class="popup__sub">Total</div><b style="font-size:22px;letter-spacing:-.03em">${money(c.price)}</b></div>
        <div style="text-align:right"><div class="popup__sub">Wallet</div><b>${money(me().wallet)}</b></div>
      </div>`,
    actions: `<button class="btn btn--ghost" data-close>Cancel</button>
      <button class="btn btn--primary" data-confirm-booking="${c.id}">Confirm</button>`
  });
}

function buyShopPopup(shopId){
  const s = DB.shop.find(x => x.id === shopId);
  if(!s) return;
  const seller = DB.users.find(u => u.id === s.sellerId);
  sheetPopup({
    title: escapeHTML(s.title),
    body: `<div class="popup__player">
        <div class="av" style="--c1:hsl(${s.hue},60%,60%);--c2:hsl(${s.hue},60%,38%);font-size:22px">${s.emoji}</div>
        <div><b>${money(s.price)}</b><div class="popup__sub">${escapeHTML(s.cond)} · ${escapeHTML(s.place)}</div>${seller?`<div class="popup__sub">Seller: ${escapeHTML(seller.name)}</div>`:''}</div>
      </div>
      <p style="margin-top:14px">Contact the seller to arrange pickup or delivery. Payment happens on meet-up — keep it safe.</p>`,
    actions: `<button class="btn btn--ghost" data-close>Close</button>
      <button class="btn btn--primary" data-contact-seller="${s.id}">Contact seller</button>`
  });
}

function sellItemPopup(){
  sheetPopup({
    title: 'List an item',
    body: `
      <label class="form-label">What are you selling?</label>
      <input class="form-input" id="sell-title" placeholder="e.g. Wilson Pro Staff 97">
      <label class="form-label" style="margin-top:12px">Price (USD)</label>
      <input class="form-input" id="sell-price" type="number" placeholder="120">
      <label class="form-label" style="margin-top:12px">Condition</label>
      <select class="form-input" id="sell-cond">
        <option>New · Boxed</option><option>Used · Excellent</option>
        <option>Used · Good</option><option>Used</option>
      </select>
    `,
    actions: `<button class="btn btn--ghost" data-close>Cancel</button>
      <button class="btn btn--primary" data-submit-listing>Publish listing</button>`
  });
}

/* ── Global delegated event handlers ────────────────── */
document.addEventListener('click', e => {
  /* Tabs */
  const tab = e.target.closest('[data-tab]');
  if(tab){ APP.tab = tab.dataset.tab; render(); return; }

  /* Gate */
  const gate = e.target.closest('[data-gate]');
  if(gate){
    if(gate.dataset.gate === 'player'){
      if(me().profileComplete){ APP.screen='app'; APP.tab='home'; render(); }
      else { APP.screen='onboarding'; render(); }
    } else {
      toast('Admin login not wired in demo');
    }
    return;
  }

  /* Map filter chips */
  const chip = e.target.closest('[data-map-filter]');
  if(chip){
    APP.mapFilter = chip.dataset.mapFilter;
    $$('.map-chip').forEach(c => c.classList.toggle('is-on', c.dataset.mapFilter === APP.mapFilter));
    applyMapFilter();
    return;
  }

  /* Recenter on me */
  if(e.target.closest('[data-map-recenter]')){
    if(APP.map && me().lat){
      APP.map.flyTo([me().lat, me().lng], 15, { duration: 0.9 });
    } else {
      toast('Location not available');
    }
    return;
  }

  /* Fly to player (from sheet) */
  const flyP = e.target.closest('[data-fly-player]');
  if(flyP){ flyToPlayer(flyP.dataset.flyPlayer); return; }

  /* Fly to court */
  const flyC = e.target.closest('[data-fly-court]');
  if(flyC){
    if(APP.screen !== 'app' || APP.tab !== 'home'){
      APP.screen = 'app'; APP.tab = 'home'; render();
      setTimeout(() => flyToCourt(flyC.dataset.flyCourt), 300);
    } else {
      flyToCourt(flyC.dataset.flyCourt);
    }
    return;
  }

  /* Fly to shop */
  const flyS = e.target.closest('[data-fly-shop]');
  if(flyS){ flyToShop(flyS.dataset.flyShop); return; }

  /* Fly to player from players tab */
  const flyPT = e.target.closest('[data-fly-player-tab]');
  if(flyPT){
    APP.screen='app'; APP.tab='home'; render();
    setTimeout(() => flyToPlayer(flyPT.dataset.flyPlayerTab), 300);
    return;
  }

  /* Challenge / request */
  const req = e.target.closest('[data-request]');
  if(req){
    challengePopup(req.dataset.request);
    return;
  }

  /* Send challenge confirmation */
  const sendChal = e.target.closest('[data-send-challenge]');
  if(sendChal){
    closeLayer();
    toast('Challenge sent 🎾');
    return;
  }

  /* Chat popup trigger */
  const chat = e.target.closest('[data-chat]');
  if(chat){ chatPopup(chat.dataset.chat); return; }

  /* Send chat */
  const sendChat = e.target.closest('[data-send-chat]');
  if(sendChat){
    const msg = $('#chat-msg');
    if(msg && msg.value.trim().length === 0){ toast('Type a message'); return; }
    closeLayer();
    toast('Message sent 💬');
    return;
  }

  /* Book court */
  const book = e.target.closest('[data-book-court]');
  if(book){
    bookCourtPopup(book.dataset.bookCourt);
    return;
  }

  /* Confirm booking */
  const confirmBook = e.target.closest('[data-confirm-booking]');
  if(confirmBook){
    const c = DB.courts.find(x => x.id === confirmBook.dataset.confirmBooking);
    if(c && me().wallet >= c.price){
      me().wallet -= c.price;
      closeLayer();
      toast(`Booked ${c.name} · ${money(c.price)}`);
      if(APP.tab === 'profile') render();
    } else {
      toast('Insufficient wallet balance');
    }
    return;
  }

  /* Book day/time chips */
  const bookDay = e.target.closest('[data-book-day]');
  if(bookDay){
    bookDay.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('is-on'));
    bookDay.classList.add('is-on');
    return;
  }
  const bookTime = e.target.closest('[data-book-time]');
  if(bookTime){
    bookTime.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('is-on'));
    bookTime.classList.add('is-on');
    return;
  }

  /* Shop — buy */
  const buy = e.target.closest('[data-buy]');
  if(buy){ buyShopPopup(buy.dataset.buy); return; }

  /* Contact seller */
  const contact = e.target.closest('[data-contact-seller]');
  if(contact){
    const s = DB.shop.find(x => x.id === contact.dataset.contactSeller);
    const seller = s && DB.users.find(u => u.id === s.sellerId);
    closeLayer();
    if(seller) toast(`Messaged ${seller.name.split(' ')[0]} about ${s.title.split(' ')[0]}…`);
    return;
  }

  /* Sell item */
  if(e.target.closest('[data-sell-item]')){
    sellItemPopup();
    return;
  }

  /* Submit listing */
  const submitListing = e.target.closest('[data-submit-listing]');
  if(submitListing){
    const title = $('#sell-title')?.value.trim();
    const price = parseFloat($('#sell-price')?.value||'0');
    const cond = $('#sell-cond')?.value || 'Used';
    if(!title || !price){ toast('Fill title and price'); return; }
    const id = 's' + (DB.shop.length+1) + Date.now().toString(36).slice(-3);
    DB.shop.unshift({
      id, title, price, cond,
      emoji:'🎾', hue:158, sellerId:'me', place: me().city || 'Accra',
      lat: me().lat || ACCRA_CENTER.lat, lng: me().lng || ACCRA_CENTER.lng
    });
    closeLayer();
    toast('Listing published 🎾');
    render();
    return;
  }

  /* Notifications */
  if(e.target.closest('[data-notifications]')){
    sheetPopup({
      title: 'Notifications',
      body: `<div class="notif-row"><b>Maya O.</b> challenged you · 5m</div>
             <div class="notif-row"><b>Stanchart</b> booking confirmed · 1h</div>
             <div class="notif-row"><b>New listing</b> near East Legon · 2h</div>`,
      actions: `<button class="btn btn--primary btn--block" data-close>Close</button>`
    });
    return;
  }

  /* Top up */
  if(e.target.closest('[data-topup]')){
    sheetPopup({
      title: 'Top up wallet',
      body: `<p>Choose amount. Funds used for court bookings, entries and gear.</p>
        <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
          ${[10,25,50,100].map(v=>`<button class="chip" data-topup-amount="${v}">$${v}</button>`).join('')}
        </div>`,
      actions: `<button class="btn btn--ghost" data-close>Cancel</button>
        <button class="btn btn--primary" data-confirm-topup>Add $25</button>`
    });
    return;
  }
  const topupAmt = e.target.closest('[data-topup-amount]');
  if(topupAmt){
    topupAmt.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('is-on'));
    topupAmt.classList.add('is-on');
    const btn = $('[data-confirm-topup]');
    if(btn) btn.textContent = 'Add $'+topupAmt.dataset.topupAmount;
    return;
  }
  const confirmTopup = e.target.closest('[data-confirm-topup]');
  if(confirmTopup){
    const onChip = $('[data-topup-amount].is-on');
    const amt = onChip ? parseInt(onChip.dataset.topupAmount) : 25;
    me().wallet += amt;
    closeLayer();
    toast(`Wallet topped up +$${amt}`);
    if(APP.tab==='profile') render();
    return;
  }

  /* Edit profile */
  if(e.target.closest('[data-edit-profile]')){
    sheetPopup({
      title: 'Edit profile',
      body: `<label class="form-label">Name</label><input class="form-input" id="edit-name" value="${escapeHTML(me().name||'')}">
             <label class="form-label" style="margin-top:12px">City</label><input class="form-input" id="edit-city" value="${escapeHTML(me().city||'')}">`,
      actions: `<button class="btn btn--ghost" data-close>Cancel</button>
        <button class="btn btn--primary" data-save-profile>Save</button>`
    });
    return;
  }
  if(e.target.closest('[data-save-profile]')){
    const n = $('#edit-name')?.value.trim();
    const c = $('#edit-city')?.value.trim();
    if(n) { me().name = n; me().initials = n.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase(); }
    if(c) me().city = c;
    closeLayer(); render(); toast('Profile updated');
    return;
  }

  /* Settings items */
  const settings = e.target.closest('[data-settings-item]');
  if(settings){
    const item = settings.dataset.settingsItem;
    if(item === 'location'){
      if(APP.geoStatus === 'denied'){
        toast('Open browser settings → allow location for this site');
      } else {
        toast('GPS: ' + (APP.geoStatus || 'checking'));
        if(APP.map) APP.map.locate({ setView: true, maxZoom: 16 });
      }
    } else if(item === 'notifications'){
      toast('Match invites, chats: ON');
    } else {
      toast('RUBIX Tennis 2.0 · Accra');
    }
    return;
  }

  /* Tournament tap */
  const tourney = e.target.closest('[data-tourney]');
  if(tourney){
    const t = DB.tournaments.find(x => x.id === tourney.dataset.tourney);
    if(t){
      sheetPopup({
        title: t.name,
        body: `<div class="popup__sub">${fmtDate(t.date)} · ${t.filled}/${t.slots} slots</div>
          <div style="margin-top:12px;font-size:26px;font-weight:900;letter-spacing:-.03em">${money(t.prize)}</div>
          <div class="popup__sub">Prize pool</div>`,
        actions: `<button class="btn btn--ghost" data-close>Close</button>
          <button class="btn btn--primary" data-join-tourney="${t.id}">Join · $5</button>`
      });
    }
    return;
  }
  const joinTourney = e.target.closest('[data-join-tourney]');
  if(joinTourney){
    closeLayer();
    toast('Registered for tournament 🏆');
    return;
  }

  /* Scrim / close */
  if(e.target.closest('[data-close]')){ closeLayer(); return; }
});

/* Keyboard: Escape closes popups */
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLayer(); });

/* ── Boot ───────────────────────────────────────────── */
(function boot(){
  APP.screen = me().profileComplete ? 'app' : 'gate';
  render();
})();
