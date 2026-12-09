/* ============================================================
   RUBIX TENNIS 2.0 — app.js
   Map engine: real-time geolocation + clustering + fly-to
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
  layers:'<path d="M12 3 2 9l10 6 10-6-10-6Z"/><path d="m2 15 10 6 10-6M2 12l10 6 10-6"/>'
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

/* ── REAL ACCRA DATA ────────────────────────────────── */
const DB = { users: [], courts: [], tournaments: [] };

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
  wallet:24.50, lat:5.5600, lng:-0.2050}));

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
   city:'Ridge',lat:5.5620,lng:-0.1980,verified:true,roles:['player','pro']}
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
   address:'North Ridge, Accra',lat:5.57201,lng:-0.19091}
];

DB.tournaments = [
  {id:'t1',name:"RUBIX Open · Men's Singles",prize:1200,status:'open',hue:150,
   date: now()+6*86400000, slots:32, filled:18},
  {id:'t2',name:'Accra Clay Classic',prize:800,status:'open',hue:24,
   date: now()+14*86400000, slots:16, filled:9}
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
  userMarker:null, accuracyCircle:null,
  tileLayer:null, layerControl:null,
  locateControl:null,
  watchId:null
};
function me(){ return DB.users.find(u => u.id==='me'); }

/* ── TOAST ──────────────────────────────────────────── */
let _toastTimer;
function toast(msg){
  let el = $('#toast');
  if(!el){ el = document.createElement('div'); el.id='toast'; el.className='toast'; $('#layer').appendChild(el); }
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(()=>el.classList.remove('is-on'), 2200);
}

/* ============================================================
   LEAFLET MAP ENGINE — real geolocation + clustering
   ============================================================ */

function destroyMap(){
  if(APP.watchId != null && APP.map){
    APP.map.stopLocate();
    APP.watchId = null;
  }
  if(APP.map){
    APP.map.remove();
  }
  APP.map = null;
  APP.markers = [];
  APP.clusterGroup = null;
  APP.userMarker = null;
  APP.accuracyCircle = null;
  APP.tileLayer = null;
  APP.layerControl = null;
  APP.locateControl = null;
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
          <div class="rx-popup__loc">${escapeHTML(p.city)}</div>
        </div>
      </div>
      <button class="btn btn--primary btn--sm btn--block" data-request="${p.id}">Challenge</button>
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
    </div>`;
}

function createClusterIcon(cluster){
  const count = cluster.getChildCount();
  const size = count < 10 ? 36 : count < 50 ? 42 : 48;
  return L.divIcon({
    html: `<div class="rx-cluster" style="width:${size}px;height:${size}px;font-size:${size*0.35}px">${count}</div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size/2, size/2]
  });
}

