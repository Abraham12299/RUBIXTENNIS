/* ============================================================
   RUBIX TENNIS — app.js
   ============================================================ */

/* ============================================================
   SECTION 1 — ICONS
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
  close:'<path d="M6 6l12 12M18 6 6 18"/>'
};
function ico(n, cls){
  return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||'')+'</svg>';
}

/* ============================================================
   SECTION 2 — UTILITIES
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
   SECTION 3 — DATA MODELS  (identical to your half 1)
   ============================================================ */
/* ... [PLATFORM, DB, ADMINS, mkUser, RAW, DB.users, recomputeGeneralRanks,
       DB.courts, DB.communities, DB.shop, DB.lostFound, seedTourneys,
       seedChats, seedFeed, seedPosts, DB.reports, DB.transactions,
       PLATFORM.revenue/history, DB.pending, genMatches — copy VERBATIM
       from your half-1 file. Nothing changes. Nothing to retype here.] ... */
/* ============================================================
   SECTION 16 — RANKINGS (completed)
   ============================================================ */
function rankListHTML(){
  const q = state.rankQuery.trim().toLowerCase();
  let list = DB.users.filter(u => u.id !== 'me' && u.role !== 'admin');
  if (state.rankList === 'national') list = list.filter(u => u.isNational);
  else list = list.filter(u => !u.isNational);
  if (state.rankRegion !== 'All') list = list.filter(u => u.region === state.rankRegion);
  if (state.rankLevel !== 'All'){
    const target = parseFloat(state.rankLevel);
    list = list.filter(u => Math.abs(parseFloat(u.level) - target) <= 0.5);
  }
  if (q) list = list.filter(u => u.name.toLowerCase().includes(q));
  list.sort((a,b) => b.points - a.points);

  if (!list.length){
    return '<div class="empty" style="padding:40px 20px"><div class="empty__ico">📊</div>No players match these filters.</div>';
  }

  return list.map((u, i) => {
    const rank = state.rankList === 'national' ? (u.rankN || i+1) : (i+1);
    const moveIcon = u.move === 'up' ? '▲' : u.move === 'down' ? '▼' : '–';
    const moveCls = u.move === 'up' ? 'color:#25C26E' : u.move === 'down' ? 'color:#F0553D' : 'color:#9AA7B4';
    return '<div class="rank-row" data-act="player" data-id="'+u.id+'">'+
      '<div class="rank-row__pos">'+rank+'</div>'+
      avatarHTML(u, 'av--sm')+
      '<div class="rank-row__main">'+
        '<div class="rank-row__name">'+u.name+
          (u.isNational ? '<span class="badge badge--green" style="font-size:8px;padding:2px 6px">NATIONAL</span>' : '')+
        '</div>'+
        '<div class="rank-row__meta">NTRP '+u.level+' · '+u.region+' · '+u.points.toLocaleString()+' pts</div>'+
      '</div>'+
      '<div class="rank-row__move" style="'+moveCls+'">'+moveIcon+(u.moveBy ? ' '+u.moveBy : '')+'</div>'+
    '</div>';
  }).join('');
}

function screenRankings(){
  const regions = ['All', ...new Set(DB.users.filter(u => u.role !== 'admin').map(u => u.region))];
  const levels = ['All','2.5','3.0','3.5','4.0','4.5','5.0','5.5'];
  return '<div class="pad">'+
    '<div class="seg">'+
      [['national','National'],['general','General']].map(([v,l]) =>
        '<button class="seg__b '+(state.rankList===v?'is-on':'')+'" data-act="ranklist" data-v="'+v+'">'+l+'</button>'
      ).join('')+
    '</div>'+
    '<div class="search">'+ico('search')+
      '<input data-input="rankQuery" value="'+escapeHTML(state.rankQuery)+'" placeholder="Search by name…">'+
    '</div>'+
    '<div class="chips chips--pad" style="padding-left:0">'+
      regions.map(r =>
        '<button class="chip '+(state.rankRegion===r?'is-on':'')+'" data-act="rankregion" data-v="'+r+'">'+r+'</button>'
      ).join('')+
    '</div>'+
    '<div class="chips chips--pad" style="padding-left:0">'+
      levels.map(l =>
        '<button class="chip '+(state.rankLevel===l?'is-on':'')+'" data-act="ranklevel" data-v="'+l+'">'+l+'</button>'
      ).join('')+
    '</div>'+
    '<div class="sec-title">'+(state.rankList === 'national' ? 'National team' : 'General pool')+'</div>'+
    rankListHTML()+
  '</div>';
}
/* ============================================================
   SECTION 17 — COURTS
   ============================================================ */
const TIMES = ['06:00','07:30','09:00','10:30','12:00','13:30','15:00','16:30','18:00','19:30','21:00'];

function screenCourts(){
  const list = DB.courts.filter(c => c.status === 'approved');
  return '<div class="pad">'+
    '<div class="search">'+ico('search')+
      '<input placeholder="Search courts…" data-input="courtQuery">'+
    '</div>'+
    '<div class="chips chips--pad" style="padding-left:0">'+
      '<button class="chip is-on">All surfaces</button>'+
      '<button class="chip">Hard</button>'+
      '<button class="chip">Clay</button>'+
      '<button class="chip">Indoor</button>'+
    '</div>'+
    list.map(c => {
      const c1 = 'hsl('+c.hue+' 60% 60%)';
      const c2 = 'hsl('+((c.hue+40)%360)+' 55% 42%)';
      return '<div class="court-card" data-act="court" data-id="'+c.id+'">'+
        '<div class="court-card__img" style="--c1:'+c1+';--c2:'+c2+'">'+
          '<img src="'+img('court-'+c.id,800,400)+'" alt="" loading="lazy" onerror="this.remove()">'+
          '<div class="court-card__price">$'+c.price+'<small>/hr</small></div>'+
        '</div>'+
        '<div class="court-card__body">'+
          '<div class="court-card__name">'+c.name+'</div>'+
          '<div class="court-card__meta">'+
            '<span><span class="star">★</span> '+c.rating.toFixed(1)+'</span>'+
            '<span>'+c.surface+'</span>'+
            '<span>'+c.courtCount+' courts</span>'+
            '<span>'+c.dist+' m</span>'+
          '</div>'+
          '<div class="court-card__addr">📍 '+c.address+'</div>'+
        '</div>'+
      '</div>';
    }).join('')+
  '</div>';
}

/* ============================================================
   SECTION 18 — COURT DETAIL + BOOKING
   ============================================================ */
