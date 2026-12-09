/* ============================================================
   RUBIX TENNIS 2.0 — app.js
   ────────────────────────────────────────────────────────────
   SECTION 1  : Icons
   SECTION 2  : Utilities
   SECTION 3  : Data models (completed — truncation filled)
   SECTION 3.5: Role verification badges  (NEW)
   SECTION 3.6: Geolocation              (NEW)
   SECTION 8  : Router / Render / Boot    (NEW skeleton)
   ────────────────────────────────────────────────────────────
   MISSING (paste from your full copy):
     Section 4  Session · Wallet · Monetization
     Section 5  Tournament engine
     Section 6  Chat engine
     Section 7  Match verification engine
     + per-view render functions
   ============================================================ */

/* ============================================================
   SECTION 1 — ICONS  (unchanged from your file)
   ============================================================ */
const ICONS = {
  pin:'<path d="M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5Z"/><circle cx="12" cy="10" r="2.6"/>',
  trophy:'<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0V4Z"/><path d="M7.5 5.5H4.5v1.8a3.2 3.2 0 0 0 3.2 3.2M16.5 5.5h3v1.8a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 14v3.5M9 20.5h6M10.2 17.5h3.6"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="M5.3 6.4A9 9 0 0 1 12 21M18.7 6.4A9 9 0 0 0 12 21"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-3.9 3.4-6 7.5-6s7.5 2.1 7.5 6"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2.2"/>',
  back:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16.5 16.5"/>',
  star:'<path d="m12 3.5 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.5l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.5Z"/>',
  chev:'<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  plus:'<path d="M12 5.5v13M5.5 12h13"/>',
  minus:'<path d="M5.5 12h13"/>',
  send:'<path d="M20.5 3.5 3.5 10.5l7 2.5 2.5 7 7.5-16.5Z"/>',
  chat:'<path d="M20.5 12c0 4.1-3.8 7.4-8.5 7.4-1 0-2-.15-2.9-.42L4.5 20.5l1.3-3.6A6.9 6.9 0 0 1 3.5 12C3.5 7.9 7.3 4.6 12 4.6s8.5 3.3 8.5 7.4Z"/>',
  check:'<path d="M5 12.8 9.6 17.4 19 7.5"/>',
  calendar:'<rect x="3.5" y="5.5" width="17" height="15" rx="3.5"/><path d="M3.5 10.5h17M8.5 3.5v4M15.5 3.5v4"/>',
  bolt:'<path d="M13.5 3 5 13.5h6L10.5 21 19 10.5h-6L13.5 3Z"/>',
  shield:'<path d="M12 3.5 5 6.5v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5v-5l-7-3Z"/>',
  shield2:'<path d="M12 3.5 5 6.5v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5v-5l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  gift:'<rect x="3.5" y="8.5" width="17" height="12" rx="3"/><path d="M3.5 12.5h17M12 8.5v12"/><path d="M12 8.5S10.5 4 8 4a2.2 2.2 0 0 0 0 4.5M12 8.5S13.5 4 16 4a2.2 2.2 0 0 1 0 4.5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  undo:'<path d="M3.5 8.5h10a6.5 6.5 0 0 1 0 13H8"/><path d="M8 4 3.5 8.5 8 13"/>',
  redo:'<path d="M20.5 8.5h-10a6.5 6.5 0 0 0 0 13H16"/><path d="M16 4l4.5 4.5L16 13"/>',
  trash:'<path d="M4.5 6.5h15M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5M6.5 6.5 7.5 20a2 2 0 0 0 2 1.9h5a2 2 0 0 0 2-1.9l1-13.5"/>',
  edit:'<path d="M12 20.5h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5l-4 1 1-4 12-12Z"/>',
  camera:'<path d="M4.5 7.5h3l2-2.5h5l2 2.5h3a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5Z"/><circle cx="12" cy="13" r="3.5"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="3"/><path d="M22 19c0-2.8-2.2-4.5-5-4.5"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  power:'<path d="M18.4 6.6a9 9 0 1 1-12.8 0"/><path d="M12 3v9"/>',
  clipboard:'<rect x="5.5" y="4.5" width="13" height="16" rx="2.5"/><path d="M9 4.5V3.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 3.5v1M9 10.5h6M9 14.5h4"/>',
  megaphone:'<path d="M3.5 11v2a1.5 1.5 0 0 0 1.5 1.5h1.5L11 18v-12L6.5 9.5H5A1.5 1.5 0 0 0 3.5 11Z"/><path d="M15 8.5a4.5 4.5 0 0 1 0 7M18 6a8 8 0 0 1 0 12"/>',
  wallet:'<rect x="3.5" y="6.5" width="17" height="13" rx="3"/><path d="M3.5 10.5h17M16 15h1.5"/>',
  cloud:'<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A3.5 3.5 0 0 1 19 18H7Z"/>',
  fire:'<path d="M12 21c3.9 0 7-2.6 7-6.5 0-3-2-4.5-3-6.5-1 3-2.5 3.5-3 2 .5-3-1-5.5-3-7-.5 3-3 4-3 6.5S5.5 14 5 15c0 3.5 3.1 6 7 6Z"/>',
  image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="m4.5 17 5-5 4 4 3-2.5 3.5 3.5"/>',
  filter:'<path d="M3.5 6.5h17M6.5 12h11M10 17.5h4"/>',
  alert:'<path d="M12 3.5 3 20h18L12 3.5Z"/><path d="M12 9.5v4M12 17h0"/>',
  heart:'<path d="M12 20.5s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10.5c0 5.5-7 10-7 10Z"/>',
  comment:'<path d="M20.5 12c0 4.1-3.8 7.4-8.5 7.4-1 0-2-.15-2.9-.42L4.5 20.5l1.3-3.6A6.9 6.9 0 0 1 3.5 12C3.5 7.9 7.3 4.6 12 4.6s8.5 3.3 8.5 7.4Z"/>',
  share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.5 10.5 15.5 7M8.5 13.5l7 3.5"/>',
  block:'<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>',
  flag:'<path d="M5 21V4M5 4h13l-2.5 4L18 12H5"/>',
  chart:'<path d="M3.5 20.5h17"/><rect x="5.5" y="12" width="3" height="6" rx="1"/><rect x="10.5" y="7" width="3" height="11" rx="1"/><rect x="15.5" y="3" width="3" height="15" rx="1"/>',
  smartphone:'<rect x="6.5" y="3.5" width="11" height="17" rx="2.5"/><path d="M11 18h2"/>',
  mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 5 7.5-5"/>',
  bell:'<path d="M18 16V11a6 6 0 1 0-12 0v5l-2 3h16l-2-3ZM10 21h4"/>',
  moon:'<path d="M20 15A8 8 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  rainfall:'<path d="M7 14a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A3.5 3.5 0 0 1 19 14"/><path d="M8 18l-1 2M12 18l-1 2M16 18l-1 2"/>',
  key:'<circle cx="8" cy="14.5" r="3.5"/><path d="m10.5 12 8-8M16.5 6l2 2M14.5 8l2 2"/>',
  briefcase:'<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5v-2a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3.5 13h17"/>',
  crown:'<path d="M3 8.5l3 9h12l3-9-5 3-4-6-4 6-5-3Z"/>',
  gift2:'<rect x="3.5" y="8.5" width="17" height="12" rx="2.5"/><path d="M3.5 13h17M12 8.5v12M12 8.5S10.5 4 8 4a2.2 2.2 0 0 0 0 4.5M12 8.5S13.5 4 16 4a2.2 2.2 0 0 1 0 4.5"/>',
  dots:'<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  whistle:'<path d="M13 8h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1"/><path d="M13 8 8 5v10l5-3"/><circle cx="8" cy="15" r="4"/>'
};
function ico(n, cls){
  return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||'')+'</svg>';
}

