/* RUBIX TENNIS 2.0 — app.js */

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
  crown:'<path d="M3 8.5l3 9h12l3-9-5 3-4-6-4 6-5-3Z"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>'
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

/* ── DATA ───────────────────────────────────────────── */
const DB = { users:[], courts:[], tournaments:[], chats:[] };
const ADMINS = [
  {id:'admin', email:'admin@rubix.app', pin:'1234', name:'Administrator', initials:'AD'}
];

function mkUser(o){
  const initials = (o.name||'? ?').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
  return Object.assign({
    id: o.id, name: o.name, initials,
    hue: o.hue!=null ? o.hue : 158,
    city: o.city || 'Accra', region: o.region || 'Greater Accra',
    level: o.level || '3.5', hand: o.hand || 'Right',
    surface: o.surface || 'Hard',
    status: o.status || 'Available', avail: o.avail || 'on',
    verified: o.verified === true,
    roles: o.roles || ['player'],
    utr: o.utr || 5.00, utrMove: o.utrMove || 0,
    wins: o.wins || 0, losses: o.losses || 0,
    points: o.points || 800, dist: o.dist || 500,
    isNational: o.isNational === true, rankN: o.rankN || null,
    move: o.move || 'up', moveBy: o.moveBy || 1,
    wallet: o.wallet != null ? o.wallet : 0,
    profileComplete: o.profileComplete === true,
    stats: { played: (o.wins||0)+(o.losses||0), wins: o.wins||0, losses: o.losses||0 }
  }, o);
}

DB.users.push(mkUser({id:'me', name:'', hue:158, profileComplete:false, wallet:24.50}));

const RAW = [
  {id:'p1',name:'Maya Okafor',hue:150,level:'4.5',utr:8.42,utrMove:0.15,
   wins:24,losses:11,dist:120,status:'Available',avail:'on',hand:'Right',
   surface:'Hard',city:'East Legon',points:2450,isNational:true,rankN:4,
   move:'up',moveBy:3,verified:true,roles:['player','hitter']},
  {id:'p2',name:'Diego Marín',hue:18,level:'4.0',utr:7.81,utrMove:-0.08,
   wins:19,losses:14,dist:240,status:'In 1 hour',avail:'soon',hand:'Left',
   surface:'Clay',city:'Osu',points:1980,isNational:true,rankN:6,
   move:'up',moveBy:1,verified:true,roles:['player']},
  {id:'p3',name:'Aiko Tanaka',hue:280,level:'5.0',utr:9.12,utrMove:0.22,
   wins:31,losses:7,dist:480,status:'Available',avail:'on',hand:'Right',
   surface:'Hard',city:'Airport Hills',points:3120,isNational:true,rankN:2,
   move:'down',moveBy:1,verified:true,roles:['player','pro']},
  {id:'p4',name:'Sam Whitfield',hue:210,level:'3.5',utr:5.94,utrMove:0.06,
   wins:12,losses:18,dist:90,status:'Coaching',avail:'off',hand:'Right',
   surface:'Grass',city:'Cape Coast',points:1120,move:'down',moveBy:2,
   verified:true,roles:['player','coach']},
  {id:'p5',name:'Lena Fischer',hue:330,level:'4.5',utr:8.05,utrMove:-0.11,
   wins:22,losses:13,dist:350,status:'Available',avail:'on',hand:'Left',
   surface:'Clay',city:'Labone',points:2510,isNational:true,rankN:3,
   move:'up',moveBy:4,verified:true,roles:['player','hitter']},
  {id:'p6',name:'Noah Bergström',hue:195,level:'5.5',utr:10.34,utrMove:0.31,
   wins:38,losses:5,dist:900,status:'Available',avail:'on',hand:'Right',
   surface:'Hard',city:'Cantonments',points:3880,isNational:true,rankN:1,
   move:'up',moveBy:1,verified:true,roles:['player','pro']}
];
RAW.forEach(p => DB.users.push(mkUser(Object.assign({profileComplete:true}, p))));