function initMap(){
  destroyMap();
  const mapEl = $('#map');
  if(!mapEl || typeof L === 'undefined') return;

  APP.map = L.map('map', {
    center: [5.5700, -0.1900],
    zoom: 13,
    zoomControl: false,
    attributionControl: true,
    preferCanvas: true,
    worldCopyJump: false,
    tap: false,
    zoomAnimation: true,
    fadeAnimation: true,
    markerZoomAnimation: true
  });

  /* ── Base layers ── */
  const darkLayer = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }
  );

  const streetsLayer = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }
  );

  darkLayer.addTo(APP.map);
  APP.tileLayer = darkLayer;

  /* ── Layer control (base map switcher) ── */
  APP.layerControl = L.control.layers(
    { 'Dark': darkLayer, 'Streets': streetsLayer },
    {},
    { position: 'topright', collapsed: true }
  ).addTo(APP.map);

  /* ── Scale bar ── */
  L.control.scale({ imperial: false, position: 'bottomright', maxWidth: 120 }).addTo(APP.map);

  /* ── Locate control ── */
  APP.locateControl = L.control.locate({
    position: 'bottomright',
    flyTo: true,
    keepCurrentZoomLevel: false,
    drawCircle: true,
    locateOptions: {
      enableHighAccuracy: true,
      watch: true,
      maximumAge: 15000,
      timeout: 20000
    },
    strings: { title: 'Find my location' },
    icon: 'locate'
  }).addTo(APP.map);

  /* ── Marker cluster group ── */
  APP.clusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 48,
    spiderfyOnMaxZoom: true,
    disableClusteringAtZoom: 17,
    chunkedLoading: true,
    chunkInterval: 200,
    chunkDelay: 50,
    iconCreateFunction: createClusterIcon
  });

  /* ── Court markers ── */
  DB.courts.forEach(c => {
    const html = `<div class="rx-pin rx-pin--court"
      style="--c1:hsl(${c.hue},55%,55%);--c2:hsl(${c.hue},55%,35%)">
      ${ico('ball')}</div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[38,38], iconAnchor:[19,19] });
    const m = L.marker([c.lat, c.lng], { icon, riseOnHover: true });
    m.bindPopup(buildCourtPopup(c), { className:'rx-leaflet-popup', maxWidth: 280, closeButton: true });
    m.on('click', () => {
      APP.map.flyTo([c.lat, c.lng], 15, { animate: true, duration: 0.8 });
    });
    APP.clusterGroup.addLayer(m);
    APP.markers.push(m);
  });

  /* ── Player markers ── */
  DB.users.filter(u => u.id !== 'me' && u.lat).forEach(p => {
    const cls = p.avail === 'on' ? '' : p.avail === 'soon' ? 'rx-pin--soon' : '';
    const html = `<div class="rx-pin ${cls}"
      style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)">
      ${p.initials}<span class="rx-pin__dot"></span></div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[44,44], iconAnchor:[22,22] });
    const m = L.marker([p.lat, p.lng], { icon, riseOnHover: true });
    m.bindPopup(buildPlayerPopup(p), { className:'rx-leaflet-popup', maxWidth: 280, closeButton: true });
    m.on('click', () => {
      APP.map.flyTo([p.lat, p.lng], 16, { animate: true, duration: 0.8 });
    });
    APP.clusterGroup.addLayer(m);
    APP.markers.push(m);
  });

  APP.map.addLayer(APP.clusterGroup);

  /* ── User "you are here" marker + accuracy circle ── */
  const meUser = me();
  const meIcon = L.divIcon({
    html: '<div class="rx-me"><div class="rx-me__ring"></div><div class="rx-me__dot"></div></div>',
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
  APP.userMarker = L.marker([meUser.lat, meUser.lng], {
    icon: meIcon,
    interactive: false,
    zIndexOffset: 1000
  }).addTo(APP.map);

  APP.accuracyCircle = L.circle([meUser.lat, meUser.lng], {
    radius: 0,
    color: '#D8FF3D',
    weight: 1,
    opacity: 0.4,
    fillColor: '#D8FF3D',
    fillOpacity: 0.08,
    dashArray: '4,6',
    interactive: false
  }).addTo(APP.map);

  /* ── Start watching position ── */
  startWatchingPosition();

  /* ── Trigger a locate once on boot ── */
  setTimeout(() => {
    APP.map.locate({ setView: false, maxZoom: 16 });
  }, 600);

  /* ── Invalidate size after layout ── */
  setTimeout(() => APP.map.invalidateSize(), 200);
}

/* ── Real-time position ── */
function startWatchingPosition(){
  if(!navigator.geolocation) return;
  if(APP.watchId != null) navigator.geolocation.clearWatch(APP.watchId);

  APP.watchId = navigator.geolocation.watchPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const acc = pos.coords.accuracy || 30;

      const meUser = me();
      meUser.lat = lat;
      meUser.lng = lng;

      if(APP.userMarker){
        APP.userMarker.setLatLng([lat, lng]);
      }
      if(APP.accuracyCircle){
        APP.accuracyCircle.setLatLng([lat, lng]);
        APP.accuracyCircle.setRadius(acc);
      }
    },
    err => {
      // Silent fail — locate control handles UI
    },
    { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 }
  );
}

/* ── Fly-to helpers ── */
function flyToPlayer(playerId){
  const p = DB.users.find(u => u.id === playerId);
  if(!p || !APP.map) return;
  APP.map.flyTo([p.lat, p.lng], 16, { animate: true, duration: 0.9 });
  // Open popup after fly ends
  const marker = APP.markers.find(m => {
    const ll = m.getLatLng();
    return Math.abs(ll.lat - p.lat) < 1e-6 && Math.abs(ll.lng - p.lng) < 1e-6;
  });
  if(marker){
    APP.map.once('moveend', () => marker.openPopup());
  }
}