/* ============================================================
   SECTION 2 — UTILITIES  (unchanged)
   ============================================================ */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const fmt = (n) => n.toLocaleString();
const money = (n) => '$' + (Math.round(n*100)/100).toFixed(2).replace(/\.00$/, '');
const now = () => Date.now();
const uid = (p) => (p || 'x') + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4);
const daysFromNow = (d) => new Date(now() + d*86400000);
const fmtDate = (d) => new Date(d).toLocaleDateString('en', {month:'short', day:'numeric'});
const timeAgo = (ts) => {
  const s = Math.floor((now() - ts)/1000);
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s/60) + 'm ago';
  if (s < 86400) return Math.floor(s/3600) + 'h ago';
  return Math.floor(s/86400) + 'd ago';
};
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

/* ============================================================
   SECTION 3 — DATA MODELS
   ============================================================ */
function img(seed, w, h){
  return 'https://picsum.photos/seed/rubix-' + encodeURIComponent(seed) + '/' + w + '/' + h;
}

const PLATFORM = {
  owner: 'RUBIX Ventures',
  feePct: {
    request: 0, chat: 0,
    court: 10, coach: 12,
    tournament: 15, vendorListing: 0,
    shopSale: 8, communityJoin: 5
  },
  flatFees: {
    requestPlayer: 0.99,
    unlockChat: 1.99,
    vendorListing: 4.99,
    tournamentHost: 9.99,
    communityCreate: 14.99,
    priorityBooking: 2.99
  },
  revenue: 0,
  history: []
};