DB.courts = [
  {id:'c1',name:'Riverside Tennis Club',rating:4.8,price:18,dist:400,surface:'Hard',
   courtCount:6,hue:152,address:'12 Riverside Drive, East Legon',status:'open'},
  {id:'c2',name:'Northgate Park Courts',rating:4.3,price:10,dist:700,surface:'Hard',
   courtCount:4,hue:96,address:'Northgate Park, Osu',status:'open'},
  {id:'c3',name:'Achimota Community Courts',rating:4.0,price:6,dist:1200,surface:'Clay',
   courtCount:3,hue:24,address:'Achimota, Accra',status:'closed'}
];

DB.tournaments = [
  {id:'t1',name:"RUBIX Open · Men's Singles",prize:1200,status:'open',hue:150,
   date: now()+6*86400000, slots:32, filled:18, fee:25},
  {id:'t2',name:'Accra Clay Classic',prize:800,status:'open',hue:24,
   date: now()+14*86400000, slots:16, filled:9, fee:20},
  {id:'t3',name:'Junior Development Cup',prize:400,status:'soon',hue:280,
   date: now()+21*86400000, slots:24, filled:0, fee:12}
];

/* ── ROLE BADGES ────────────────────────────────────── */
const ROLES = {
  player: { label:'Player', color:'#7C8A99', bg:'#EFF2EC' },
  coach:  { label:'Coach',  color:'#12924F', bg:'#DFF7E8' },
  pro:    { label:'Pro',    color:'#A56A00', bg:'#FFF3DE' },
  hitter: { label:'Hitter', color:'#0F6FCC', bg:'#E3F0FF' },
  umpire: { label:'Umpire', color:'#5B21B6', bg:'#EFE7FF' }
};
function roleBadges(user){
  const list = (user && user.roles && user.roles.length) ? user.roles : ['player'];
  return list.filter(r=>r!=='player').map(r => {
    const m = ROLES[r]; if(!m) return '';
    return '<span class="lvl" style="background:'+m.bg+';color:'+m.color+'">'+m.label+'</span>';
  }).join(' ');
}

/* ── APP STATE ──────────────────────────────────────── */
const APP = { screen:'gate', tab:'home' };
function me(){ return DB.users.find(u => u.id==='me'); }