function flyToCourt(courtId){
  const c = DB.courts.find(x => x.id === courtId);
  if(!c || !APP.map) return;
  APP.map.flyTo([c.lat, c.lng], 15, { animate: true, duration: 0.9 });
  const marker = APP.markers.find(m => {
    const ll = m.getLatLng();
    return Math.abs(ll.lat - c.lat) < 1e-6 && Math.abs(ll.lng - c.lng) < 1e-6;
  });
  if(marker){
    APP.map.once('moveend', () => marker.openPopup());
  }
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
    zone.addEventListener('touchstart', e => {
      dragging = true; startY = e.touches[0].clientY; startIdx = idx;
    }, {passive:true});
  }

  window.addEventListener('touchmove', e => {
    if(!dragging) return;
    const dy = e.touches[0].clientY - startY;
    if(dy > 60 && startIdx > 0) idx = startIdx - 1;
    else if(dy < -60 && startIdx < 2) idx = startIdx + 1;
  }, {passive:true});

  window.addEventListener('touchend', () => {
    if(dragging){ dragging = false; sheet.dataset.snap = snaps[idx]; }
  });

  zone?.addEventListener('click', () => {
    idx = (idx + 1) % 3;
    sheet.dataset.snap = snaps[idx];
  });
}

/* ── Map overlay ── */
function mapOverlayHTML(){
  return `
    <div class="map-overlay">
      <div class="map-search">
        <div class="map-search__field">
          ${ico('search')}
          <input placeholder="Search courts, players…" readonly>
        </div>
        <button class="map-search__btn">${ico('filter')}</button>
      </div>
      <div class="map-chips">
        <button class="map-chip is-on">All</button>
        <button class="map-chip">Players</button>
        <button class="map-chip">Courts</button>
        <button class="map-chip">Live</button>
      </div>
    </div>`;
}

/* ── Player row ── */
function playerRow(p){
  const cls = p.utrMove>=0 ? 'up' : 'down';
  const arrow = p.utrMove>=0 ? '▲' : '▼';
  return `<div class="prow" data-fly-player="${p.id}">
    <div class="av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)">
      <span class="av__ini">${p.initials}</span></div>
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
  return `
    <div id="map"></div>
    ${mapOverlayHTML()}
    <div class="live-strip">
      <div class="live-pill">
        <span class="live-pill__dot"></span>
        <span class="live-pill__text">Riverside · Maya O. vs Diego M.</span>
        <span class="live-pill__score">4–3</span>
      </div>
      <div class="live-pill">
        <span class="live-pill__dot"></span>
        <span class="live-pill__text">Northgate · Aiko T. vs Lena F.</span>
        <span class="live-pill__score">6–4</span>
      </div>
    </div>
    <div class="sheet" id="sheet" data-snap="half">
      <div class="sheet__handle-zone"><div class="sheet__handle"></div></div>
      <div class="sheet__head">
        <div>
          <div class="sheet__title">Near you</div>
          <div class="sheet__sub">${avail.length} players · ${DB.courts.length} courts</div>
        </div>
      </div>
      <div class="sheet__scroll">
        ${avail.map(playerRow).join('')}
      </div>
    </div>`;
}

function viewPlayers(){
  const all = DB.users.filter(u => u.id!=='me' && u.roles).sort((a,b)=>b.utr-a.utr);
  return `<div class="section-pad" style="padding-top:60px">
    <div class="sec-title">Players <small>${all.length}</small></div>
    ${all.map(p=>`
      <div class="player-card">
        <div class="av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)">
          <span class="av__ini">${p.initials}</span></div>
        <div class="player-card__main">
          <div class="player-card__name">${escapeHTML(p.name)}
            ${p.verified?'<span class="verified">✓</span>':''}
            ${roleBadges(p)}</div>
          <div class="player-card__meta">
            <span class="utr">UTR ${p.utr.toFixed(2)}</span>
            <span>${p.wins}W–${p.losses}L</span>
            <span>${p.surface} · Lvl ${p.level}</span>
          </div>
        </div>
        <button class="btn btn--primary btn--sm" data-request="${p.id}">Challenge</button>
      </div>`).join('')}
  </div>`;
}

function viewCourts(){
  return `<div class="pad" style="padding-top:60px">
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
        </div>
      </div>`).join('')}
  </div>`;
}