function screenCourt(params){
  const c = courtById(params.id);
  if (!c) return '<div class="empty">Court not found.</div>';
  const c1 = 'hsl('+c.hue+' 62% 56%)';
  const c2 = 'hsl('+((c.hue+45)%360)+' 58% 34%)';
  const me = getMe();
  const date = state.booking.date;
  const time = state.booking.time;
  const weather = Weather.courtAdvice(c);

  const slots = TIMES.map(t => {
    const booked = (c.bookings || []).some(b => b.time === t && b.date === date && b.status !== 'cancelled');
    const on = state.booking.time === t;
    return '<button class="slot '+(booked?'is-off':'')+' '+(on?'is-on':'')+'"'+(booked?' disabled':'')+
      ' data-act="booktime" data-t="'+t+'">'+t+'</button>';
  }).join('');

  const coachesHTML = (c.coaches || []).map(co =>
    '<div class="row" data-act="coach" data-court="'+c.id+'" data-id="'+co.id+'">'+
      (userById(co.userId) ? avatarHTML(userById(co.userId), 'av--sm') : '')+
      '<div class="row__main">'+
        '<div class="row__title">'+co.name+(co.verified?' <span class="verified">✓</span>':'')+'</div>'+
        '<div class="row__sub">'+co.spec+' · $'+co.rate+'/hr</div>'+
      '</div>'+ico('chev')+
    '</div>'
  ).join('');

  const bookingsHTML = (c.bookings || []).filter(b => b.userId === 'me').map(b =>
    '<div class="notif-row">'+
      '<div class="notif-row__main">'+
        '<div class="notif-row__t">'+b.date+' · '+b.time+' · '+b.duration+'</div>'+
        '<div class="notif-row__s">Status: '+b.status+'</div>'+
      '</div>'+
      '<span class="badge badge--'+(b.status==='active'?'green':'soft')+'">'+b.status+'</span>'+
    '</div>'
  ).join('');

  return '<div class="pad" style="padding-top:8px">'+
    '<div style="height:180px;border-radius:24px;overflow:hidden;position:relative;margin-bottom:16px">'+
      '<div style="position:absolute;inset:0;background:linear-gradient(140deg,'+c1+','+c2+')"></div>'+
      '<img src="'+img('court-'+c.id,800,400)+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.remove()">'+
      '<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(10,18,32,.75) 100%)"></div>'+
      '<div style="position:absolute;left:18px;right:18px;bottom:14px;color:#fff">'+
        '<div style="font-size:19px;font-weight:900;letter-spacing:-.04em">'+c.name+'</div>'+
        '<div style="font-size:11.5px;font-weight:600;color:rgba(255,255,255,.7);margin-top:4px">'+c.address+'</div>'+
      '</div>'+
    '</div>'+

    '<div class="stats">'+
      '<div class="stat"><b>'+c.rating.toFixed(1)+'</b><span>Rating</span></div>'+
      '<div class="stat"><b>'+c.courtCount+'</b><span>Courts</span></div>'+
      '<div class="stat"><b>'+c.surface.split(' ')[0]+'</b><span>Surface</span></div>'+
      '<div class="stat stat--hl"><b>$'+c.price+'</b><span>Per hour</span></div>'+
    '</div>'+

    '<div class="sec-title">Weather advice</div>'+
    '<div class="verify-pending">'+
      '<div class="verify-pending__ico">'+(weather.ok?'☀️':'🌧️')+'</div>'+
      '<div class="row__main"><div class="row__title" style="font-size:12.5px">'+weather.msg+'</div></div>'+
    '</div>'+

    '<div class="sec-title">Book a slot</div>'+
    '<div class="chips chips--pad" style="padding-left:0">'+
      ['Today','Tomorrow'].map(d =>
        '<button class="chip '+(date===d?'is-on':'')+'" data-act="bookdate" data-v="'+d+'">'+d+'</button>'
      ).join('')+
    '</div>'+
    '<div class="slots">'+slots+'</div>'+

    (coachesHTML ? '<div class="sec-title">Coaches at this court</div>'+coachesHTML : '')+

    (bookingsHTML ? '<div class="sec-title">Your bookings here</div>'+bookingsHTML : '')+

    '<div class="sticky-bar">'+
      '<div class="sticky-bar__price" style="flex:1">'+
        '<b>$'+c.price+'</b>'+
        '<span>+ '+money(courtFee(c.price))+' platform fee · '+(time||'pick a time')+'</span>'+
      '</div>'+
      '<button class="btn btn--primary"'+(time?'':' disabled')+' data-act="bookcourt" data-id="'+c.id+'">Book</button>'+
    '</div>'+
  '</div>';
}
/* ============================================================
   SECTION 19 — PROFILE
   ============================================================ */
function screenProfile(){
  const me = getMe();
  const matches = me.matches || [];
  const recentPosts = (DB.posts || []).filter(p => p.authorId === 'me').slice(0, 6);
  const pts = me.points;

  return '<div class="pad" style="padding-top:0">'+
    '<div class="hero">'+
      '<div class="hero__cover"></div>'+
      '<div class="hero__inner">'+
        '<div class="hero__avatar-wrap">'+
          '<div class="hero__avatar">'+avatarHTML(me, 'av--xl')+'</div>'+
          '<button class="icon-btn icon-btn--sm" data-act="editprofile">'+ico('edit')+'</button>'+
        '</div>'+
        '<div class="hero__name">'+(me.name || 'Your name')+'</div>'+
        '<div class="hero__loc">📍 '+(me.city || '—')+' · '+me.region+'</div>'+
        '<div class="hero__chips">'+
          '<span class="pill">NTRP '+me.level+'</span>'+
          '<span class="pill">'+me.hand+'-handed</span>'+
          '<span class="pill">'+me.surface+'</span>'+
          (me.isNational ? '<span class="pill pill--geo ok">National #'+me.rankN+'</span>' : '')+
        '</div>'+
      '</div>'+
    '</div>'+

    '<div class="stats" style="margin-bottom:18px">'+
      '<div class="stat"><b>'+matches.length+'</b><span>Matches</span></div>'+
      '<div class="stat"><b>'+winPct(me.stats)+'%</b><span>Win rate</span></div>'+
      '<div class="stat"><b>'+pts+'</b><span>Points</span></div>'+
      '<div class="stat stat--hl"><b>'+money(me.wallet)+'</b><span>Wallet</span></div>'+
    '</div>'+

    '<div class="sec-title">Quick access</div>'+
    '<div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">'+
      '<button class="menu-row" data-act="wallet" style="flex-direction:column;align-items:flex-start;gap:8px;padding:14px">'+
        '<div class="menu-row__ico" style="background:var(--green)">'+ico('wallet')+'</div>'+
        '<div><div class="menu-row__t">Wallet</div><div class="menu-row__s">'+money(me.wallet)+'</div></div>'+
      '</button>'+
      '<button class="menu-row" data-act="badges" style="flex-direction:column;align-items:flex-start;gap:8px;padding:14px">'+
        '<div class="menu-row__ico" style="background:#FFE1B8">'+ico('fire')+'</div>'+
        '<div><div class="menu-row__t">Streaks</div><div class="menu-row__s">'+me.streaks.current+' days</div></div>'+
      '</button>'+
      '<button class="menu-row" data-act="idcard" style="flex-direction:column;align-items:flex-start;gap:8px;padding:14px">'+
        '<div class="menu-row__ico">'+ico('shield2')+'</div>'+
        '<div><div class="menu-row__t">RUBIX ID</div><div class="menu-row__s">'+me.idNumber+'</div></div>'+
      '</button>'+
      '<button class="menu-row" data-act="safety" style="flex-direction:column;align-items:flex-start;gap:8px;padding:14px">'+
        '<div class="menu-row__ico">'+ico('shield')+'</div>'+
        '<div><div class="menu-row__t">Safety</div><div class="menu-row__s">Verification & contacts</div></div>'+
      '</button>'+
    '</div>'+

    '<div class="sec-title">Recent matches <small>'+matches.length+'</small></div>'+
    (matches.length === 0
      ? '<div class="empty" style="padding:22px">No matches yet.</div>'
      : matches.map(m =>
        '<div class="notif-row">'+
          '<div class="notif-row__main">'+
            '<div class="notif-row__t">'+(m.res==='W'?'W':'L')+' vs '+m.vs+'</div>'+
            '<div class="notif-row__s">'+m.score+' · '+m.date+' · '+m.surface+(m.verified?' · ✓':'')+'</div>'+
          '</div>'+
          '<span class="badge badge--'+(m.res==='W'?'green':'soft')+'">'+m.res+'</span>'+
        '</div>'
      ).join(''))+

    '<div class="sec-title">Your posts <small>'+recentPosts.length+'</small></div>'+
    (recentPosts.length === 0
      ? '<div class="empty" style="padding:22px">No posts yet. <button class="btn btn--sm btn--primary" data-act="postcomposer">Create post</button></div>'
      : recentPosts.map(p =>
        '<div class="notif-row" data-act="postdetail" data-id="'+p.id+'">'+
          '<div class="notif-row__main">'+
            '<div class="notif-row__t" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+escapeHTML(p.text)+'</div>'+
            '<div class="notif-row__s">'+timeAgo(p.createdAt)+' · '+(p.likes||[]).length+' likes</div>'+
          '</div>'+
        '</div>'
      ).join(''))+

    '<button class="btn btn--ghost btn--block" style="margin-top:14px" data-act="postcomposer">+ New post</button>'+
  '</div>';
}

/* ============================================================
   SECTION 20 — RUBIX ID CARD
   ============================================================ */
function screenIdCard(){
  const me = getMe();
  return '<div class="pad" style="padding-top:14px">'+
    '<div style="background:linear-gradient(150deg,#16233A,#0A1220);border-radius:26px;padding:24px;color:#fff;position:relative;overflow:hidden;box-shadow:0 24px 50px rgba(10,18,32,.5)">'+
      '<div style="position:absolute;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(216,255,61,.22),transparent 68%);top:-100px;right:-80px"></div>'+
      '<div style="position:relative;z-index:2">'+
        '<div style="display:flex;justify-content:space-between;align-items:center">'+
          '<div style="font-size:11px;font-weight:900;letter-spacing:.18em;color:var(--green)">RUBIX ID</div>'+
          '<div style="font-size:11px;font-weight:800;color:rgba(255,255,255,.5)">TENNIS</div>'+
        '</div>'+
        '<div style="display:flex;gap:18px;align-items:center;margin-top:22px">'+
          avatarHTML(me, 'av--xl')+
          '<div style="flex:1;min-width:0">'+
            '<div style="font-size:21px;font-weight:900;letter-spacing:-.04em">'+(me.name||'Your name')+'</div>'+
            '<div style="font-size:12px;font-weight:700;color:rgba(255,255,255,.65);margin-top:5px">'+me.idNumber+'</div>'+
            '<div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">'+
              '<span class="badge badge--green">NTRP '+me.level+'</span>'+
              (me.verified?'<span class="badge" style="background:rgba(30,144,255,.2);color:#7DBBFF">✓ Verified</span>':'')+
            '</div>'+
          '</div>'+
        '</div>'+
        '<div style="display:flex;justify-content:space-between;margin-top:26px;font-size:11px;font-weight:700;color:rgba(255,255,255,.5)">'+
          '<div>Member since '+me.memberSince+'</div>'+
          '<div>'+me.region+'</div>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="sec-title">Card actions</div>'+
    '<div class="menu-row" data-act="toast" data-msg="QR code shared">'+
      '<div class="menu-row__ico">'+ico('grid')+'</div>'+
      '<div class="menu-row__main"><div class="menu-row__t">Show QR code</div><div class="menu-row__s">Let others scan your ID</div></div>'+
      ico('chev')+
    '</div>'+
    '<div class="menu-row" data-act="toast" data-msg="Card link copied">'+
      '<div class="menu-row__ico">'+ico('share')+'</div>'+
      '<div class="menu-row__main"><div class="menu-row__t">Share card</div><div class="menu-row__s">Send via link</div></div>'+
      ico('chev')+
    '</div>'+
    '<div class="menu-row" data-act="toast" data-msg="Card downloaded as PDF">'+
      '<div class="menu-row__ico">'+ico('cloud')+'</div>'+
      '<div class="menu-row__main"><div class="menu-row__t">Download PDF</div><div class="menu-row__s">Save for offline use</div></div>'+
      ico('chev')+
    '</div>'+
  '</div>';
}