/* ── TOAST ──────────────────────────────────────────── */
let _toastTimer;
function toast(msg){
  let el = $('#toast');
  if(!el){
    el = document.createElement('div');
    el.id='toast'; el.className='toast';
    $('#layer').appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(()=>el.classList.remove('is-on'), 2200);
}

/* ── MAP POSITIONS ──────────────────────────────────── */
const PLAYER_POS = {
  p1:{left:'28%',top:'22%'}, p2:{left:'22%',top:'38%'},
  p3:{left:'70%',top:'20%'}, p5:{left:'55%',top:'40%'},
  p4:{left:'78%',top:'32%'}, p6:{left:'42%',top:'14%'}
};
const COURT_POS = {
  c1:{left:'18%',top:'28%'}, c2:{left:'68%',top:'42%'}, c3:{left:'84%',top:'18%'}
};

function courtMini(x,y,w,h){
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"
    fill="rgba(216,255,61,0.05)" stroke="rgba(216,255,61,0.35)" stroke-width="1"/>
    <line x1="${x}" y1="${y+h/2}" x2="${x+w}" y2="${y+h/2}"
      stroke="rgba(216,255,61,0.5)" stroke-width="1"/>
    <line x1="${x+w/2}" y1="${y+10}" x2="${x+w/2}" y2="${y+h-10}"
      stroke="rgba(216,255,61,0.2)" stroke-width="0.8"/></g>`;
}

function svgMap(){
  return `<svg class="mapv-bg" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="mv-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(216,255,61,.06)" stroke-width="1"/>
      </pattern>
      <linearGradient id="mv-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F1B2E"/><stop offset="100%" stop-color="#060B14"/>
      </linearGradient>
    </defs>
    <rect width="400" height="700" fill="url(#mv-bg)"/>
    <rect width="400" height="700" fill="url(#mv-grid)"/>
    <path d="M0 480 Q100 500 180 460 T400 500 L400 700 L0 700 Z"
      fill="rgba(30,74,122,.3)"/>
    <rect x="20" y="90" width="90" height="70" rx="8"
      fill="rgba(37,194,110,.07)" stroke="rgba(37,194,110,.18)"/>
    <rect x="250" y="330" width="110" height="90" rx="8"
      fill="rgba(37,194,110,.07)" stroke="rgba(37,194,110,.18)"/>
    <path d="M0 190 L400 230" stroke="rgba(255,255,255,.05)" stroke-width="12" stroke-linecap="round"/>
    <path d="M100 0 L140 700" stroke="rgba(255,255,255,.05)" stroke-width="10" stroke-linecap="round"/>
    <path d="M280 0 L250 700" stroke="rgba(255,255,255,.05)" stroke-width="10" stroke-linecap="round"/>
    ${courtMini(70,240,60,110)}${courtMini(280,190,60,110)}${courtMini(160,500,60,110)}
    <g opacity=".55" transform="translate(348 60)">
      <circle r="22" fill="none" stroke="rgba(216,255,61,.4)" stroke-width="1"/>
      <text x="0" y="4" text-anchor="middle" font-size="10" fill="#D8FF3D"
        font-family="Inter" font-weight="800">N</text>
    </g>
  </svg>`;
}

function playerPin(p){
  const pos = PLAYER_POS[p.id]; if(!pos) return '';
  const cls = p.avail==='on' ? '' : p.avail==='soon' ? 'mapv-pin--soon' : '';
  return `<button class="mapv-pin ${cls}" data-open-player="${p.id}"
    style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%);
           left:${pos.left};top:${pos.top}">
    <span class="mapv-pin__ring"></span>
    ${p.initials}<span class="mapv-pin__dot"></span>
  </button>`;
}

function courtPin(c){
  const pos = COURT_POS[c.id]; if(!pos) return '';
  return `<button class="mapv-pin mapv-pin--court" data-open-court="${c.id}"
    style="left:${pos.left};top:${pos.top}">${ico('ball')}</button>`;
}

function playerRow(p){
  const cls = p.utrMove>=0 ? 'up' : 'down';
  const arrow = p.utrMove>=0 ? '▲' : '▼';
  return `<div class="prow">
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
        <span class="prow__dist">${p.dist<1000?p.dist+'m':(p.dist/1000).toFixed(1)+'km'}</span>
      </div>
    </div>
    <button class="btn btn--primary btn--sm" data-request="${p.id}">Challenge</button>
  </div>`;
}

function playerCard(p){
  const cls = p.utrMove>=0 ? 'up' : 'down';
  const arrow = p.utrMove>=0 ? '▲' : '▼';
  return `<div class="player-card">
    <div class="av" style="--c1:hsl(${p.hue},60%,58%);--c2:hsl(${p.hue},60%,38%)">
      <span class="av__ini">${p.initials}</span></div>
    <div class="player-card__main">
      <div class="player-card__name">${escapeHTML(p.name)}
        ${p.verified?'<span class="verified">✓</span>':''}
        ${roleBadges(p)}</div>
      <div class="player-card__meta">
        <span class="utr">UTR ${p.utr.toFixed(2)}</span>
        <span class="utr-move ${cls}">${arrow} ${Math.abs(p.utrMove).toFixed(2)}</span>
        <span>${p.wins}W–${p.losses}L</span>
        <span>${p.surface} · Lvl ${p.level}</span>
      </div>
    </div>
    <div class="player-card__right">
      <div class="player-card__dist">${p.dist<1000?p.dist+'m':(p.dist/1000).toFixed(1)+'km'}</div>
      <button class="btn btn--primary btn--sm" data-request="${p.id}">Challenge</button>
    </div>
  </div>`;
}

/* ── HEADER / TABS ──────────────────────────────────── */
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
  $$('.tab').forEach(b => b.onclick = () => { APP.tab=b.dataset.tab; render(); });
}

/* ── VIEWS ──────────────────────────────────────────── */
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
  const avail = DB.users.filter(u => u.id!=='me' && u.roles).sort((a,b)=>a.dist-b.dist);
  const live = DB.users.filter(u => u.id!=='me' && u.avail==='on').length;
  return `<div class="mapv">
    ${svgMap()}
    <div class="mapv__pins">
      ${DB.courts.map(courtPin).join('')}
      ${avail.map(playerPin).join('')}
      <div class="mapv-me" style="left:50%;top:32%">
        <div class="mapv-me__ring"></div>
        <div class="mapv-me__dot"></div>
      </div>
    </div>
    <div class="mapv__top">
      <div class="mapv__search">${ico('search')}
        <input placeholder="Search courts, players…" readonly></div>
      <button class="mapv__filter">${ico('filter')}</button>
    </div>
    <div class="mapv__chips">
      <button class="mapv-chip is-on">All</button>
      <button class="mapv-chip">Players</button>
      <button class="mapv-chip">Courts</button>
      <button class="mapv-chip">Live</button>
    </div>
    <div class="mapv__sheet">
      <div class="mapv__handle"></div>
      <div class="mapv__sheet-head">
        <div>
          <div class="mapv__sheet-title">Near you</div>
          <div class="mapv__sheet-sub">${live} available · ${DB.courts.length} courts</div>
        </div>
      </div>
      <div class="mapv__scroll">
        ${avail.map(playerRow).join('')}
      </div>
    </div>
  </div>`;
}

function viewPlayers(){
  const live = [
    {p1:'Maya O.',p2:'Diego M.',score:'4–3 · 30–15',sets:'1–0',court:'Riverside C2',hue1:150,hue2:18},
    {p1:'Aiko T.',p2:'Lena F.', score:'6–4 · 2–1', sets:'1–0',court:'Northgate C1',hue1:280,hue2:330}
  ];
  const all = DB.users.filter(u => u.id!=='me' && u.roles).sort((a,b)=>b.utr-a.utr);
  return `<div class="section-pad">
    <div class="live-ticker">
      <div class="live-ticker__head">
        <span class="live-pulse"></span>
        <span class="live-ticker__title">LIVE NOW</span>
      </div>
      <div class="live-ticker__scroll">
        ${live.map(m=>`
          <div class="live-match">
            <div class="live-match__court">${m.court}</div>
            <div class="live-match__row">
              <span class="av av--xs" style="--c1:hsl(${m.hue1},60%,58%);--c2:hsl(${m.hue1},60%,38%)">
                <span class="av__ini">${m.p1.split(' ').map(x=>x[0]).join('')}</span></span>
              <span class="live-match__name">${m.p1}</span>
              <span class="live-match__score">${m.sets}</span>
            </div>
            <div class="live-match__row">
              <span class="av av--xs" style="--c1:hsl(${m.hue2},60%,58%);--c2:hsl(${m.hue2},60%,38%)">
                <span class="av__ini">${m.p2.split(' ').map(x=>x[0]).join('')}</span></span>
              <span class="live-match__name">${m.p2}</span>
              <span class="live-match__score">${m.score}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div class="sec-title">Your next match <small>Tomorrow 07:00</small></div>
    <div class="next-match">
      <div class="next-match__head">
        <span class="next-match__eyebrow">Riverside C2 · 90 min</span>
        <span class="next-match__when">Tomorrow 07:00</span>
      </div>
      <div class="next-match__players">
        <div class="next-match__side">
          <div class="av av--sm" style="--c1:hsl(${me().hue},60%,58%);--c2:hsl(${me().hue},60%,38%);margin:0 auto">
            <span class="av__ini">${me().initials||'?'}</span></div>
          <b>${escapeHTML(me().name||'You')}</b><small>You</small>
        </div>
        <div class="next-match__vs">VS</div>
        <div class="next-match__side">
          <div class="av av--sm" style="--c1:hsl(150,60%,58%);--c2:hsl(150,60%,38%);margin:0 auto">
            <span class="av__ini">MO</span></div>
          <b>Maya Okafor</b><small>UTR 8.42</small>
        </div>
      </div>
    </div>

    <div class="sec-title">Players near you <small>${all.length}</small></div>
    ${all.map(playerCard).join('')}
  </div>`;
}

function viewCourts(){
  return `<div class="pad" style="padding-top:14px">
    ${DB.courts.map(c=>`
      <div class="court-card">
        <div class="court-card__img" style="--c1:hsl(${c.hue},55%,55%);--c2:hsl(${c.hue},55%,35%)">
          <div class="court-card__price">${money(c.price)}<small>/hr</small></div>
        </div>
        <div class="court-card__body">
          <div class="court-card__name">${escapeHTML(c.name)}</div>
          <div class="court-card__meta">
            <span class="star">★</span>${c.rating}
            <span>${c.surface}</span>
            <span>${c.courtCount} courts</span>
            <span>${c.dist}m</span>
          </div>
        </div>
      </div>`).join('')}
  </div>`;
}

function viewTournaments(){
  return `<div class="pad" style="padding-top:14px">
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
  return `<div class="pad" style="padding-top:0">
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
    <div class="sec-title">Settings</div>
    <div class="menu-row">
      <div class="menu-row__ico">${ico('settings')}</div>
      <div class="menu-row__main">
        <div class="menu-row__t">Preferences</div>
        <div class="menu-row__s">Notifications, privacy</div>
      </div>
    </div>
    <div class="menu-row">
      <div class="menu-row__ico">${ico('shield')}</div>
      <div class="menu-row__main">
        <div class="menu-row__t">Safety</div>
        <div class="menu-row__s">Blocked users, emergency contact</div>
      </div>
    </div>
  </div>`;
}

/* ── RENDER ─────────────────────────────────────────── */
function render(){
  renderHeader();
  renderTabs();
  const main = $('#main');
  main.classList.toggle('main--map', APP.screen==='app' && APP.tab==='home');

  if(APP.screen === 'gate'){ main.innerHTML = viewGate(); bindGate(); return; }
  if(APP.screen === 'onboarding'){ main.innerHTML = viewOnboarding(); bindOnboarding(); return; }

  const views = {
    home: viewHome, players: viewPlayers, courts: viewCourts,
    tournaments: viewTournaments, profile: viewProfile
  };
  main.innerHTML = (views[APP.tab] || viewHome)();
}

/* ── BIND ───────────────────────────────────────────── */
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

/* ── BOOT ───────────────────────────────────────────── */
(function boot(){
  APP.screen = me().profileComplete ? 'app' : 'gate';
  render();

  document.addEventListener('click', e => {
    const reqBtn = e.target.closest('[data-request]');
    if(reqBtn){
      reqBtn.classList.add('is-sent');
      reqBtn.textContent = 'Sent';
      toast('Challenge sent 🎾');
      return;
    }
    const playerPin = e.target.closest('[data-open-player]');
    if(playerPin){
      const p = DB.users.find(u=>u.id===playerPin.dataset.openPlayer);
      if(p) toast(`${p.name} · UTR ${p.utr.toFixed(2)}`);
      return;
    }
    const courtPin = e.target.closest('[data-open-court]');
    if(courtPin){
      const c = DB.courts.find(x=>x.id===courtPin.dataset.openCourt);
      if(c) toast(`${c.name} · ${money(c.price)}/hr`);
      return;
    }
  });
})();