const DB = {
  users: [],
  courts: [],
  communities: [],
  shop: [],
  lostFound: [],
  tournaments: [],
  chats: [],
  feed: [],
  posts: [],
  reports: [],
  transactions: [],
  pending: { vendors:[], communities:[], coaches:[], courts:[] }
};

const ADMINS = [
  { id:'admin', email:'admin@rubix.app', pin:'1234', name:'Administrator',
    initials:'AD', hue:0, photo:42, isDefault:true, createdAt:'2024-01-01', lastLogin:null }
];

function mkUser(o){
  const initials = (o.name || '? ?').split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
  return Object.assign({
    id: o.id, name: o.name, initials,
    hue: o.hue != null ? o.hue : 158,
    city: o.city || 'Accra', region: o.region || 'Greater Accra',
    level: o.level || '3.5', hand: o.hand || 'Right',
    surface: o.surface || 'Hard', club: o.club || 'RUBIX Club',
    status: o.status || 'Available now', avail: o.avail || 'on',
    role:'user', vendorStatus:'none',
    verified:false, idVerified:false, photoVerified:false,
    bio:'', interests:['Singles','Social'],
    playstyle:['Baseliner'],
    memberSince: o.memberSince || '2024',
    idNumber: o.idNumber || 'RT-' + String(1000 + Math.floor(Math.random()*8999)),
    points: o.points || 800, dist: o.dist || 500,
    isNational:false, rankN:null, rankG:null,
    move:'up', moveBy:1,
    coachCourt:null, communityId:null,
    wallet: o.wallet != null ? o.wallet : 0,
    earnings: 0,
    streaks:{ current:0, longest:0 },
    badges:[],
    profileComplete: o.profileComplete === true,
    avatarDataUrl: null,
    coverDataUrl: null,
    posts: o.posts || [],
    notifPrefs:{ push:true, email:false, nearby:true, requests:true, chat:true,
      bookings:true, community:true, quietHours:false },
    safety:{ emergencyContact:'', shareLocationBeforeMatch:true, blocked:[] },
    stats:{ played:0, wins:0, losses:0 },
    matches:[],
    photo:(Math.random()*1000)|0
  }, o);
}

DB.users.push(mkUser({
  id:'me',
  name:'',
  hue:158,
  profileComplete: false,
  wallet: 24.50
}));