/* ============================================================
   SECTION 19b — PROFILE EDIT FORM
   ============================================================ */
function screenProfileForm(){
  const me = getMe();
  if (!state.profileDraft){
    state.profileDraft = {
      name: me.name, level: me.level, hand: me.hand, surface: me.surface,
      city: me.city, region: me.region, bio: me.bio || '',
      playstyle: (me.playstyle || []).slice(),
      interests: (me.interests || []).slice()
    };
  }
  const d = state.profileDraft;
  return '<div class="pad" style="padding-top:8px">'+
    '<div class="onboard-eyebrow">EDIT PROFILE</div>'+
    '<div class="onboard-title" style="font-size:22px">Update your details</div>'+
    '<div class="onboard-sub">These are visible to other players.</div>'+
    '<div class="form-field"><label class="form-label">Display name</label>'+
      '<input class="form-input" data-input="profile-name" value="'+escapeHTML(d.name)+'"></div>'+
    '<div class="form-field"><label class="form-label">NTRP rating</label>'+
      '<input class="form-input" type="number" min="1" max="7" step="0.5" data-input="profile-level" value="'+d.level+'"></div>'+
    '<div class="form-field"><label class="form-label">Dominant hand</label>'+
      '<div class="form-chips">'+
        ['Right','Left'].map(p =>
          '<button class="form-chip '+(d.hand===p?'is-on':'')+'" data-act="profilefield" data-f="hand" data-v="'+p+'">'+p+'</button>'
        ).join('')+
      '</div></div>'+
    '<div class="form-field"><label class="form-label">Favourite surface</label>'+
      '<div class="form-chips">'+
        ['Hard','Clay','Grass','Indoor'].map(p =>
          '<button class="form-chip '+(d.surface===p?'is-on':'')+'" data-act="profilefield" data-f="surface" data-v="'+p+'">'+p+'</button>'
        ).join('')+
      '</div></div>'+
    '<div class="form-field"><label class="form-label">City</label>'+
      '<input class="form-input" data-input="profile-city" value="'+escapeHTML(d.city)+'"></div>'+
    '<div class="form-field"><label class="form-label">Bio</label>'+
      '<textarea class="form-input" data-input="profile-bio" maxlength="240">'+escapeHTML(d.bio)+'</textarea>'+
      '<div style="font-size:11px;font-weight:700;color:var(--muted);text-align:right;margin-top:6px">'+d.bio.length+' / 240</div>'+
    '</div>'+
    '<button class="btn btn--primary btn--block" data-act="profilesave">Save changes</button>'+
  '</div>';
}
/* ============================================================
   SECTION 21 — POST COMPOSER + POST DETAIL
   ============================================================ */
function screenPostComposer(){
  if (!state.postDraft) state.postDraft = { text:'', imageDataUrl:null, visibility:'public' };
  const d = state.postDraft;
  return '<div class="pad" style="padding-top:14px">'+
    '<div class="onboard-eyebrow">NEW POST</div>'+
    '<div class="onboard-title" style="font-size:22px">Share with the circle</div>'+
    '<div class="onboard-sub">Wins, meetups, racket talk — whatever\'s happening.</div>'+

    '<div class="form-field"><label class="form-label">What\'s on your mind?</label>'+
      '<textarea class="form-input" data-input="post-text" maxlength="500" placeholder="Share a win, ask for a hit…" style="min-height:120px">'+escapeHTML(d.text)+'</textarea>'+
      '<div style="font-size:11px;font-weight:700;color:var(--muted);text-align:right;margin-top:6px">'+d.text.length+' / 500</div>'+
    '</div>'+

    '<div class="form-field"><label class="form-label">Photo (optional)</label>'+
      '<input type="file" id="post-photo" accept="image/*" style="display:none">'+
      '<button class="btn btn--ghost btn--block" data-act="post-photo-pick">'+
        ico('camera')+' '+(d.imageDataUrl?'Change photo':'Add photo')+
      '</button>'+
      (d.imageDataUrl
        ? '<div style="margin-top:10px;border-radius:16px;overflow:hidden;position:relative">'+
            '<img src="'+d.imageDataUrl+'" style="width:100%;display:block">'+
            '<button class="icon-btn icon-btn--sm" style="position:absolute;top:8px;right:8px" data-act="post-photo-clear">'+ico('close')+'</button>'+
          '</div>'
        : '')+
    '</div>'+

    '<div class="form-field"><label class="form-label">Visibility</label>'+
      '<div class="form-chips">'+
        [['public','Public'],['followers','Followers'],['private','Only me']].map(([v,l]) =>
          '<button class="form-chip '+(d.visibility===v?'is-on':'')+'" data-act="post-visibility" data-v="'+v+'">'+l+'</button>'
        ).join('')+
      '</div>'+
    '</div>'+

    '<div class="onboard-footer" style="border-top:1px solid var(--line);padding-top:20px;margin-top:20px">'+
      '<button class="btn btn--ghost" data-act="back">Cancel</button>'+
      '<button class="btn btn--primary"'+(d.text.trim()?'':' disabled')+' data-act="post-publish">Publish</button>'+
    '</div>'+
  '</div>';
}

function screenPostDetail(params){
  const p = (DB.posts || []).find(x => x.id === params.id);
  if (!p) return '<div class="empty">Post not found.</div>';
  const author = userById(p.authorId);
  const me = getMe();
  const liked = (p.likes || []).includes('me');
  const comments = p.comments || [];

  return '<div class="pad" style="padding-top:12px">'+
    '<div style="display:flex;gap:12px;align-items:center;margin-bottom:14px">'+
      (author ? avatarHTML(author, 'av--sm') : '')+
      '<div style="flex:1;min-width:0">'+
        '<div style="font-size:14px;font-weight:800">'+(author?author.name:'Unknown')+'</div>'+
        '<div style="font-size:11px;color:var(--muted);font-weight:600;margin-top:3px">'+timeAgo(p.createdAt)+'</div>'+
      '</div>'+
      '<button class="icon-btn icon-btn--sm" data-act="toast" data-msg="More options">'+ico('dots')+'</button>'+
    '</div>'+

    '<div style="font-size:14.5px;font-weight:500;color:var(--navy);line-height:1.6;margin-bottom:14px">'+escapeHTML(p.text)+'</div>'+

    (p.imageDataUrl || p.imageUrl
      ? '<div style="border-radius:20px;overflow:hidden;margin-bottom:14px">'+
          '<img src="'+(p.imageDataUrl || p.imageUrl)+'" style="width:100%;display:block">'+
        '</div>'
      : '')+

    '<div style="display:flex;gap:18px;padding:12px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:14px">'+
      '<button style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:'+(liked?'#F0553D':'var(--muted)')+'" data-act="post-like" data-id="'+p.id+'">'+
        ico('heart')+' '+(p.likes||[]).length+
      '</button>'+
      '<div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted)">'+
        ico('comment')+' '+comments.length+
      '</div>'+
      '<button style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted)" data-act="toast" data-msg="Link copied">'+
        ico('share')+' Share'+
      '</button>'+
    '</div>'+

    '<div class="sec-title">Comments</div>'+
    (comments.length === 0
      ? '<div class="empty" style="padding:22px">No comments yet. Be first.</div>'
      : comments.map(c => {
          const cu = userById(c.fromId);
          return '<div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)">'+
            (cu ? avatarHTML(cu, 'av--xs') : '')+
            '<div style="flex:1;min-width:0">'+
              '<div style="font-size:12.5px;font-weight:800">'+(cu?cu.name:'?')+'</div>'+
              '<div style="font-size:12.5px;color:var(--navy);margin-top:3px;line-height:1.5">'+escapeHTML(c.text)+'</div>'+
              '<div style="font-size:10.5px;color:var(--muted);margin-top:4px">'+timeAgo(c.ts)+'</div>'+
            '</div>'+
          '</div>';
        }).join(''))+

    '<div style="display:flex;gap:9px;margin-top:16px">'+
      avatarHTML(me, 'av--xs')+
      '<input class="form-input" style="flex:1" data-input="commentDraft" placeholder="Add a comment…" value="'+escapeHTML(state.commentDraft||'')+'">'+
      '<button class="btn btn--primary" data-act="post-comment" data-id="'+p.id+'">'+ico('send')+'</button>'+
    '</div>'+
  '</div>';
}