function viewTournaments(){
  return `<div class="pad" style="padding-top:60px">
    ${DB.tournaments.map(t=>`
      <div class="tourney-card">
        <div class="tourney-card__banner" style="--c1:hsl(${t.hue},55%,55%);--c2:hsl(${t.hue},55%,30%)">
          <div class="tourney-card__status">
            <span class="badge badge--${t.status==='open'?'green':'amber'}">${t.status}</span>
          </div>
          <div class="tourney-card__prize"><b>${money(t.prize)}</b><span>PRIZE POOL</span></div>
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

function viewProfile(){
  const u = me();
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
        </div>
        <div class="hero__name">${escapeHTML(u.name||'Your Name')}</div>
        <div class="hero__loc">${escapeHTML(u.city)} · Level ${u.level}</div>
        <div class="hero__chips">
          <span class="pill">${roleBadges(u)||'Player'}</span>
          <span class="pill">${u.hand}-handed</span>
          <span class="pill">${u.surface}</span>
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
      </div>
    </div>
  </div>`;
}

/* ── Header / tabs ──────────────────────────────────── */
function renderHeader(){
  const hdr = $('#hdr');
  if(APP.screen !== 'app'){ hdr.innerHTML=''; hdr.className=''; return; }
  hdr.className = 'hdr hdr--solid';
  const titles = {home:'', players:'Play', courts:'Courts', tournaments:'Trophy', profile:'Me'};
  hdr.innerHTML = `
    <div class="hdr__title">${titles[APP.tab]||''}</div>
    <div class="hdr__spacer"></div>
    <button class="icon-btn">${ico('bell')}</button>`;
}

function renderTabs(){
  const tabs = $('#tabs');
  if(APP.screen !== 'app'){ tabs.innerHTML=''; tabs.style.display='none'; return; }
  tabs.style.display = '';
  const items = [
    ['home','compass','Map'],
    ['players','users','Play'],
    ['courts','pin','Courts'],
    ['tournaments','trophy','Trophy'],
    ['profile','user','Me']
  ];
  tabs.innerHTML = items.map(([k,i,l])=>`
    <button class="tab ${APP.tab===k?'is-active':''}" data-tab="${k}">
      <span class="tab__ico">${ico(i)}</span>${l}
    </button>`).join('');
  $$('.tab').forEach(b => b.onclick = () => {
    APP.tab = b.dataset.tab;
    render();
  });
}

/* ── Render ─────────────────────────────────────────── */
function render(){
  renderHeader();
  renderTabs();
  const main = $('#main');
  const isMap = APP.screen==='app' && APP.tab==='home';
  main.classList.toggle('main--map', isMap);
  main.style.paddingTop = isMap ? '0' : '';

  if(APP.screen === 'gate'){ main.innerHTML = viewGate(); bindGate(); return; }
  if(APP.screen === 'onboarding'){ main.innerHTML = viewOnboarding(); bindOnboarding(); return; }

  const views = {home:viewHome, players:viewPlayers, courts:viewCourts,
    tournaments:viewTournaments, profile:viewProfile};
  main.innerHTML = (views[APP.tab] || viewHome)();

  if(isMap){
    requestAnimationFrame(() => { initMap(); initSheetSnap(); });
  }
}

/* ── Bind ───────────────────────────────────────────── */
function bindGate(){
  $$('[data-gate]').forEach(b => {
    b.onclick = () => {
      if(b.dataset.gate === 'player'){
        if(me().profileComplete){ APP.screen='app'; render(); }
        else { APP.screen='onboarding'; render(); }
      } else {
        toast('Admin login not wired in demo');
      }
    };
  });
}

function bindOnboarding(){
  const nameEl = $('#ob-name');
  const cityEl = $('#ob-city');
  const lvlEl  = $('#ob-level');
  $('#ob-next').onclick = () => {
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

/* ── Boot ───────────────────────────────────────────── */
(function boot(){
  APP.screen = me().profileComplete ? 'app' : 'gate';
  render();

  document.addEventListener('click', e => {
    const reqBtn = e.target.closest('[data-request]');
    if(reqBtn){
      reqBtn.classList.add('is-sent');
      reqBtn.textContent = 'Sent';
      toast('Challenge sent 🎾');
    }

    const flyPlayer = e.target.closest('[data-fly-player]');
    if(flyPlayer){
      flyToPlayer(flyPlayer.dataset.flyPlayer);
    }

    const flyCourt = e.target.closest('[data-fly-court]');
    if(flyCourt){
      if(APP.screen !== 'app'){ APP.screen = 'app'; APP.tab = 'home'; render(); }
      setTimeout(() => flyToCourt(flyCourt.dataset.flyCourt), 300);
    }
  });
})();