const RAW = [
  {id:'p1',name:'Maya Okafor',hue:150,level:'4.5',dist:120,status:'Available now',avail:'on',hand:'Right',surface:'Hard',region:'Greater Accra',city:'East Legon',points:2450,isNational:true,rankN:4,move:'up',moveBy:3,communityId:'k1'},
  {id:'p2',name:'Diego Marín',hue:18,level:'4.0',dist:240,status:'In 1 hour',avail:'soon',hand:'Left',surface:'Clay',region:'Greater Accra',city:'Osu',points:1980,isNational:true,rankN:6,move:'up',moveBy:1},
  {id:'p3',name:'Aiko Tanaka',hue:280,level:'5.0',dist:480,status:'Available now',avail:'on',hand:'Right',surface:'Hard',region:'Greater Accra',city:'Airport Hills',points:3120,isNational:true,rankN:2,move:'down',moveBy:1},
  {id:'p4',name:'Sam Whitfield',hue:210,level:'3.5',dist:90,status:'Busy',avail:'off',hand:'Right',surface:'Grass',region:'Central',city:'Cape Coast',points:1120,move:'down',moveBy:2,role:'coach',coachCourt:'c1'},
  {id:'p5',name:'Lena Fischer',hue:330,level:'4.5',dist:350,status:'Available now',avail:'on',hand:'Left',surface:'Clay',region:'Greater Accra',city:'Labone',points:2510,isNational:true,rankN:3,move:'up',moveBy:4,communityId:'k3'},
  {id:'p6',name:'Kwame Mensah',hue:96,level:'4.0',dist:620,status:'Tomorrow',avail:'soon',hand:'Right',surface:'Hard',region:'Ashanti',city:'Kumasi',points:1740,isNational:true,rankN:7,move:'up',moveBy:2},
  {id:'p7',name:'Priya Raman',hue:255,level:'3.5',dist:180,status:'Available now',avail:'on',hand:'Right',surface:'Clay',region:'Greater Accra',city:'Madina',points:1290,move:'down',moveBy:1},
  {id:'p8',name:'Noah Bergström',hue:195,level:'5.5',dist:900,status:'Available now',avail:'on',hand:'Right',surface:'Hard',region:'Greater Accra',city:'Cantonments',points:3880,isNational:true,rankN:1,move:'up',moveBy:1},
  {id:'p9',name:'Zara Haddad',hue:42,level:'4.0',dist:430,status:'In 30 min',avail:'soon',hand:'Left',surface:'Hard',region:'Northern',city:'Tamale',points:1830,isNational:true,rankN:8,move:'down',moveBy:3},
  {id:'p10',name:'Tomás Silva',hue:6,level:'3.0',dist:760,status:'Available now',avail:'on',hand:'Right',surface:'Clay',region:'Central',city:'Winneba',points:860,move:'up',moveBy:5},
  {id:'p11',name:'Ivy Chen',hue:310,level:'4.5',dist:250,status:'Busy',avail:'off',hand:'Right',surface:'Hard',region:'Ashanti',city:'Obuasi',points:2290,isNational:true,rankN:5,move:'down',moveBy:1},
  {id:'p12',name:'Omar Diallo',hue:170,level:'3.5',dist:150,status:'Available now',avail:'on',hand:'Right',surface:'Hard',region:'Greater Accra',city:'Teshie',points:1350,move:'up',moveBy:2}
];
RAW.forEach(p => DB.users.push(mkUser(Object.assign({ profileComplete:true, verified:true }, p))));

function recomputeGeneralRanks(){
  const g = DB.users.filter(u => u.role !== 'admin' && !u.isNational && u.id !== 'me')
    .sort((a,b) => b.points - a.points);
  g.forEach((u,i) => u.rankG = i + 1);
}
recomputeGeneralRanks();

/* ---- Courts (truncation filled) ---- */
DB.courts = [
  {id:'c1',name:'Riverside Tennis Club',rating:4.8,price:18,dist:400,surface:'Hard',courtCount:6,hue:152,
   status:'approved',address:'12 Riverside Drive, East Legon',
   amenities:['Floodlights','Free parking','Pro shop','Locker rooms','Café'],
   coaches:[
     {id:'co1',userId:'p4',name:'Coach Nana A.',rate:35,spec:'Junior & adult fundamentals',exp:'12 yrs',verified:true},
     {id:'co2',userId:'p6',name:'Coach Elena R.',rate:42,spec:'Serve mechanics · WTA prep',exp:'9 yrs',verified:true}
   ], playersHere:['p1','p5','p7'], courtStatus:'open',
   bookings:[
     {id:'b1',userId:'me', time:'07:00', duration:'90 min', status:'upcoming', date:'Today'},
     {id:'b2',userId:'p1', time:'09:00', duration:'60 min', status:'active',   date:'Today'},
     {id:'b3',userId:'p2', time:'11:30', duration:'60 min', status:'upcoming', date:'Today'},
     {id:'b4',userId:'p5', time:'15:00', duration:'90 min', status:'completed',date:'Today'}
   ]},
  {id:'c2',name:'Northgate Park Courts',rating:4.3,price:10,dist:700,surface:'Hard',courtCount:4,hue:96,
   status:'approved',address:'Northgate Park, Osu',
   amenities:['Floodlights','Changing rooms','Water fountain'],
   coaches:[{id:'co3',userId:'p12',name:'Coach Ama D.',rate:28,spec:'Cardio tennis & beginners',exp:'5 yrs',verified:true}],
   playersHere:['p2','p12'], courtStatus:'open',
   bookings:[
     {id:'b5',userId:'p12', time:'08:00', duration:'60 min', status:'upcoming', date:'Tomorrow'}
   ]},
  {id:'c3',name:'Achimota Community Courts',rating:4.0,price:6,dist:1200,surface:'Clay',courtCount:3,hue:24,
   status:'approved',address:'Achimota, Accra',
   amenities:['Floodlights','Outdoor shower'],
   coaches:[], playersHere:['p10'], courtStatus:'closed',
   bookings:[]}
];