/* ============================================================
   SECTION 22 — CHATS LIST + CHAT VIEW
   ============================================================ */
function screenChats(){
  const chats = DB.chats.slice().sort((a,b) => {
    const la = a.messages[a.messages.length-1]?.ts || 0;
    const lb = b.messages[b.messages.length-1]?.ts || 0;
    return lb - la;
  });

  if (!chats.length){
    return '<div class="pad"><div class="inbox-empty"><div class="inbox-empty__ico">💬</div>No conversations yet.<br><span style="font-size:12px;opacity:.7">Send a play request to start one.</span></div></div>';
  }

  return '<div class="pad" style="padding-top:8px">'+
    chats.map(c => {
      const u = userById(c.withId);
      if (!u) return '';
      const last = c.messages[c.messages.length-1];
      const unread = last && last.from !== 'me' && last.ts > (c.lastRead || 0) && c.unlocked;
      return '<div class="inbox-row" data-act="chat" data-id="'+c.id+'">'+
        avatarHTML(u, 'av--sm')+
        '<div class="inbox-row__main">'+
          '<div class="inbox-row__top">'+
            '<div class="inbox-row__name">'+u.name+'</div>'+
            '<div class="inbox-row__time">'+(last?timeAgo(last.ts):'')+'</div>'+
          '</div>'+
          '<div class="inbox-row__preview">'+
            (c.unlocked
              ? (last ? (last.from==='me'?'You: ':'')+escapeHTML(last.text) : 'No messages yet')
              : '🔒 Unlock to read messages')+
          '</div>'+
        '</div>'+
        (unread ? '<div class="inbox-row__unread">1</div>' : '')+
      '</div>';
    }).join('')+
  '</div>';
}

function screenChatView(params){
  const c = DB.chats.find(x => x.id === params.id);
  if (!c) return '<div class="empty">Conversation not found.</div>';
  const u = userById(c.withId);
  if (!u) return '<div class="empty">User not found.</div>';

  if (!c.unlocked){
    return '<div class="pad" style="padding-top:40px">'+
      '<div style="text-align:center;padding:30px 20px;background:#fff;border-radius:24px;box-shadow:var(--shadow)">'+
        avatarHTML(u, 'av--xl')+
        '<div style="font-size:18px;font-weight:900;margin-top:16px">'+u.name+'</div>'+
        '<div style="font-size:12.5px;color:var(--muted);font-weight:600;margin-top:8px;line-height:1.5">Chat is locked. Unlock once to message '+u.name.split(' ')[0]+' any time.</div>'+
        '<button class="btn btn--primary btn--block" style="margin-top:20px" data-act="chat-unlock" data-id="'+c.id+'">Unlock · '+money(PRICES.chatUnlock)+'</button>'+
      '</div>'+
    '</div>';
  }

  // Mark as read
  c.lastRead = now();

  const bubbles = c.messages.map(m => {
    const mine = m.from === 'me';
    return '<div class="chat-bubble chat-bubble--'+(mine?'me':'them')+'">'+
      escapeHTML(m.text)+
      '<span class="chat-bubble__time">'+timeAgo(m.ts)+'</span>'+
    '</div>';
  }).join('');

  return '<div style="position:relative;min-height:100%;display:flex;flex-direction:column">'+
    '<div class="chat-top">'+
      '<button class="chat-top__back" data-act="back">'+ico('back')+'</button>'+
      avatarHTML(u, 'av--xs')+
      '<div class="chat-top__main">'+
        '<div class="chat-top__name">'+u.name+'</div>'+
        '<div class="chat-top__note">'+(u.status || '—')+' · '+u.dist+' m</div>'+
      '</div>'+
    '</div>'+
    '<div class="chat-scroll" id="chatScroll" style="position:relative;flex:1;padding:16px 18px">'+bubbles+'</div>'+
    '<div class="chat-input">'+
      '<input id="chatInput" placeholder="Message…" data-input="chatDraft">'+
      '<button data-act="chat-send" data-id="'+c.id+'">'+ico('send')+'</button>'+
    '</div>'+
  '</div>';
}

/* ============================================================
   SECTION 23 — FEED
   ============================================================ */
function screenFeed(){
  const tab = state.feedTab || 'foryou';
  const posts = (DB.posts || []).slice().sort((a,b) => b.createdAt - a.createdAt);
  const filtered = tab === 'foryou'
    ? posts
    : tab === 'following'
    ? posts.filter(p => ['p1','p5','p8'].includes(p.authorId))
    : posts.filter(p => p.authorId === 'me');

  return '<div class="pad" style="padding-top:8px">'+
    '<div class="seg">'+
      [['foryou','For you'],['following','Following'],['mine','Mine']].map(([v,l]) =>
        '<button class="seg__b '+(tab===v?'is-on':'')+'" data-act="feedtab" data-v="'+v+'">'+l+'</button>'
      ).join('')+
    '</div>'+

    (filtered.length === 0
      ? '<div class="empty" style="padding:40px 20px"><div class="empty__ico">📰</div>Nothing here yet.</div>'
      : filtered.map(p => {
          const a = userById(p.authorId);
          const liked = (p.likes || []).includes('me');
          return '<div class="notif-row" style="padding:14px 0;border-bottom:1px solid var(--line)" data-act="postdetail" data-id="'+p.id+'">'+
            '<div style="display:flex;gap:10px;align-items:flex-start;flex:1;min-width:0">'+
              (a ? avatarHTML(a, 'av--sm') : '')+
              '<div style="flex:1;min-width:0">'+
                '<div style="font-size:13px;font-weight:800">'+(a?a.name:'?')+'</div>'+
                '<div style="font-size:12.5px;color:var(--navy);margin-top:5px;line-height:1.5">'+escapeHTML(p.text)+'</div>'+
                (p.imageDataUrl || p.imageUrl
                  ? '<div style="border-radius:14px;overflow:hidden;margin-top:10px"><img src="'+(p.imageDataUrl||p.imageUrl)+'" style="width:100%;display:block"></div>'
                  : '')+
                '<div style="display:flex;gap:16px;margin-top:10px;font-size:11.5px;font-weight:700;color:var(--muted)">'+
                  '<span style="color:'+(liked?'#F0553D':'var(--muted)')+'">♥ '+(p.likes||[]).length+'</span>'+
                  '<span>💬 '+(p.comments||[]).length+'</span>'+
                  '<span>'+timeAgo(p.createdAt)+'</span>'+
                '</div>'+
              '</div>'+
            '</div>'+
          '</div>';
        }).join(''))+
  '</div>';
}

/* ============================================================
   SECTION 24 — BADGES & STREAKS
   ============================================================ */
const ALL_BADGES = [
  { id:'first-win', name:'First Win', icon:'🏆', desc:'Win your first match' },
  { id:'streak-3', name:'Hat-trick', icon:'🔥', desc:'Win 3 matches in a row' },
  { id:'streak-10', name:'On Fire', icon:'⚡', desc:'Win 10 matches in a row' },
  { id:'social', name:'Social Butterfly', icon:'🦋', desc:'Join 3 communities' },
  { id:'coach', name:'Coach Approved', icon:'🎓', desc:'Book a lesson' },
  { id:'host', name:'Tournament Host', icon:'🎯', desc:'Host a tournament' },
  { id:'early-bird', name:'Early Bird', icon:'🌅', desc:'Book a court before 8am' },
  { id:'night-owl', name:'Night Owl', icon:'🌙', desc:'Play after 9pm' },
  { id:'verified', name:'Verified', icon:'✓', desc:'Complete ID verification' }
];

