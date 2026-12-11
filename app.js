/* ============================================================
   RUBIX — RESPONSIVE, INBOX, ADD COURT, LEGAL
   ============================================================ */

/* ── Full responsive shell ─────────────────────────── */
.phone {
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
}
@media (min-width: 640px) {
  body { padding: 16px; }
  .phone {
    max-width: 520px;
    height: min(920px, calc(100dvh - 32px));
    border-radius: 26px;
    box-shadow: 0 20px 60px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.06);
  }
}
.main.main--map { padding: 0 !important; overflow: hidden !important; position: relative; }
.main.main--map > #map { position: absolute; inset: 0; }

/* Tabs — allow scroll if 7 don't fit */
.tabs { overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tab { min-width: 46px; }
.tab__ico { width: 38px; height: 26px; }
.tab svg { width: 18px; height: 18px; }
.tab span:not(.tab__ico) { font-size: 8.5px; }

/* ── Inbox & DM chat ───────────────────────────────── */
.inbox-row {
  display: flex; align-items: center; gap: 12px; padding: 13px 12px;
  border-radius: 16px; transition: background .15s; cursor: pointer;
  position: relative;
}
.inbox-row:active { background: #F5F7F2; }
.inbox-row__main { flex: 1; min-width: 0; }
.inbox-row__top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.inbox-row__name { font-size: 14px; font-weight: 800; letter-spacing: -.02em; color: var(--navy); }
.inbox-row__time { font-size: 10.5px; font-weight: 700; color: var(--muted); flex: 0 0 auto; }
.inbox-row__preview {
  font-size: 12px; font-weight: 600; color: var(--muted);
  margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.inbox-row__unread {
  min-width: 18px; height: 18px; padding: 0 6px; border-radius: 9px;
  background: var(--green); color: var(--navy); font-size: 10px; font-weight: 900;
  display: grid; place-items: center; flex: 0 0 auto;
}
.inbox-empty {
  text-align: center; padding: 60px 20px; color: var(--muted);
}
.inbox-empty__ico { font-size: 44px; opacity: .35; margin-bottom: 12px; }

.chat-top {
  position: sticky; top: 0; z-index: 10; background: #fff;
  padding: 12px 16px; display: flex; align-items: center; gap: 12px;
  border-bottom: 1px solid var(--line);
}
.chat-top__back {
  width: 36px; height: 36px; border-radius: 12px;
  display: grid; place-items: center; background: #F5F7F2; flex: 0 0 auto;
}
.chat-top__back svg { width: 18px; height: 18px; }
.chat-top__main { flex: 1; min-width: 0; }
.chat-top__name { font-size: 14px; font-weight: 800; letter-spacing: -.02em; }
.chat-top__note { font-size: 10.5px; font-weight: 600; color: var(--muted); margin-top: 2px; }

.chat-scroll {
  position: absolute; top: 61px; bottom: 68px; left: 0; right: 0;
  overflow-y: auto; padding: 16px 18px; scrollbar-width: none;
}
.chat-scroll::-webkit-scrollbar { display: none; }
.chat-bubble {
  max-width: 78%; padding: 11px 14px; border-radius: 18px;
  font-size: 13.5px; font-weight: 600; line-height: 1.45;
  margin-bottom: 8px; word-break: break-word; position: relative;
}
.chat-bubble--me {
  background: var(--navy); color: #fff;
  margin-left: auto; border-bottom-right-radius: 6px;
}
.chat-bubble--them {
  background: #fff; color: var(--navy);
  margin-right: auto; border-bottom-left-radius: 6px;
  box-shadow: 0 2px 6px rgba(10,18,32,.06);
}
.chat-bubble__time { font-size: 9.5px; font-weight: 700; opacity: .55; margin-top: 5px; display: block; }
.chat-bubble--me .chat-bubble__time { text-align: right; }
.chat-input {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
  background: #fff; border-top: 1px solid var(--line);
  display: flex; gap: 9px; align-items: center;
}
.chat-input input {
  flex: 1; padding: 12px 16px; border-radius: 16px;
  background: #F1F4EE; font-size: 14px; font-weight: 600;
}
.chat-input button {
  width: 44px; height: 44px; border-radius: 15px;
  background: var(--green); color: var(--navy);
  display: grid; place-items: center; flex: 0 0 auto;
}
.chat-input button:disabled { opacity: .4; }
.chat-auto-note {
  text-align: center; font-size: 10px; font-weight: 700; color: var(--muted);
  padding: 12px 20px 6px; letter-spacing: .02em;
}

/* ── Add court form ────────────────────────────────── */
.court-form-card {
  background: #fff; border-radius: 20px; padding: 18px;
  margin-bottom: 14px; box-shadow: var(--shadow);
  border-left: 3px solid var(--green);
}
.court-form-card__title { font-size: 14px; font-weight: 900; letter-spacing: -.02em; margin-bottom: 4px; }
.court-form-card__sub { font-size: 11.5px; color: var(--muted); font-weight: 600; margin-bottom: 14px; }
.court-form-card .form-row { margin-bottom: 12px; }
.court-form-card .form-field { margin-bottom: 12px; }
.coord-btns { display: flex; gap: 8px; margin-bottom: 12px; }
.coord-btns .btn { flex: 1; font-size: 11.5px; padding: 9px 12px; }

/* ── Legal pages ───────────────────────────────────── */
.legal-page {
  padding: 60px 20px 40px;
  background: var(--bg);
  min-height: 100%;
  color: var(--navy);
}
.legal-page__back {
  position: fixed; top: 18px; left: 18px; z-index: 5;
  width: 42px; height: 42px; border-radius: 14px;
  background: #fff; box-shadow: var(--shadow);
  display: grid; place-items: center;
}
.legal-page__back svg { width: 20px; height: 20px; }
.legal-page h1 {
  font-size: 26px; font-weight: 900; letter-spacing: -.04em;
  margin-bottom: 6px; line-height: 1.1;
}
.legal-page__updated {
  font-size: 11.5px; font-weight: 700; color: var(--muted);
  margin-bottom: 22px; display: block;
}
.legal-page h2 {
  font-size: 15px; font-weight: 900; letter-spacing: -.02em;
  margin-top: 22px; margin-bottom: 8px; color: var(--navy);
}
.legal-page p, .legal-page li {
  font-size: 13.5px; font-weight: 500; line-height: 1.65;
  color: #2B3846; margin-bottom: 10px;
}
.legal-page ul { padding-left: 20px; margin-bottom: 10px; }
.legal-page li { margin-bottom: 6px; }
.legal-page strong { font-weight: 800; color: var(--navy); }

.gate__legal {
  display: flex; justify-content: center; gap: 16px;
  margin-top: 20px; font-size: 11px; font-weight: 700;
}
.gate__legal button {
  color: rgba(255,255,255,.5);
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 4px 0;
}
.gate__legal button:hover { color: var(--green); }