/* ---- Communities ---- */
DB.communities = [
  {id:'k1',name:'East Legon Tennis',hue:150,memberCount:248,creatorId:'p1',
   description:'Weekly socials + ladder.',joined:false},
  {id:'k3',name:'Labone Smashers',hue:330,memberCount:121,creatorId:'p5',
   description:'Competitive doubles crew.',joined:false}
];

/* ---- Shop ---- */
DB.shop = [
  {id:'s1',name:'RUBIX Pro Racquet',price:189,hue:150,vendorId:'v1',stock:14,imgSeed:'racket1'},
  {id:'s2',name:'Tour Grade Balls ×4',price:12,hue:96,vendorId:'v1',stock:80,imgSeed:'balls1'},
  {id:'s3',name:'Grip Tape (3-pack)',price:9,hue:280,vendorId:'v2',stock:45,imgSeed:'grip1'},
  {id:'s4',name:'Performance Tee',price:34,hue:18,vendorId:'v2',stock:22,imgSeed:'tee1'}
];

/* ---- Lost & Found ---- */
DB.lostFound = [
  {id:'lf1',type:'lost',  title:'Black Head Radical racquet', meta:'Riverside · 2 days ago', hue:210},
  {id:'lf2',type:'found', title:'Wilson bag with blue grip',  meta:'Northgate · yesterday',   hue:150},
  {id:'lf3',type:'lost',  title:'Apple Watch Series 8',        meta:'Achimota · 4 hrs ago',   hue:280}
];

/* ---- Tournaments (structure — engine in Section 5) ---- */
DB.tournaments = [
  {id:'t1',name:'RUBIX Open · Men\'s Singles',prize:1200,status:'open',hue:150,
   date: daysFromNow(6), slots:32, filled:18, fee:25, host:'RUBIX Ventures',
   bracket:[]},
  {id:'t2',name:'Accra Clay Classic',prize:800,status:'open',hue:24,
   date: daysFromNow(14), slots:16, filled:9, fee:20, host:'Riverside Tennis Club',
   bracket:[]},
  {id:'t3',name:'Junior Development Cup',prize:400,status:'soon',hue:280,
   date: daysFromNow(21), slots:24, filled:0, fee:12, host:'Northgate Park Courts',
   bracket:[]}
];

/* ---- Chats seed ---- */
DB.chats = [
  {id:'ch1',userId:'p1',unread:2,messages:[
    {from:'p1',text:'Hey! Still on for tomorrow 7am?',ts: now()-3600e3},
    {from:'me',text:'Yes — Riverside right?',ts: now()-3500e3},
    {from:'p1',text:'Perfect. Bring your A game 😄',ts: now()-350e3}
  ]},
  {id:'ch2',userId:'p4',unread:0,messages:[
    {from:'p4',text:'Session feedback is uploaded to your profile.',ts: now()-86400e3}
  ]}
];

/* ---- Feed (seed posts) ---- */
DB.feed = [
  {id:'f1',authorId:'p1',text:'Sunset rally at Riverside tonight — anyone up for doubles? 🎾',
   imageSeed:'riverside-sunset',ts: now()-1800e3,likes:[],comments:[]},
  {id:'f2',authorId:'p8',text:'Just wrapped my 5th straight win. That serve is finally clicking 🚀',
   imageSeed:null,ts: now()-5400e3,likes:['p1','p3'],comments:[]}
];

/* ============================================================
   SECTION 3.5 — ROLE VERIFICATION BADGES  (NEW)
   ------------------------------------------------------------
   Roles discussed in the share link: coach · pro · hitter · umpire
   + the implicit 'player' base role. Each role has a color, an
   icon and a label used inside row__title / post-card__name.
   ============================================================ */