function screenBadges(){
  const me = getMe();
  const earned = me.badges || [];
  return '<div class="pad" style="padding-top:8px">'+
    '<div style="background:linear-gradient(140deg,#FF8A3D,#C25A1E);border-radius:22px;padding:20px;color:#fff;margin-bottom:18px">'+
      '<div style="font-size:11px;font-weight:900;letter-spacing:.14em">STREAKS</div>'+
      '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:14px">'+
        '<div>'+
          '<div style="font-size:32px;font-weight:900;letter-spacing:-.05em;line-height:1">'+me.streaks.current+'</div>'+
          '<div style="font-size:11px;font-weight:700;opacity:.75;margin-top:4px">CURRENT STREAK</div>'+
        '</div>'+
        '<div style="text-align:right">'+
          '<div style="font-size:22px;font-weight:900;letter-spacing:-.04em;line-height:1">'+me.streaks.longest+'</div>'+
          '<div style="font-size:10.5px;font-weight:700;opacity:.75;margin-top:4px">LONGEST EVER</div>'+
        '</div>'+
      '</div>'+
    '</div>'+

    '<div class="sec-title">Badges <small>'+earned.length+' / '+ALL_BADGES.length+'</small></div>'+
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+
      ALL_BADGES.map(b => {
        const owned = earned.includes(b.id);
        return '<div style="background:'+(owned?'linear-gradient(140deg,#16233A,#0A1220)':'#fff')+';border-radius:16px;padding:14px 10px;text-align:center;box-shadow:var(--shadow);'+(owned?'':'opacity:.55')+'">'+
          '<div style="font-size:26px;margin-bottom:6px;'+(owned?'':'filter:grayscale(1)')+'">'+b.icon+'</div>'+
          '<div style="font-size:10.5px;font-weight:800;color:'+(owned?'#fff':'var(--navy)')+';line-height:1.3">'+b.name+'</div>'+
          '<div style="font-size:9.5px;font-weight:600;color:'+(owned?'rgba(255,255,255,.55)':'var(--muted)')+';margin-top:4px;line-height:1.3">'+b.desc+'</div>'+
        '</div>';
      }).join('')+
    '</div>'+
  '</div>';
}

/* ============================================================
   SECTION 25 — AI RECOMMENDATIONS
   ============================================================ */
function screenAI(){
  const top = AI.topMatches(8);
  return '<div class="pad" style="padding-top:8px">'+
    '<div class="tile" style="background:linear-gradient(140deg,#3D1F5C,#1F0F30)">'+
      '<h3>✨ AI Match Picks</h3>'+
      '<p>Ranked by level, surface, hand, region, availability, and shared interests.</p>'+
    '</div>'+

    '<div class="sec-title">Your top matches</div>'+
    (top.length === 0
      ? '<div class="empty">No matches yet.</div>'
      : top.map(({u, s}) =>
        '<div class="player-card" data-act="player" data-id="'+u.id+'">'+
          avatarHTML(u, 'av--sm')+
          '<div class="player-card__main">'+
            '<div class="player-card__name">'+u.name+
              (u.verified?' <span class="verified">✓</span>':'')+
            '</div>'+
            '<div class="player-card__meta">'+
              '<span class="utr">NTRP '+u.level+'</span>'+
              '<span>'+u.surface+'</span>'+
              '<span>'+u.dist+' m</span>'+
            '</div>'+
          '</div>'+
          '<div style="text-align:right">'+
            '<div style="font-size:22px;font-weight:900;letter-spacing:-.04em;color:var(--green-dk)">'+Math.round(s)+'%</div>'+
            '<div style="font-size:9.5px;font-weight:800;color:var(--muted);letter-spacing:.06em">MATCH</div>'+
          '</div>'+
        '</div>'
      ).join(''))+
  '</div>';
}
/* ============================================================
   SECTION 44 — RENDER
   ============================================================ */
function currentScreen(){
  if (!SESSION.mode) return { screen: 'entry' };
  if (nav.stack.length) return nav.stack[nav.stack.length - 1];
  return { screen: nav.tab, params: {}, title: '' };
}

function render(){
  const scr = currentScreen();
  const fn = SCREENS[scr.screen];

  // Header + tabs only when logged in
  if (!SESSION.mode){
    hdrEl.innerHTML = '';
    tabsEl.innerHTML = '';
    mainEl.classList.remove('main--map');
  } else {
    hdrEl.innerHTML = headerHTML(scr);
    tabsEl.innerHTML = tabsHTML();
    mainEl.classList.toggle('main--map', scr.screen === 'discover' && !nav.stack.length);
  }

  // Render main
  if (typeof fn === 'function'){
    mainEl.innerHTML = fn(scr.params || {});
  } else {
    mainEl.innerHTML = '<div class="empty" style="padding:40px 20px"><div class="empty__ico">🚧</div>Screen "'+scr.screen+'" not implemented.</div>';
  }

  // Re-bind dynamic inputs that need live handlers
  bindScreenInputs(scr);

  // Scroll chat to bottom if we opened one
  if (scr.screen === 'chatview'){
    const sc = document.getElementById('chatScroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
  }
}

/* Live input binding — attached per render */
function bindScreenInputs(scr){
  // Generic data-input listeners
  mainEl.querySelectorAll('[data-input]').forEach(el => {
    const key = el.dataset.input;
    if (!key || el.dataset.bound) return;
    el.dataset.bound = '1';
    el.addEventListener('input', e => {
      onInput(key, e.target.value);
    });
  });

  // Post photo picker
  if (scr.screen === 'postcomposer'){
    const fi = document.getElementById('post-photo');
    if (fi && !fi.dataset.bound){
      fi.dataset.bound = '1';
      fi.addEventListener('change', e => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => downscaleImage(r.result, 1200, 0.82, url => {
          state.postDraft.imageDataUrl = url;
          render();
        });
        r.readAsDataURL(f);
      });
    }
  }
}

function onInput(key, value){
  switch(key){
    case 'rankQuery': state.rankQuery = value; render(); break;
    case 'adminUserQuery': state.adminUserQuery = value; render(); break;
    case 'post-text':
      state.postDraft.text = value.slice(0, 500);
      // Update counter without full re-render
      {
        const counter = value.length + ' / 500';
        const c = document.querySelector('[data-input="post-text"]');
        if (c && c.nextElementSibling) c.nextElementSibling.textContent = counter;
      }
      break;
    case 'commentDraft': state.commentDraft = value; break;
    case 'chatDraft': /* not stored, read on send */ break;
    case 'onboard-name': state.onboardDraft.name = value; refreshOnboardBtn(); break;
    case 'onboard-city': state.onboardDraft.city = value; refreshOnboardBtn(); break;
    case 'onboard-region': state.onboardDraft.region = value; break;
    case 'onboard-bio': state.onboardDraft.bio = value.slice(0,240); break;
    case 'onboard-level': state.onboardDraft.level = value; render(); break;
    case 'onboard-admin-email': state.onboardDraft.adminEmail = value; refreshOnboardBtn(); break;
    case 'onboard-admin-pin': state.onboardDraft.adminPin = value; refreshOnboardBtn(); break;
    case 'profile-name': state.profileDraft.name = value; break;
    case 'profile-level': state.profileDraft.level = value; break;
    case 'profile-city': state.profileDraft.city = value; break;
    case 'profile-bio': state.profileDraft.bio = value.slice(0,240); break;
    case 'adminEmail': state.gateAdminEmail = value; break;
    case 'adminPin': state.gateAdminPin = value; break;
    case 'courtQuery': /* placeholder */ break;
    case 'shopQuery': /* placeholder */ break;
    default: break;
  }
}

function refreshOnboardBtn(){
  const btns = mainEl.querySelectorAll('[data-act="onboard-next"], [data-act="onboard-finish"]');
  const d = state.onboardDraft;
  const isAdmin = state.onboardRole === 'admin';
  btns.forEach(b => {
    if (b.dataset.act === 'onboard-next' && state.onboardStep === 1){
      b.disabled = !d.name.trim();
    }
    if (b.dataset.act === 'onboard-next' && state.onboardStep === 3){
      b.disabled = !d.city.trim();
    }
    if (b.dataset.act === 'onboard-finish' && isAdmin){
      const ok = d.adminEmail.trim().includes('@') && d.adminPin.length >= 4;
      b.disabled = !ok;
    }
  });
}