const ROLES = {
  player: { label:'Player', color:'#7C8A99', icon:'user',    bg:'#EFF2EC' },
  coach:  { label:'Coach',  color:'#12924F', icon:'whistle', bg:'#DFF7E8' },
  pro:    { label:'Pro',    color:'#A56A00', icon:'crown',   bg:'#FFF3DE' },
  hitter: { label:'Hitter', color:'#0F6FCC', icon:'ball',    bg:'#E3F0FF' },
  umpire: { label:'Umpire', color:'#5B21B6', icon:'flag',    bg:'#EFE7FF' }
};

/* Roles are stored on user.roles = ['player','coach', ...]
   The badge renders inline next to the user's name. */
function roleBadges(user){
  const list = (user && user.roles && user.roles.length) ? user.roles : ['player'];
  return list.map(r => {
    const meta = ROLES[r]; if(!meta) return '';
    return '<span class="lvl" style="background:'+meta.bg+';color:'+meta.color+
      ';display:inline-flex;align-items:center;gap:3px">'+
      meta.label+'</span>';
  }).join(' ');
}

/* Convenience: does a user hold a role? */
function hasRole(user, role){
  return !!(user && user.roles && user.roles.includes(role));
}

/* ============================================================
   SECTION 3.6 — GEOLOCATION  (NEW)
   ------------------------------------------------------------
   Wraps watchPosition so the map view (Section 7 of the
   original file — MISSING) can subscribe once and receive
   continuous updates. Falls back to a static Accra point if
   permission is denied or the API is unavailable.
   ============================================================ */
const Geo = {
  supported: 'geolocation' in navigator,
  current: { lat: 5.6037, lng: -0.1870 },   // Accra fallback
  accuracy: null,
  watchId: null,
  _subs: new Set(),

  start(){
    if(!this.supported || this.watchId != null) return;
    try{
      this.watchId = navigator.geolocation.watchPosition(
        pos => {
          this.current  = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          this.accuracy = pos.coords.accuracy;
          this._emit();
        },
        err => {
          console.warn('[Geo] watch error:', err.message);
          this._emit();   // still emit fallback
        },
        { enableHighAccuracy:true, maximumAge:15000, timeout:20000 }
      );
    }catch(e){ console.warn('[Geo] not started:', e); }
  },

  stop(){
    if(this.watchId == null) return;
    try{ navigator.geolocation.clearWatch(this.watchId); }catch(e){}
    this.watchId = null;
  },

  onChange(fn){ this._subs.add(fn); fn(this.current); return () => this._subs.delete(fn); },

  _emit(){ this._subs.forEach(fn => { try{ fn(this.current); }catch(e){} }); }
};

/* ============================================================
   SECTION 8 — ROUTER / RENDER / BOOT  (NEW skeleton)
   ------------------------------------------------------------
   Minimal working shell so the file runs. Views marked
   [STUB] expect your full Section 4-7 code to replace them.
   ============================================================ */

const APP = {
  screen: 'gate',       // gate | onboarding | app
  tab: 'home',
  history: []
};

/* Toast helper (used everywhere) */
let _toastTimer = null;
function toast(msg){
  let el = $('#toast');
  if(!el){
    el = document.createElement('div');
    el.id = 'toast'; el.className = 'toast';
    $('#layer').appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('is-on'), 2200);
}

function me(){ return DB.users.find(u => u.id === 'me'); }

/* ---- Header ---- */
function renderHeader(){
  const hdr = $('#hdr');
  if(APP.screen === 'gate' || APP.screen === 'onboarding'){ hdr.innerHTML = ''; return; }

  const titles = {
    home:'Discover', players:'Players', courts:'Courts', tournaments:'Tournaments',
    chat:'Inbox', profile:'Profile', more:'More'
  };
  hdr.className = 'hdr hdr--solid';
  hdr.innerHTML = `
    <div class="hdr__title">${titles[APP.tab] || 'RUBIX'}</div>
    <div class="hdr__spacer"></div>
    <button class="icon-btn" id="btn-bell">${ico('bell')}</button>
  `;
}

/* ---- Tab bar ---- */
function renderTabs(){
  const tabs = $('#tabs');
  if(APP.screen !== 'app'){ tabs.innerHTML=''; tabs.style.display='none'; return; }
  tabs.style.display = '';
  const items = [
    ['home','grid','Home'],
    ['players','users','Players'],
    ['courts','pin','Courts'],
    ['tournaments','trophy','Trophy'],
    ['chat','chat','Inbox'],
    ['profile','user','Profile']
  ];
  tabs.innerHTML = items.map(([k,i,l]) => `
    <button class="tab ${APP.tab===k?'is-active':''}" data-tab="${k}">
      <span class="tab__ico">${ico(i)}</span>${l}
    </button>
  `).join('');
  tabs.querySelectorAll('.tab').forEach(b => {
    b.onclick = () => { APP.tab = b.dataset.tab; render(); };
  });
}

/* ---- Views ---- */
function viewGate(){
  return `
    <div class="gate">
      <div class="gate__inner">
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
      </div>
    </div>
  `;
}

function viewOnboarding(){
  const u = me();
  return `
    <div class="onboard-wrap">
      <div class="onboard-progress">
        <div class="onboard-progress__seg is-on"></div>
        <div class="onboard-progress__seg"></div>
        <div class="onboard-progress__seg"></div>
      </div>
      <div class="onboard-eyebrow">Step 1 of 3</div>
      <div class="onboard-title">Welcome to RUBIX.</div>
      <div class="onboard-sub">Tell us who you are — this is how other players will see you.</div>
      <div class="onboard-body">
        <div class="onboard-avatar-drop" id="ob-avatar">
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
    </div>
  `;
}

function viewHome(){
  const u = me();
  const nearby = DB.users.filter(x => x.id !== 'me' && x.avail === 'on')
    .sort((a,b) => a.dist - b.dist).slice(0,4);
  return `
    <div class="pad" style="padding-top:16px">
      <div class="ai-card">
        <div class="ai-card__inner">
          <div class="ai-card__eyebrow">${ico('bolt')} AI MATCHMAKER</div>
          <h3>Hi ${escapeHTML(u.name.split(' ')[0] || 'there')} — 4 players near you are available right now.</h3>
          <p>Tap Players to see them sorted by distance.</p>
        </div>
      </div>
      <div class="sec-title">Nearby now <small>${nearby.length} players</small></div>
      ${nearby.map(p => `
        <div class="row">
          <div class="av" style="--c1:hsl(${p.hue},60%,55%);--c2:hsl(${p.hue},60%,40%)">
            <span class="av__ini">${p.initials}</span>
          </div>
          <div class="row__main">
            <div class="row__title">${escapeHTML(p.name)} ${roleBadges(p)}</div>
            <div class="row__sub">
              <span class="lvl">${p.level}</span>
              <span class="dot dot--on"></span>${p.dist}m · ${p.surface}
            </div>
          </div>
          <button class="btn btn--primary btn--sm" data-request="${p.id}">Request</button>
        </div>
      `).join('')}
    </div>
  `;
}