/* ============================================================
   SECTION 45 — ACTION DISPATCHER
   ============================================================ */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const id = el.dataset.id;

  switch(act){
    /* ---- NAV ---- */
    case 'tab': setTab(el.dataset.tab); break;
    case 'back': back(); break;
    case 'close-layer': closeLayer(); break;

    /* ---- GATE ---- */
    case 'enterplayer':
      state.onboardRole = 'player';
      state.onboardStep = 1;
      state.onboardDraft = blankDraft();
      SESSION.mode = 'player';
      nav.stack = [{ screen:'onboarding', params:{}, title:'' }];
      render();
      break;
    case 'enteradmin':
      SESSION.mode = 'admin-gate';
      nav.stack = [{ screen:'adminlogin', params:{}, title:'' }];
      render();
      break;
    case 'adminauth': {
      const email = (document.getElementById('adminEmail')?.value || '').trim().toLowerCase();
      const pin = (document.getElementById('adminPin')?.value || '').trim();
      const admin = ADMINS.find(a => a.email.toLowerCase() === email && a.pin === pin);
      if (!admin){ toast('Invalid credentials'); return; }
      SESSION.adminId = admin.id;
      SESSION.mode = 'admin';
      state.adminTab = 'overview';
      nav.stack = [{ screen:'admin', params:{}, title:'Admin' }];
      admin.lastLogin = now();
      render();
      break;
    }
    case 'exitgate':
      SESSION.mode = null; SESSION.adminId = null;
      nav.tab = 'discover'; nav.stack = [];
      render();
      break;

    /* ---- ONBOARDING ---- */
    case 'pick-avatar': {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => {
        const f = inp.files?.[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => downscaleImage(r.result, 600, 0.85, url => {
          state.onboardDraft.avatarDataUrl = url; render();
        });
        r.readAsDataURL(f);
      };
      inp.click();
      break;
    }
    case 'onboard-skip-photo': render(); break;
    case 'onboard-next':
      state.onboardStep++;
      render();
      break;
    case 'onboard-back':
      state.onboardStep = Math.max(1, state.onboardStep - 1);
      render();
      break;
    case 'onboard-field': {
      state.onboardDraft[el.dataset.f] = el.dataset.v;
      render();
      break;
    }
    case 'onboard-toggle': {
      const f = el.dataset.f, v = el.dataset.v;
      const arr = state.onboardDraft[f];
      const i = arr.indexOf(v);
      if (i > -1) arr.splice(i,1); else arr.push(v);
      render();
      break;
    }
    case 'onboard-finish': {
      const d = state.onboardDraft;
      if (state.onboardRole === 'admin'){
        const id = uid('admin');
        ADMINS.push({
          id, email: d.adminEmail.toLowerCase(), pin: d.adminPin,
          name: d.name, initials: d.name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase(),
          hue:158, photo:0, isDefault:false, createdAt: new Date().toISOString().slice(0,10), lastLogin:null
        });
        SESSION.adminId = id;
        SESSION.mode = 'admin';
        state.adminTab = 'overview';
        nav.stack = [{ screen:'admin', params:{}, title:'Admin' }];
      } else {
        const me = getMe();
        me.name = d.name;
        me.initials = d.name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
        me.level = d.level; me.hand = d.hand; me.surface = d.surface;
        me.city = d.city; me.region = d.region; me.bio = d.bio;
        me.playstyle = d.playstyle; me.interests = d.interests;
        me.avatarDataUrl = d.avatarDataUrl;
        me.profileComplete = true;
        SESSION.mode = 'player';
        nav.tab = 'discover';
        nav.stack = [];
      }
      render();
      toast('Welcome to RUBIX');
      break;
    }

    /* ---- DISCOVER ---- */
    case 'dfilter': state.discoverFilter = el.dataset.v; render(); break;
    case 'player': go('profile-detail', { id }, 'Player'); break;
    case 'court': go('court', { id }, 'Court'); break;
    case 'club': go('club', { id }, 'Community'); break;
    case 'request': {
      const u = userById(id); if (!u) return;
      paywallPopup({
        title: 'Send play request to ' + u.name.split(' ')[0],
        body: 'A play request reaches ' + u.name + ' directly. They see your level, home court and note.',
        price: PRICES.requestPlayer,
        cta: 'Send · ' + money(PRICES.requestPlayer),
        onConfirm: () => {
          const r = charge('me', { kind:'play-request', amount: PRICES.requestPlayer, note:'Play request to ' + u.name });
          if (!r.ok){ toast('Insufficient wallet'); return; }
          state.requestsSent[u.id] = true;
          closeLayer(); render(); toast('Request sent');
        }
      });
      break;
    }
    case 'joinclub': {
      const k = commById(id); if (!k) return;
      if (k.monthlyFee){
        paywallPopup({
          title: 'Join ' + k.name,
          body: 'Monthly membership: ' + money(k.monthlyFee) + ' + ' + money(communityFee(k.monthlyFee)) + ' platform fee.',
          price: k.monthlyFee,
          onConfirm: () => { charge('me',{kind:'community-join',amount:k.monthlyFee,note:k.name}); closeLayer(); render(); toast('Joined ' + k.name); }
        });
      } else {
        k.members++; toast('Joined ' + k.name); render();
      }
      break;
    }

    /* ---- PAYWALL / WALLET ---- */
    case 'paywall-confirm':
      if (layerEl._paywall?.onConfirm){ layerEl._paywall.onConfirm(); }
      else closeLayer();
      break;
    case 'topup': topupPopup(); break;
    case 'topup-pick': {
      const v = Number(el.dataset.v);
      state.topupPick = v;
      layerEl.querySelectorAll('[data-act="topup-pick"]').forEach(c => c.classList.remove('is-on'));
      el.classList.add('is-on');
      const btn = layerEl.querySelector('[data-act="topup-confirm"]');
      if (btn){ btn.dataset.v = v; btn.textContent = 'Add ' + money(v); }
      break;
    }
    case 'topup-confirm': {
      const v = Number(el.dataset.v || 25);
      topup('me', v);
      closeLayer(); render(); toast('Added ' + money(v));
      break;
    }

    /* ---- TOURNAMENTS ---- */
    case 'tourneyfilter': state.tourneyFilter = el.dataset.v; render(); break;
    case 'tourney': go('tourney', { id }, 'Tournament'); break;
    case 'hosttourney': go('hosttourney', {}, 'Host a tournament'); break;
    case 'hosttourneysubmit': {
      const name = document.getElementById('ht-name')?.value.trim();
      const court = document.getElementById('ht-court')?.value;
      const maxTeams = parseInt(document.getElementById('ht-max')?.value || '8');
      const entry = parseFloat(document.getElementById('ht-entry')?.value || '5');
      const prize = parseFloat(document.getElementById('ht-prize')?.value || '60');
      if (!name){ toast('Enter a tournament name'); return; }
      if (!state.hostFormat){ toast('Choose a format'); return; }
      const r = charge('me', { kind:'tournament-host', amount: PRICES.tournamentHost, note:'Host: '+name });
      if (!r.ok){ toast('Insufficient wallet'); return; }
      const t = {
        id: uid('t'), name, hostId:'me', format: state.hostFormat,
        entry, prize, maxTeams, courts: court, hue: 195, status:'open',
        created: now(), agreeBy: daysFromNow(7).getTime(),
        teamSize: state.hostFormat.startsWith('doubles') ? 2 : 1,
        teams:[], bracket:null, completed:false
      };
      DB.tournaments.unshift(t);
      back();
      toast('Tournament created');
      break;
    }
    case 'tourneyjoin': {
      const t = tourneyById(id); if (!t) return;
      if (Tournaments.isRegistered(t, 'me')){ toast('Already registered'); return; }
      const r = charge('me', { kind:'tournament-entry', amount: t.entry, note:t.name });
      if (!r.ok){ toast('Insufficient wallet'); return; }
      const me = getMe();
      t.teams.push({ id: uid('team'), name: me.name + ' / partner', members:['me'], joined: now() });
      render(); toast('Registered · ' + money(t.entry));
      break;
    }

    /* ---- RANKINGS ---- */
    case 'ranklist': state.rankList = el.dataset.v; render(); break;
    case 'rankregion': state.rankRegion = el.dataset.v; render(); break;
    case 'ranklevel': state.rankLevel = el.dataset.v; render(); break;

    /* ---- COURTS ---- */
    case 'bookdate': state.booking.date = el.dataset.v; render(); break;
    case 'booktime': state.booking.time = el.dataset.t; render(); break;
    case 'bookcourt': {
      const c = courtById(id); if (!c) return;
      if (!state.booking.time){ toast('Pick a time'); return; }
      paywallPopup({
        title: 'Book ' + c.name,
        body: state.booking.date + ' · ' + state.booking.time + ' · $' + c.price,
        price: c.price,
        platformFee: courtFee(c.price),
        onConfirm: () => {
          const r = charge('me', { kind:'court-booking', amount: c.price + courtFee(c.price), note:c.name, sourceId:c.id });
          if (!r.ok){ toast('Insufficient wallet'); return; }
          c.bookings = c.bookings || [];
          c.bookings.push({ id: uid('b'), userId:'me', time: state.booking.time, duration:'60 min', status:'upcoming', date: state.booking.date });
          closeLayer(); state.booking.time = null; render(); toast('Booked ' + c.name);
        }
      });
      break;
    }
    case 'coach': go('coach', { court: el.dataset.court, id: el.dataset.id }, 'Coach'); break;
    case 'coachbook': {
      const c = courtById(el.dataset.court); if (!c) return;
      const co = c.coaches.find(x => x.id === el.dataset.coach); if (!co) return;
      paywallPopup({
        title: 'Book ' + co.name,
        body: 'Session with ' + co.name + ' · $' + co.rate,
        price: co.rate,
        platformFee: coachFee(co.rate),
        onConfirm: () => {
          const r = charge('me', { kind:'coach-session', amount: co.rate + coachFee(co.rate), note: co.name, sourceId: co.userId });
          if (!r.ok){ toast('Insufficient wallet'); return; }
          closeLayer(); render(); toast('Lesson booked');
        }
      });
      break;
    }

    /* ---- POSTS ---- */
    case 'postcomposer': go('postcomposer', {}, 'New post'); break;
    case 'postdetail': go('postdetail', { id }, 'Post'); break;
    case 'post-photo-pick': document.getElementById('post-photo')?.click(); break;
    case 'post-photo-clear': state.postDraft.imageDataUrl = null; render(); break;
    case 'post-visibility': state.postDraft.visibility = el.dataset.v; render(); break;
    case 'post-publish': {
      const d = state.postDraft;
      if (!d.text.trim()){ toast('Write something first'); return; }
      const post = {
        id: uid('p'), authorId:'me', text: d.text.trim(),
        imageUrl: null, imageDataUrl: d.imageDataUrl,
        likes:[], comments:[],
        createdAt: now(), editedAt: null, isEdited:false, visibility: d.visibility
      };
      DB.posts.unshift(post);
      state.postDraft = null;
      nav.stack = [{ screen:'feed', params:{}, title:'Feed' }];
      render(); toast('Posted');
      break;
    }
    case 'post-like': {
      const p = DB.posts.find(x => x.id === id); if (!p) return;
      p.likes = p.likes || [];
      const i = p.likes.indexOf('me');
      if (i > -1) p.likes.splice(i,1); else p.likes.push('me');
      render();
      break;
    }
    case 'post-comment': {
      const p = DB.posts.find(x => x.id === id); if (!p) return;
      const text = (state.commentDraft || '').trim();
      if (!text){ toast('Write a comment'); return; }
      p.comments = p.comments || [];
      p.comments.push({ id: uid('c'), fromId:'me', text, ts: now() });
      state.commentDraft = '';
      render();
      break;
    }
    case 'feedtab': state.feedTab = el.dataset.v; render(); break;
    case 'feed': go('feed', {}, 'Feed'); break;

    /* ---- CHATS ---- */
    case 'chats': go('chats', {}, 'Chats'); break;
    case 'chat': go('chatview', { id }, 'Chat'); break;
    case 'chat-unlock': {
      const c = DB.chats.find(x => x.id === id); if (!c) return;
      const r = charge('me', { kind:'chat-unlock', amount: PRICES.chatUnlock, note:'Unlock chat' });
      if (!r.ok){ toast('Insufficient wallet'); return; }
      c.unlocked = true;
      render(); toast('Chat unlocked');
      break;
    }
    case 'chat-send': {
      const inp = document.getElementById('chatInput');
      const text = (inp?.value || '').trim();
      if (!text) return;
      const c = DB.chats.find(x => x.id === id); if (!c) return;
      Chat.send(c.id, 'me', text);
      inp.value = '';
      render();
      break;
    }

    /* ---- MORE / WALLET / SAFETY ---- */
    case 'wallet': go('wallet', {}, 'Wallet'); break;
    case 'safety': go('safety', {}, 'Trust & Safety'); break;
    case 'notifprefs': go('notifprefs', {}, 'Notifications'); break;
    case 'ai': go('ai', {}, 'AI recommendations'); break;
    case 'badges': go('badges', {}, 'Badges & streaks'); break;
    case 'lostfound': go('lostfound', {}, 'Lost & Found'); break;
    case 'shop': go('shop', {}, 'Shop'); break;
    case 'shopitem': go('shopitem', { id }, 'Item'); break;
    case 'shopbuy': {
      const it = shopById(id); if (!it) return;
      paywallPopup({
        title: 'Buy ' + it.title,
        body: 'Seller: ' + (userById(it.sellerId)?.name || '—'),
        price: it.price,
        platformFee: shopFee(it.price),
        onConfirm: () => {
          const r = charge('me', { kind:'shop-sale', amount: it.price + shopFee(it.price), note: it.title, sourceId: it.sellerId });
          if (!r.ok){ toast('Insufficient wallet'); return; }
          it.status = 'sold';
          closeLayer(); back(); toast('Purchased');
        }
      });
      break;
    }
    case 'lfadd': toast('Lost & Found posting coming soon'); break;
    case 'lffilter': state.lfFilter = el.dataset.v; render(); break;

    /* ---- APPLICATIONS ---- */
    case 'vendorapply': go('vendorapply', {}, 'Become a vendor'); break;
    case 'coachapply': go('coachapply', {}, 'Apply as coach'); break;
    case 'submitcourt': go('submitcourt', {}, 'Submit a court'); break;
    case 'vendorsubmit': {
      const name = document.getElementById('v-item')?.value.trim();
      const price = parseFloat(document.getElementById('v-price')?.value || '0');
      const note = document.getElementById('v-note')?.value.trim();
      if (!name || !price){ toast('Fill all required fields'); return; }
      if (!state.vendorDraft?.category){ toast('Pick a category'); return; }
      const r = charge('me', { kind:'vendor-listing', amount: PRICES.vendorListing, note: name });
      if (!r.ok){ toast('Insufficient wallet'); return; }
      DB.pending.vendors.push({ id: uid('pv'), userId:'me', itemName:name, category:state.vendorDraft.category, price, submitted:'just now', note, photos:0, weight:'—', shipping:'—', listingFeePaid:true });
      getMe().vendorStatus = 'pending';
      back(); toast('Application submitted');
      break;
    }
    case 'vendorfield': state.vendorDraft = Object.assign({}, state.vendorDraft, { category: el.dataset.v }); render(); break;
    case 'coachcourt': state.coachCourt = el.dataset.id; render(); break;
    case 'coachsubmit': {
      const spec = document.getElementById('co-spec')?.value.trim();
      const rate = parseFloat(document.getElementById('co-rate')?.value || '0');
      const exp = document.getElementById('co-exp')?.value.trim();
      if (!state.coachCourt || !spec || !rate){ toast('Fill all required fields'); return; }
      DB.pending.coaches.push({ id: uid('pco'), userId:'me', courtId: state.coachCourt, rate, spec, exp, submitted:'just now', cert:'—', availability:'—' });
      back(); toast('Application submitted');
      break;
    }
    case 'courtsurface': state.courtSurface = el.dataset.v; render(); break;
    case 'courtsubmit': {
      const name = document.getElementById('nc-name')?.value.trim();
      const addr = document.getElementById('nc-addr')?.value.trim();
      const price = parseFloat(document.getElementById('nc-price')?.value || '0');
      const count = parseInt(document.getElementById('nc-count')?.value || '0');
      if (!name || !addr || !price || !count){ toast('Fill all required fields'); return; }
      if (!state.courtSurface){ toast('Pick a surface'); return; }
      DB.pending.courts.push({ id: uid('pct'), name, address:addr, price, surface:state.courtSurface, courtCount:count, amenities:[], submittedBy:'me', submitted:'just now', contact:'—', hours:'—', notes:'' });
      back(); toast('Submitted for review');
      break;
    }
    case 'hostfield': state.hostFormat = el.dataset.v; render(); break;

    /* ---- DASHBOARDS ---- */
    case 'coachdash': go('coachdash', {}, 'Coach dashboard'); break;
    case 'commdash': go('commdash', {}, 'Community dashboard'); break;
    case 'bookingaction': {
      const c = courtById(el.dataset.court);
      if (!c) return;
      const b = (c.bookings || []).find(x => x.id === el.dataset.b);
      if (!b) return;
      b.status = el.dataset.s;
      render(); toast('Booking ' + b.status);
      break;
    }
    case 'setcourtstatus': {
      const me = getMe();
      const c = courtById(me.coachCourt);
      if (!c) return;
      c.courtStatus = el.dataset.v;
      render(); toast('Court ' + c.courtStatus);
      break;
    }

    /* ---- ADMIN ---- */
    case 'admintab': state.adminTab = el.dataset.v; render(); break;
    case 'admingotoapp': state.adminAppTab = el.dataset.v; render(); break;
    case 'adminappdetail': go('admindetail', { type: el.dataset.type, id: el.dataset.id }, 'Review'); break;
    case 'adminuseredit': go('adminuser', { id }, 'User'); break;
    case 'adminadd': toast('Add admin form coming soon'); break;
    case 'reportfilter': state.adminReportFilter = el.dataset.v; render(); break;
    case 'reportresolve': {
      const r = DB.reports.find(x => x.id === id);
      if (!r) return;
      r.status = 'resolved';
      render(); toast('Report resolved');
      break;
    }
    case 'removenational': {
      const u = userById(id); if (!u) return;
      adminDo(
        () => { u.isNational = false; u.rankN = null; },
        () => { u.isNational = true; },
        'Remove ' + u.name + ' from national'
      );
      render(); toast('Removed from national');
      break;
    }
    case 'addnational': {
      const u = userById(id); if (!u) return;
      adminDo(
        () => { u.isNational = true; u.rankN = DB.users.filter(x => x.isNational).length + 1; },
        () => { u.isNational = false; u.rankN = null; },
        'Add ' + u.name + ' to national'
      );
      render(); toast('Added to national');
      break;
    }
    case 'ptsminus': {
      const u = userById(id); if (!u) return;
      adminDo(
        () => { u.points = Math.max(0, u.points - 50); },
        () => { u.points += 50; },
        'Deduct 50 pts · ' + u.name
      );
      render();
      break;
    }
    case 'ptsplus': {
      const u = userById(id); if (!u) return;
      adminDo(
        () => { u.points += 50; },
        () => { u.points = Math.max(0, u.points - 50); },
        'Add 50 pts · ' + u.name
      );
      render();
      break;
    }
    case 'adminlogtoggle': adminToggleLog(id); break;
    case 'admincredit': {
      const u = userById(el.dataset.id);
      const amount = Number(el.dataset.amount);
      if (!u || !amount) return;
      topup(el.dataset.id, amount);
      render(); toast('Wallet ' + (amount > 0 ? '+' : '') + money(amount));
      break;
    }
    case 'adminrole': {
      const u = userById(el.dataset.id);
      const v = el.dataset.v;
      if (!u) return;
      adminDo(
        () => { u.role = v; },
        () => { u.role = 'user'; },
        'Set role ' + v + ' · ' + u.name
      );
      render();
      break;
    }
    case 'admintoggle': {
      const u = userById(el.dataset.id);
      const f = el.dataset.f;
      if (!u) return;
      if (f === 'verified') u.verified = !u.verified;
      if (f === 'vendor') u.vendorStatus = u.vendorStatus === 'approved' ? 'none' : 'approved';
      if (f === 'national') u.isNational = !u.isNational;
      render();
      break;
    }
    case 'approvevendor': {
      const v = DB.pending.vendors.find(x => x.id === id);
      if (!v) return;
      adminDo(
        () => {
          const u = userById(v.userId); if (u) u.vendorStatus = 'approved';
          DB.pending.vendors = DB.pending.vendors.filter(x => x.id !== id);
        },
        () => {},
        'Approve vendor · ' + v.itemName
      );
      back(); toast('Vendor approved');
      break;
    }
    case 'rejectvendor': {
      DB.pending.vendors = DB.pending.vendors.filter(x => x.id !== id);
      back(); toast('Rejected');
      break;
    }
    case 'approvecomm': {
      const k = DB.pending.communities.find(x => x.id === id);
      if (!k) return;
      DB.pending.communities = DB.pending.communities.filter(x => x.id !== id);
      DB.communities.push({ id: uid('k'), name:k.name, members: parseInt(k.members)||0, dist:500, hue:30, desc:k.desc, verified:'approved', createdBy:k.creatorId, founded:new Date().getFullYear(), events:0, pendingMembers:0, monthlyFee:0 });
      back(); toast('Community approved');
      break;
    }
    case 'rejectcomm': DB.pending.communities = DB.pending.communities.filter(x => x.id !== id); back(); toast('Rejected'); break;
    case 'approvecoach': {
      const a = DB.pending.coaches.find(x => x.id === id);
      if (!a) return;
      const u = userById(a.userId);
      const c = courtById(a.courtId);
      if (u){ u.role = 'coach'; u.coachCourt = a.courtId; }
      if (c){ c.coaches = c.coaches || []; c.coaches.push({ id:uid('co'), userId:a.userId, name:u?.name || '—', rate:a.rate, spec:a.spec, exp:a.exp, verified:true }); }
      DB.pending.coaches = DB.pending.coaches.filter(x => x.id !== id);
      back(); toast('Coach approved');
      break;
    }
    case 'rejectcoach': DB.pending.coaches = DB.pending.coaches.filter(x => x.id !== id); back(); toast('Rejected'); break;
    case 'approvecourt': {
      const ct = DB.pending.courts.find(x => x.id === id);
      if (!ct) return;
      DB.courts.push({ id: uid('c'), name:ct.name, rating:4.5, price:ct.price, dist:500, surface:ct.surface, courtCount:ct.courtCount, hue:152, status:'approved', address:ct.address, amenities:ct.amenities||[], coaches:[], playersHere:[], courtStatus:'open', bookings:[] });
      DB.pending.courts = DB.pending.courts.filter(x => x.id !== id);
      back(); toast('Court approved');
      break;
    }
    case 'rejectcourt': DB.pending.courts = DB.pending.courts.filter(x => x.id !== id); back(); toast('Rejected'); break;
    case 'adminusersave': {
      const u = userById(id); if (!u) return;
      const name = document.getElementById('au-name')?.value.trim();
      const level = document.getElementById('au-level')?.value.trim();
      const region = document.getElementById('au-region')?.value.trim();
      if (name) u.name = name;
      if (level) u.level = level;
      if (region) u.region = region;
      back(); toast('User saved');
      break;
    }
    case 'admindelete': {
      if (!confirm('Delete this user?')) return;
      DB.users = DB.users.filter(u => u.id !== id);
      back(); toast('User deleted');
      break;
    }

    /* ---- PROFILE ---- */
    case 'editprofile': go('profileform', {}, 'Edit profile'); break;
    case 'profilefield': state.profileDraft[el.dataset.f] = el.dataset.v; render(); break;
    case 'profilesave': {
      const d = state.profileDraft;
      const me = getMe();
      me.name = d.name || me.name;
      me.initials = (me.name || '?').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
      me.level = d.level; me.hand = d.hand; me.surface = d.surface;
      me.city = d.city; me.region = d.region; me.bio = d.bio;
      state.profileDraft = null;
      nav.stack = [{ screen:'profile', params:{}, title:'My Profile' }];
      render(); toast('Profile saved');
      break;
    }
    case 'idcard': go('idcard', {}, 'My RUBIX ID'); break;

    /* ---- MISC ---- */
    case 'toast': toast(el.dataset.msg || 'Done'); break;
    case 'returnadmin':
      SESSION.mode = 'admin';
      nav.stack = [{ screen:'admin', params:{}, title:'Admin' }];
      render();
      break;
    case 'ai-open': go('ai', {}, 'AI recommendations'); break;
    default:
      console.warn('Unhandled data-act:', act);
  }
});