function viewPlayers(){
  const list = DB.users.filter(u => u.id !== 'me' && u.role !== 'admin')
    .sort((a,b) => a.dist - b.dist);
  return `
    <div class="pad" style="padding-top:8px">
      <div class="search">${ico('search')}<input placeholder="Search players…" id="pl-search"></div>
      ${list.map(p => `
        <div class="row">
          <div class="av" style="--c1:hsl(${p.hue},60%,55%);--c2:hsl(${p.hue},60%,40%)">
            <span class="av__ini">${p.initials}</span>
          </div>
          <div class="row__main">
            <div class="row__title">${escapeHTML(p.name)} ${roleBadges(p)}</div>
            <div class="row__sub">
              <span class="dot dot--${p.avail === 'on' ? 'on' : p.avail === 'soon' ? 'soon' : 'off'}"></span>
              ${p.status} · ${p.dist}m · Lvl ${p.level}
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function viewCourts(){
  return `
    <div class="pad" style="padding-top:8px">
      ${DB.courts.map(c => `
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
        </div>
      `).join('')}
    </div>
  `;
}

function viewTournaments(){
  return `
    <div class="pad" style="padding-top:8px">
      ${DB.tournaments.map(t => `
        <div class="tourney-card">
          <div class="tourney-card__banner" style="--c1:hsl(${t.hue},55%,55%);--c2:hsl(${t.hue},55%,30%)">
            <div class="tourney-card__status">
              <span class="badge badge--${t.status === 'open' ? 'green' : 'amber'}">${t.status}</span>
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
        </div>
      `).join('')}
    </div>
  `;
}

function viewChat(){
  return `
    <div class="pad" style="padding-top:8px">
      ${DB.chats.map(c => {
        const u = DB.users.find(x => x.id === c.userId) || {};
        const last = c.messages[c.messages.length - 1] || {};
        return `
          <div class="chat-list-item">
            <div class="av" style="--c1:hsl(${u.hue||200},60%,55%);--c2:hsl(${u.hue||200},60%,40%)">
              <span class="av__ini">${u.initials||'?'}</span>
            </div>
            <div class="chat-list-item__main">
              <div class="chat-list-item__top">
                <div class="chat-list-item__name">${escapeHTML(u.name||'Unknown')}</div>
                <div class="chat-list-item__time">${last.ts ? timeAgo(last.ts) : ''}</div>
              </div>
              <div class="chat-list-item__preview">${escapeHTML(last.text||'')}</div>
            </div>
            ${c.unread ? `<div class="chat-list-item__unread">${c.unread}</div>` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function viewProfile(){
  const u = me();
  return `
    <div class="pad" style="padding-top:8px">
      <div class="hero" style="margin:0 -18px 18px">
        <div class="hero__cover"></div>
        <div class="hero__inner">
          <div class="hero__avatar-wrap">
            <div class="hero__avatar">
              <div class="av av--xl" style="--c1:hsl(${u.hue},60%,55%);--c2:hsl(${u.hue},60%,40%)">
                <span class="av__ini">${u.initials}</span>
              </div>
            </div>
          </div>
          <div class="hero__name">${escapeHTML(u.name || 'Your Name')}</div>
          <div class="hero__loc">${escapeHTML(u.city)} · Level ${u.level}</div>
          <div class="hero__chips">
            <span class="pill">${roleBadges(u)}</span>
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
    </div>
  `;
}

function viewMore(){
  return `
    <div class="pad" style="padding-top:8px">
      <div class="menu-row"><div class="menu-row__ico">${ico('settings')}</div>
        <div class="menu-row__main"><div class="menu-row__t">Settings</div>
        <div class="menu-row__s">Notifications, privacy</div></div></div>
      <div class="menu-row"><div class="menu-row__ico">${ico('shield')}</div>
        <div class="menu-row__main"><div class="menu-row__t">Safety</div>
        <div class="menu-row__s">Blocked users, emergency contact</div></div></div>
      <div class="menu-row"><div class="menu-row__ico">${ico('wallet')}</div>
        <div class="menu-row__main"><div class="menu-row__t">Wallet & payouts</div>
        <div class="menu-row__s">${money(me().wallet)} available</div></div></div>
    </div>
  `;
}

/* ---- Main render ---- */
function render(){
  renderHeader();
  renderTabs();
  const main = $('#main');

  if(APP.screen === 'gate'){ main.innerHTML = viewGate(); bindGate(); return; }
  if(APP.screen === 'onboarding'){ main.innerHTML = viewOnboarding(); bindOnboarding(); return; }

  const views = { home: viewHome, players: viewPlayers, courts: viewCourts,
    tournaments: viewTournaments, chat: viewChat, profile: viewProfile, more: viewMore };
  main.innerHTML = (views[APP.tab] || viewHome)();
}

function bindGate(){
  $$('[data-gate]').forEach(b => {
    b.onclick = () => {
      if(b.dataset.gate === 'player'){
        if(me().profileComplete){ APP.screen = 'app'; render(); }
        else { APP.screen = 'onboarding'; render(); }
      } else {
        toast('Admin login not wired in this skeleton');
      }
    };
  });
}

function bindOnboarding(){
  const nameEl = $('#ob-name');
  const cityEl = $('#ob-city');
  const lvlEl  = $('#ob-level');
  $('#ob-next').onclick = () => {
    const n = (nameEl.value || '').trim();
    if(n.length < 2){ toast('Please enter your name'); nameEl.focus(); return; }
    const u = me();
    u.name = n;
    u.initials = n.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
    u.city = (cityEl.value || u.city).trim();
    u.level = lvlEl.value;
    u.profileComplete = true;
    APP.screen = 'app';
    render();
    toast('Welcome to RUBIX 🎾');
  };
}

/* ---- Boot ---- */
(function boot(){
  // Start geolocation once (Section 3.6) — consumers subscribe via Geo.onChange.
  Geo.start();

  // Resume session if already complete
  APP.screen = me().profileComplete ? 'app' : 'gate';
  render();

  // Global delegation for request buttons
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-request]');
    if(btn){
      btn.classList.add('is-sent'); btn.textContent = 'Sent';
      toast('Request sent — good luck!');
    }
  });
})();