/* Allow Enter to send chat */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'chatInput'){
    e.preventDefault();
    const sendBtn = document.querySelector('[data-act="chat-send"]');
    if (sendBtn) sendBtn.click();
  }
});

/* Screen registry additions — need 'profile', 'profileform', 'adminlogin', 'profile-detail' */
SCREENS.profile = screenProfile;
SCREENS.profileform = screenProfileForm;
SCREENS.adminlogin = screenAdminLogin;
SCREENS['profile-detail'] = function(params){
  const u = userById(params.id);
  if (!u) return '<div class="empty">Player not found.</div>';
  return '<div class="pad" style="padding-top:8px">'+
    '<div style="text-align:center;padding:20px 0">'+
      avatarHTML(u, 'av--xl')+
      '<div style="font-size:22px;font-weight:900;letter-spacing:-.04em;margin-top:14px">'+u.name+'</div>'+
      '<div style="font-size:12px;color:var(--muted);font-weight:700;margin-top:5px">📍 '+u.city+' · '+u.region+'</div>'+
      '<div style="display:flex;gap:6px;justify-content:center;margin-top:12px;flex-wrap:wrap">'+
        '<span class="badge badge--green">NTRP '+u.level+'</span>'+
        '<span class="badge badge--soft">'+u.hand+'-handed</span>'+
        '<span class="badge badge--soft">'+u.surface+'</span>'+
      '</div>'+
    '</div>'+
    '<div class="stats">'+
      '<div class="stat"><b>'+(u.stats?.played||0)+'</b><span>Matches</span></div>'+
      '<div class="stat"><b>'+winPct(u.stats||{played:0,wins:0})+'%</b><span>Win rate</span></div>'+
      '<div class="stat"><b>'+u.points+'</b><span>Points</span></div>'+
      '<div class="stat stat--hl"><b>'+u.dist+'m</b><span>Distance</span></div>'+
    '</div>'+
    '<button class="btn btn--primary btn--block" style="margin-top:14px" data-act="request" data-id="'+u.id+'">Wave · '+money(PRICES.requestPlayer)+'</button>'+
  '</div>';
};

SCREENS.adminlogin = screenAdminLogin;
