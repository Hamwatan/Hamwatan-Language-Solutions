
if(/[?&]paid=1/.test(location.search)){
  var pm=document.createElement('div');
  pm.setAttribute('role','status');
  pm.style.cssText='position:fixed;left:0;right:0;top:0;z-index:999;background:#EAF3DE;color:#173404;padding:12px 16px;text-align:center;font-size:15px';
  pm.textContent='Payment received. Email orders@hlanguagesolutions.com with your payment receipt. For documents, attach clear scans. For interpreting, send the date, time, place, language and a phone number. We return translations by secure link.';
  document.body.appendChild(pm);
}

/* ---- Live chat widget (restored) ---- */
(function(){
  if (window.__hwChatLoaded) return; window.__hwChatLoaded = true;
  var css = "  .hw * { box-sizing: border-box; }\n  .hw { font-family: Archivo, \"Segoe UI\", Roboto, Arial, sans-serif; color: var(--ink); }\n  .hw :focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; border-radius: 8px; }\n\n  /* ---------- Launcher ---------- */\n  #hw-chat-btn {\n    position: fixed; right: 22px; bottom: 22px; z-index: 9999;\n    height: 56px; padding: 0 24px 0 20px; border-radius: 999px; cursor: pointer;\n    border: 1px solid rgba(36,64,90,.35);\n    background: linear-gradient(135deg, #FFFFFF 0%, #EEF1F4 100%);\n    color: var(--ink-2);\n    box-shadow: 0 14px 30px -18px rgba(14,34,53,.4), 0 0 22px -8px rgba(74,96,117,.5);\n    display: inline-flex; align-items: center; gap: 12px;\n    transition: transform .25s ease, box-shadow .25s ease;\n  }\n  #hw-chat-btn:hover { transform: translateY(-3px); box-shadow: 0 18px 36px -16px rgba(14,34,53,.45), 0 0 30px -6px rgba(74,96,117,.65); }\n  #hw-chat-btn::after {\n    content: \"\"; width: 9px; height: 9px; border-radius: 50%; flex: none;\n    background: var(--gold-2); animation: hw-dot 2s ease-out infinite;\n  }\n  .hw-launch-label { font: 800 15px/1 Archivo, \"Segoe UI\", sans-serif; letter-spacing: .02em; transition: opacity .6s ease; white-space: nowrap; }\n  .hw-launch-label.fade { opacity: 0; }\n  @keyframes hw-ping { from { transform: scale(.92); opacity: .9; } to { transform: scale(1.3); opacity: 0; } }\n  @keyframes hw-dot { 0% { box-shadow: 0 0 0 0 rgba(74,96,117,.55); } 70%,100% { box-shadow: 0 0 0 9px rgba(74,96,117,0); } }\n\n  /* ---------- Panel ---------- */\n  #hw-chat-panel {\n    position: fixed; right: 22px; bottom: 96px; z-index: 9999;\n    width: min(380px, calc(100vw - 32px)); height: min(760px, calc(100vh - 120px));\n    background: var(--paper); border-radius: 22px; overflow: hidden;\n    border: 1px solid var(--line);\n    box-shadow: 0 40px 80px -30px rgba(14,34,53,.4);\n    display: none; flex-direction: column;\n    animation: hw-rise .35s cubic-bezier(.2,.9,.3,1.1);\n  }\n  #hw-chat-panel.open { display: flex; }\n  @keyframes hw-rise { from { opacity: 0; transform: translateY(14px) scale(.98); } }\n\n  /* Header: row 1 = company name + close, row 2 = language tabs */\n  #hw-chat-head {\n    position: relative; display: flex; flex-direction: column; gap: 12px;\n    padding: 14px 14px 14px 16px; background: var(--card);\n    border-bottom: 1px solid var(--line);\n  }\n  #hw-chat-head::before {\n    content: \"\"; position: absolute; top: 0; right: 0; width: 200px; height: 100%; pointer-events: none;\n    background: radial-gradient(150px 100px at 100% 0%, rgba(36,64,90,.18), transparent 70%);\n  }\n  .hw-head-row { position: relative; display: flex; align-items: center; gap: 10px; }\n  .hw-title { display: flex; flex-direction: column; line-height: 1.15; flex: 1; min-width: 0; }\n  .hw-title strong { font-size: 16.5px; font-weight: 800; letter-spacing: -.01em; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .hw-status { font-size: 12px; color: var(--muted); display: flex; align-items: center; gap: 7px; margin-top: 4px; }\n  .hw-status i {\n    width: 8px; height: 8px; border-radius: 50%; flex: none; background: #2FBF71;\n    box-shadow: 0 0 0 0 rgba(47,191,113,.6); animation: hw-green-blink 1.4s ease-in-out infinite;\n  }\n  @keyframes hw-green-blink {\n    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(47,191,113,.6); }\n    50% { opacity: .35; box-shadow: 0 0 0 5px rgba(47,191,113,0); }\n  }\n  .hw-rtl .hw-status { font-family: Vazirmatn, Tahoma, sans-serif; }\n\n  .hw-langs { position: relative; display: flex; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 3px; gap: 3px; }\n  .hw-head-row2 { position: relative; }\n  .hw-langs button {\n    flex: 1; border: 0; background: none; padding: 7px 8px; border-radius: 9px; cursor: pointer;\n    font: inherit; font-size: 13px; font-weight: 700; color: var(--muted); transition: background .2s, color .2s;\n  }\n  .hw-langs button[aria-pressed=true] { background: var(--card); color: var(--ink); box-shadow: 0 1px 3px rgba(14,34,53,.12), inset 0 0 0 1px var(--gold-3); }\n  .hw-langs button[data-lang=fa], .hw-langs button[data-lang=ps] { font-family: Vazirmatn, Tahoma, sans-serif; font-size: 14px; }\n\n  #hw-chat-close {\n    width: 32px; height: 32px; border-radius: 10px; cursor: pointer; flex: none;\n    background: var(--paper); border: 1px solid var(--line); color: var(--ink); font-size: 19px; line-height: 1;\n    transition: background .2s;\n  }\n  #hw-chat-close:hover { background: var(--mist); }\n  #hw-call {\n    display: inline-flex; align-items: center; gap: 6px; flex: none; padding: 6px 11px; border-radius: 999px;\n    background: var(--gold-tint); border: 1px solid rgba(36,64,90,.4); color: var(--ink);\n    font-size: 13px; font-weight: 700; text-decoration: none; transition: background .2s, transform .15s;\n  }\n  #hw-call:hover { background: var(--gold-3); transform: translateY(-1px); }\n  .hw-rtl #hw-call { font-family: Vazirmatn, Tahoma, sans-serif; }\n\n  /* Message log */\n  #hw-chat-log {\n    flex: 1; overflow-y: auto; padding: 18px 16px; display: flex; flex-direction: column; gap: 12px;\n    background: var(--paper);\n  }\n  .hw-msg {\n    max-width: 84%; padding: 11px 14px; border-radius: 18px; font-size: 14.5px; line-height: 1.55;\n    white-space: pre-wrap; word-wrap: break-word; animation: hw-in .3s ease both;\n  }\n  @keyframes hw-in { from { opacity: 0; transform: translateY(6px); } }\n  .hw-bot {\n    align-self: flex-start; color: var(--ink); background: var(--card);\n    border: 1px solid var(--line); border-top-left-radius: 6px;\n    box-shadow: 0 8px 18px -14px rgba(14,34,53,.4);\n    background-image: radial-gradient(120px 70px at 100% 0%, rgba(36,64,90,.14), transparent 70%);\n  }\n  .hw-user {\n    align-self: flex-end; color: var(--ink); background: var(--gold-tint);\n    border: 1px solid rgba(36,64,90,.25); border-bottom-right-radius: 6px;\n  }\n  .hw-msg[dir=rtl] { font-family: Vazirmatn, \"Noto Naskh Arabic\", Tahoma, sans-serif; line-height: 1.9; font-size: 15px; }\n  .hw-typing { display: inline-flex; gap: 5px; padding: 13px 15px; }\n  .hw-typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--gold); animation: hw-blink 1.2s infinite ease-in-out; }\n  .hw-typing i:nth-child(2) { animation-delay: .15s; } .hw-typing i:nth-child(3) { animation-delay: .3s; }\n  @keyframes hw-blink { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }\n\n  /* Quick replies */\n  #hw-chips {\n    display: flex; flex-wrap: wrap; gap: 7px; padding: 12px 14px 6px;\n    background: var(--card); border-top: 1px solid var(--line);\n  }\n  #hw-chips button, .hw-linkchip {\n    display: inline-flex; align-items: center; gap: 6px; font: inherit; font-size: 13px; font-weight: 600;\n    color: var(--ink-2); background: var(--paper); border: 1px solid var(--line); border-radius: 999px;\n    padding: 6px 12px; cursor: pointer; text-decoration: none; transition: background .2s, border-color .2s, transform .15s;\n  }\n  #hw-chips button:hover, .hw-linkchip:hover { background: var(--gold-tint); border-color: rgba(36,64,90,.5); transform: translateY(-1px); }\n  .hw-linkchip::before { content: \"\"; width: 6px; height: 6px; border-radius: 50%; background: var(--gold); flex: none; }\n  .hw-linkchip::after { content: \"\\2197\"; font-size: 11px; color: var(--faint); }\n  .hw-rtl #hw-chips button, .hw-rtl .hw-linkchip { font-family: Vazirmatn, Tahoma, sans-serif; }\n\n  #hw-disclaimer {\n    margin: 0; padding: 8px 16px 10px; font-size: 11.5px; line-height: 1.45; color: var(--muted);\n    background: var(--card); text-align: center;\n  }\n\n  /* Input */\n  #hw-form {\n    display: flex; gap: 8px; padding: 10px 12px 12px; background: var(--card); border-top: 1px solid var(--line);\n  }\n  #hw-input {\n    flex: 1; min-width: 0; padding: 11px 14px; border: 1px solid var(--line-2); border-radius: 14px;\n    background: var(--paper); color: var(--ink); font: inherit; font-size: 14.5px; transition: border-color .2s, box-shadow .2s;\n  }\n  #hw-input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 4px rgba(36,64,90,.18); }\n  .hw-rtl #hw-input { font-family: Vazirmatn, Tahoma, sans-serif; }\n  #hw-send {\n    background: var(--grad); color: var(--ink); border: 0; border-radius: 14px; padding: 0 18px; cursor: pointer;\n    font: inherit; font-weight: 800; font-size: 14px; box-shadow: 0 8px 18px -12px rgba(36,64,90,.9);\n    transition: filter .2s, transform .15s;\n  }\n  #hw-send:hover { filter: brightness(1.03); transform: translateY(-1px); }\n  .hw-rtl #hw-send { font-family: Vazirmatn, Tahoma, sans-serif; }\n\n  /* Cards: callback form and pages menu */\n  .hw-card {\n    position: relative; align-self: stretch; max-width: 100%; background: var(--card);\n    border: 1px solid var(--line); border-radius: 18px; padding: 16px; overflow: hidden;\n    box-shadow: 0 10px 24px -16px rgba(14,34,53,.35);\n  }\n  .hw-card::before {\n    content: \"\"; position: absolute; top: 0; right: 0; width: 140px; height: 90px; pointer-events: none;\n    background: radial-gradient(120px 80px at 100% 0%, rgba(36,64,90,.18), transparent 70%);\n  }\n  .hw-card > * { position: relative; }\n  .hw-card label { display: block; font-size: 12.5px; font-weight: 700; color: var(--muted); margin: 0 0 9px; }\n  .hw-card input, .hw-card select, .hw-card textarea {\n    display: block; width: 100%; margin-top: 5px; padding: 9px 11px; border: 1px solid var(--line-2); border-radius: 11px;\n    background: var(--paper); color: var(--ink); font: inherit; font-size: 14px;\n  }\n  .hw-card input:focus, .hw-card select:focus, .hw-card textarea:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(36,64,90,.18); }\n  .hw-card .hw-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n  .hw-card .hw-err { color: #C2412D; font-size: 12.5px; margin: 0 0 6px; }\n  .hw-card button[type=submit] {\n    width: 100%; background: var(--grad); color: var(--ink); border: 0; border-radius: 12px; padding: 11px; cursor: pointer;\n    font: inherit; font-weight: 800; font-size: 14.5px; box-shadow: 0 8px 18px -12px rgba(36,64,90,.9);\n  }\n  .hw-card button[type=submit]:hover { filter: brightness(1.03); }\n  .hw-card button[disabled] { opacity: .6; cursor: default; }\n  .hw-rtl .hw-card input, .hw-rtl .hw-card select, .hw-rtl .hw-card textarea { font-family: Vazirmatn, Tahoma, sans-serif; }\n\n  .hw-menu { display: flex; flex-direction: column; gap: 5px; max-height: 100%; overflow-y: auto; padding: 14px; }\n  .hw-group {\n    margin: 10px 0 3px; padding: 5px 10px; border-radius: 8px; background: var(--mist);\n    font-size: 11.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink);\n  }\n  .hw-group:first-child { margin-top: 0; }\n  .hw-note { margin: 0 0 4px; font-size: 12px; color: var(--muted); }\n  .hw-link {\n    display: flex; align-items: center; justify-content: space-between; gap: 8px;\n    padding: 8px 11px; border-radius: 11px; color: var(--ink); text-decoration: none;\n    font-size: 14px; font-weight: 600; background: var(--card); border: 1px solid var(--line);\n    transition: border-color .2s, background .2s;\n  }\n  .hw-link::after { content: \"\\203A\"; color: var(--gold); font-size: 18px; line-height: 1; }\n  .hw-link:hover { border-color: rgba(36,64,90,.5); background: var(--gold-tint); }\n  .hw-menu .hw-link[href^=\"tel:\"], .hw-menu .hw-link[href^=\"mailto:\"] { border-left: 3px solid var(--gold); }\n  .hw-menu .hw-link[href^=\"tel:\"]::after, .hw-menu .hw-link[href^=\"mailto:\"]::after { content: \"\"; }\n  .hw-rtl .hw-link, .hw-rtl .hw-group, .hw-rtl .hw-note { font-family: Vazirmatn, Tahoma, sans-serif; }\n  .hw-rtl .hw-group { text-transform: none; letter-spacing: 0; font-size: 13px; }\n\n  @media (max-width: 480px) {\n    #hw-chat-panel { right: 8px; left: 8px; bottom: 88px; width: auto; height: calc(100vh - 110px); }\n    #hw-chat-btn { right: 14px; bottom: 14px; }\n  }\n  @media (prefers-reduced-motion: reduce) { .hw *, .hw *::before, .hw *::after { animation: none !important; transition: none !important; } }\n\n  /* ---------- v2 polish ---------- */\n  #hw-chat-log::-webkit-scrollbar { width: 6px; }\n  #hw-chat-log::-webkit-scrollbar-thumb { background: rgba(36,64,90,.35); border-radius: 6px; }\n  .hw-msg { animation: hw-in .4s cubic-bezier(.2,.9,.3,1.05) both; }\n  .hw-hero {\n    position: relative; overflow: hidden; align-self: stretch; padding: 18px 16px 16px; border-radius: 20px;\n    background: var(--card); border: 1px solid var(--line); box-shadow: 0 14px 30px -20px rgba(14,34,53,.45);\n    animation: hw-in .5s ease both;\n  }\n  .hw-hero::before {\n    content: \"\"; position: absolute; top: -40px; right: -40px; width: 180px; height: 180px; border-radius: 50%; pointer-events: none;\n    background: radial-gradient(circle, rgba(74,96,117,.35), transparent 68%);\n  }\n  .hw-hero h3 { position: relative; margin: 0 0 12px; font-size: 17px; font-weight: 800; letter-spacing: -.01em; color: var(--ink); }\n  .hw-hero .hw-tiles { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n  .hw-tile {\n    font: inherit; font-size: 12.5px; font-weight: 700; line-height: 1.25; text-align: left; cursor: pointer;\n    color: var(--ink); background: var(--paper); border: 1px solid var(--line); border-radius: 14px;\n    padding: 12px 10px 11px; min-height: 64px; position: relative; overflow: hidden;\n    transition: transform .2s ease, border-color .2s ease, background .2s ease, box-shadow .2s ease;\n  }\n  .hw-tile::before {\n    content: \"\"; display: block; width: 22px; height: 3px; border-radius: 3px; margin-bottom: 9px; background: var(--grad);\n  }\n  .hw-tile:hover { transform: translateY(-3px); background: #fff; border-color: rgba(36,64,90,.5); box-shadow: 0 12px 20px -14px rgba(36,64,90,.8); }\n  .hw-rtl .hw-tile, .hw-rtl .hw-hero h3 { font-family: Vazirmatn, Tahoma, sans-serif; }\n  .hw-rtl .hw-tile { text-align: right; }\n  .hw-typing i { box-shadow: 0 0 8px rgba(74,96,117,.6); }\n  #hw-send { position: relative; }\n  #hw-form { box-shadow: 0 -10px 24px -22px rgba(14,34,53,.5); position: relative; z-index: 1; }\n  #hw-chips { position: relative; z-index: 1; }\n  .hw-picker .hw-tiles { grid-template-columns: repeat(2, 1fr); }\n  .hw-picker .hw-tile { min-height: 46px; padding: 10px 11px; font-size: 13px; }\n  .hw-picker .hw-tile::before { display: none; }\n  .hw-picker .hw-tile::after { content: \"\\2197\"; float: right; color: var(--faint); font-size: 11px; }\n  .hw-picker a.hw-tile { color: var(--ink-2); text-decoration: none; }\n  .hw-sub { position: relative; margin: 12px 0 7px; font-size: 11.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }\n  .hw-rtl .hw-sub { letter-spacing: 0; text-transform: none; font-family: Vazirmatn, Tahoma, sans-serif; font-size: 12.5px; }\n  .hw-start {\n    position: relative; margin-top: 14px; width: 100%; padding: 11px; border: 0; border-radius: 13px; cursor: pointer;\n    background: var(--grad); color: var(--ink); font: inherit; font-weight: 800; font-size: 14.5px;\n    box-shadow: 0 8px 18px -12px rgba(36,64,90,.9); transition: filter .2s, transform .15s;\n  }\n  .hw-start:hover { filter: brightness(1.03); transform: translateY(-1px); }\n  .hw-rtl .hw-start { font-family: Vazirmatn, Tahoma, sans-serif; }\n  @media (max-width: 480px) { .hw-picker .hw-tiles { grid-template-columns: 1fr 1fr; } }\n\n  /* ---------- fit and visibility fixes ---------- */\n  #hw-chat-head, #hw-disclaimer, #hw-form, #hw-chips { flex-shrink: 0; }\n  #hw-chat-log { min-height: 0; }\n  .hw-title { min-width: 0; }\n  .hw-title strong { white-space: normal; font-size: 15.5px; line-height: 1.25; overflow-wrap: anywhere; }\n  .hw-status { white-space: normal; line-height: 1.35; }\n  .hw-head-row { align-items: center; }\n  #hw-call { white-space: nowrap; }\n  #hw-chips { max-height: 112px; overflow-y: auto; }\n  #hw-chips button, .hw-linkchip { max-width: 100%; white-space: normal; text-align: start; line-height: 1.3; }\n  .hw-picker .hw-tile { display: flex; align-items: center; justify-content: space-between; gap: 6px; white-space: normal; line-height: 1.3; }\n  .hw-picker .hw-tile::after { float: none; margin-inline-start: auto; flex: none; }\n  .hw-tile { overflow-wrap: anywhere; }\n  .hw-disclaimer-fit, #hw-disclaimer { overflow-wrap: anywhere; }\n\n  /* picker: compact pills so every service fits without scrolling */\n  .hw-picker { padding: 14px 14px 12px; }\n  .hw-picker h3 { font-size: 16px; }\n  .hw-picker .hw-tiles { display: flex; flex-wrap: wrap; gap: 6px; grid-template-columns: none; }\n  .hw-picker .hw-tile, .hw-picker a.hw-tile {\n    width: auto; min-height: 0; padding: 7px 12px; border-radius: 999px; font-size: 13px; line-height: 1.25; flex: 0 1 auto;\n  }\n  .hw-picker .hw-sub { margin: 10px 0 6px; }\n  .hw-picker .hw-start { margin-top: 12px; padding: 10px; }\n  @media (max-width: 480px) { .hw-picker .hw-tiles { grid-template-columns: none; } }\n  /* one-line company name */\n  .hw-title strong { white-space: nowrap; font-size: 15px; overflow: hidden; text-overflow: ellipsis; overflow-wrap: normal; }\n  #hw-call { width: 34px; height: 34px; padding: 0; justify-content: center; font-size: 15px; }\n  /* ---------- soft finish: panel, language tabs, launcher ---------- */\n  #hw-chat-btn {\n    background: linear-gradient(135deg, #EEF3F8 0%, #EEF1F4 55%, #DCE3EA 100%);\n    border: 1px solid rgba(36,64,90,.4); color: var(--ink-2);\n    box-shadow: 0 16px 30px -18px rgba(36,64,90,.45), 0 0 24px -10px rgba(74,96,117,.6);\n  }\n  #hw-chat-btn:hover { box-shadow: 0 20px 34px -16px rgba(36,64,90,.5), 0 0 30px -8px rgba(74,96,117,.7); }\n\n  #hw-chat-panel {\n    border-radius: 26px; border: 1px solid rgba(36,64,90,.28);\n    background:\n      radial-gradient(280px 240px at 0% 0%, rgba(74,96,117,.16), transparent 70%),\n      radial-gradient(300px 260px at 100% 100%, rgba(36,64,90,.09), transparent 70%),\n      #F5F3EE;\n    box-shadow: 0 34px 70px -28px rgba(14,34,53,.45), 0 0 0 6px rgba(255,255,255,.55);\n  }\n  #hw-chat-panel::before {\n    content: \"\"; position: absolute; top: 0; left: 0; right: 0; height: 3px; z-index: 3; pointer-events: none;\n    background: linear-gradient(90deg, #E4E9EE, #4A6075, #D3DCE5, #E4E9EE);\n  }\n  #hw-chat-head {\n    z-index: 2; background: linear-gradient(180deg, #FFFFFF 0%, #F7F9FB 100%);\n    border-bottom: 0; padding: 18px 16px 14px; box-shadow: 0 12px 22px -22px rgba(14,34,53,.55);\n  }\n  .hw-langs { background: #E7EDF3; border: 0; border-radius: 15px; padding: 4px; gap: 4px; }\n  .hw-langs button {\n    border-radius: 11px; color: #5A6E82; background: transparent;\n    transition: background .25s ease, color .25s ease, box-shadow .25s ease;\n  }\n  .hw-langs button:hover:not([aria-pressed=true]) { background: rgba(255,255,255,.75); color: #24405A; }\n  .hw-langs button[aria-pressed=true] {\n    background: linear-gradient(135deg, #EBEFF3 0%, #E4E9EE 100%); color: #0E2235;\n    box-shadow: 0 6px 14px -8px rgba(36,64,90,.9), inset 0 0 0 1px rgba(36,64,90,.35);\n  }\n  #hw-chat-log { background: transparent; }\n  .hw-bot { background: #FFFFFF; box-shadow: 0 10px 20px -16px rgba(14,34,53,.45); }\n  .hw-user { background: linear-gradient(135deg, #EEF3F8 0%, #DCE6EF 100%); border: 0; }\n  #hw-chips { background: rgba(255,255,255,.6); backdrop-filter: blur(6px); border-top: 1px solid rgba(14,34,53,.06); }\n  #hw-disclaimer { background: transparent; }\n  #hw-form { background: rgba(255,255,255,.85); backdrop-filter: blur(6px); border-top: 0; padding: 12px; }\n  #hw-input { background: #FFFFFF; border: 1px solid rgba(36,64,90,.28); border-radius: 16px; }\n  #hw-input:focus { border-color: #24405A; }\n  #hw-send { border-radius: 16px; }\n  .hw-picker { background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFB 100%); border-radius: 22px; }\n  /* ---------- blue accent ---------- */\n  :root {\n    --grad: linear-gradient(120deg, #4A6075 0%, #24405A 55%, #24405A 100%);\n    --gold: #24405A; --gold-2: #4A6075; --gold-3: #E4E9EE; --gold-tint: #EEF1F4;\n  }\n  #hw-send, .hw-start, .hw-card button[type=submit] { color: #0E2235; text-shadow: none; }\n  #hw-send, .hw-start, .hw-card button[type=submit] { box-shadow: 0 10px 20px -12px rgba(14,34,53,.85); }\n  /* beige finish: navy text on beige buttons for contrast */\n  #hw-send, .hw-start, .hw-card button[type=submit] { color: #0E2235; text-shadow: none; }\n  .hw-open-wrap { align-self: flex-start; margin-top: -4px; }\n  .hw-open {\n    display: inline-flex; align-items: center; padding: 9px 15px; border-radius: 999px; text-decoration: none;\n    background: var(--grad); color: #0E2235; font-size: 13px; font-weight: 800;\n    box-shadow: 0 10px 20px -14px rgba(14,34,53,.9); transition: transform .15s ease, filter .2s ease;\n  }\n  .hw-open:hover { transform: translateY(-1px); filter: brightness(1.03); }\n  .hw-rtl .hw-open { font-family: Vazirmatn, Tahoma, sans-serif; }\n  /* ---------- website colors: slate navy, soft grey, gold accent ---------- */\n  :root {\n    --grad: linear-gradient(120deg, #4A6075 0%, #24405A 100%);\n    --gold: #C8902E; --gold-2: #E0AE55; --gold-3: #EAD7B0; --gold-tint: #F7F0E2;\n  }\n  #hw-chat-panel {\n    background:\n      radial-gradient(280px 240px at 0% 0%, rgba(200,144,46,.13), transparent 70%),\n      radial-gradient(300px 260px at 100% 100%, rgba(36,64,90,.10), transparent 70%),\n      #EEF1F4;\n    border: 1px solid rgba(36,64,90,.14);\n  }\n  #hw-chat-panel::before { background: linear-gradient(90deg, #E0AE55, #C8902E, #4A6075); }\n  #hw-chat-head { background: linear-gradient(180deg, #FFFFFF 0%, #F7F9FB 100%); }\n  .hw-langs { background: #E4E9EE; }\n  .hw-langs button[aria-pressed=true] {\n    background: linear-gradient(135deg, #FFFFFF 0%, #F3EAD6 100%); color: #0E2235;\n    box-shadow: 0 6px 14px -8px rgba(200,144,46,.7), inset 0 0 0 1px rgba(200,144,46,.45);\n  }\n  .hw-user { background: linear-gradient(135deg, #E4E9EE 0%, #D3DCE5 100%); }\n  #hw-chat-btn {\n    background: linear-gradient(135deg, #FFFFFF 0%, #E4E9EE 100%);\n    border: 1px solid rgba(200,144,46,.45); color: #24405A;\n  }\n  #hw-chat-btn::after { background: #C8902E; }\n  #hw-send, .hw-start, .hw-card button[type=submit] { color: #FFFFFF; text-shadow: none; }\n  .hw-open { color: #FFFFFF; }\n  .hw-picker { background: linear-gradient(180deg, #FFFFFF 0%, #F7F9FB 100%); }\n  .hw-tile { background: #F7F9FB; }\n  .hw-group, .hw-sub { color: #24405A; }\n  /* ---------- jade, gold and navy ---------- */\n  :root {\n    --jade: #1F7A5F; --jade-2: #2E9E7E; --jade-3: #7CE3A8; --jade-tint: #E3F4EE;\n    --grad: linear-gradient(120deg, #2E9E7E 0%, #1F7A5F 100%);\n  }\n  #hw-chat-panel::before { background: linear-gradient(90deg, #C8902E, #E0AE55 35%, #1F7A5F 70%, #0E2235); }\n  #hw-chat-panel {\n    background:\n      radial-gradient(280px 240px at 0% 0%, rgba(200,144,46,.13), transparent 70%),\n      radial-gradient(300px 260px at 100% 100%, rgba(31,122,95,.13), transparent 70%),\n      #EEF1F4;\n  }\n  #hw-chat-btn {\n    background: linear-gradient(135deg, #FFFFFF 0%, #E3F4EE 100%);\n    border: 1px solid rgba(31,122,95,.35); color: #0E2235;\n    box-shadow: 0 16px 30px -18px rgba(14,34,53,.45), 0 0 24px -10px rgba(31,122,95,.45);\n  }\n  #hw-chat-btn::after { background: #C8902E; }\n  .hw-langs button[aria-pressed=true] {\n    background: linear-gradient(135deg, #FFFFFF 0%, #F3EAD6 100%); color: #0E2235;\n    box-shadow: 0 6px 14px -8px rgba(200,144,46,.7), inset 0 0 0 1px rgba(200,144,46,.45);\n  }\n  .hw-user { background: linear-gradient(135deg, #E3F4EE 0%, #CDEBDF 100%); border: 1px solid rgba(31,122,95,.18); }\n  #hw-send, .hw-start, .hw-card button[type=submit] {\n    background: var(--grad); color: #FFFFFF; box-shadow: 0 10px 20px -12px rgba(31,122,95,.85);\n  }\n  .hw-open { background: var(--grad); color: #FFFFFF; box-shadow: 0 10px 20px -14px rgba(31,122,95,.9); }\n  .hw-linkchip::before, .hw-tile::after { color: #1F7A5F; }\n  .hw-linkchip::before { background: #C8902E; }\n  #hw-chips button:hover, .hw-linkchip:hover, .hw-tile:hover { background: #E3F4EE; border-color: rgba(31,122,95,.45); }\n  .hw-group, .hw-sub { color: #0E2235; }\n  .hw-group { background: #E4E9EE; }\n  #hw-input:focus { border-color: #1F7A5F; box-shadow: 0 0 0 4px rgba(31,122,95,.18); }\n  /* ---------- gold accent (site gradient), navy text ---------- */\n  :root {\n    --grad: linear-gradient(110deg, #EAD7B0 0%, #C8902E 45%, #C8902E 100%);\n  }\n  #hw-chat-panel::before { background: linear-gradient(90deg, #EAD7B0, #C8902E 50%, #E0AE55); }\n  #hw-chat-panel {\n    background:\n      radial-gradient(280px 240px at 0% 0%, rgba(200,144,46,.16), transparent 70%),\n      radial-gradient(300px 260px at 100% 100%, rgba(200,144,46,.10), transparent 70%),\n      #EEF1F4;\n  }\n  #hw-chat-btn {\n    background: linear-gradient(135deg, #FFFFFF 0%, #F7F0E2 100%);\n    border: 1px solid rgba(200,144,46,.5); color: #0E2235;\n    box-shadow: 0 16px 30px -18px rgba(14,34,53,.45), 0 0 24px -8px rgba(200,144,46,.55);\n  }\n  .hw-langs button[aria-pressed=true] {\n    background: linear-gradient(135deg, #FFFFFF 0%, #F3EAD6 100%); color: #0E2235;\n    box-shadow: 0 6px 14px -8px rgba(200,144,46,.8), inset 0 0 0 1px rgba(200,144,46,.5);\n  }\n  .hw-user { background: linear-gradient(135deg, #F7F0E2 0%, #EAD7B0 100%); border: 1px solid rgba(200,144,46,.3); }\n  #hw-send, .hw-start, .hw-card button[type=submit] {\n    background: var(--grad); color: #0E2235; box-shadow: 0 10px 20px -12px rgba(200,144,46,.9);\n  }\n  .hw-open { background: var(--grad); color: #0E2235; box-shadow: 0 10px 20px -14px rgba(200,144,46,.9); }\n  .hw-linkchip::before { background: #C8902E; }\n  .hw-tile::after { color: #C8902E; }\n  #hw-chips button:hover, .hw-linkchip:hover, .hw-tile:hover { background: #F7F0E2; border-color: rgba(200,144,46,.5); }\n  #hw-input:focus { border-color: #C8902E; box-shadow: 0 0 0 4px rgba(200,144,46,.18); }\n  .hw-group { background: #E4E9EE; }\n  /* launcher live light: blinking green, like the header */\n  #hw-chat-btn::after {\n    width: 9px; height: 9px; background: #2FBF71;\n    animation: hw-green-blink 1.4s ease-in-out infinite;\n  }\n  /* pages menu: show every option in full, no inner scrollbar */\n  .hw-menu { max-height: none; overflow: visible; padding: 16px 14px; gap: 6px; }\n  .hw-menu .hw-group { margin: 12px 0 4px; font-size: 12px; padding: 6px 10px; }\n  .hw-menu .hw-group:first-child { margin-top: 0; }\n  .hw-menu .hw-link { padding: 10px 12px; font-size: 14.5px; border-radius: 12px; }\n  .hw-menu .hw-note { font-size: 12.5px; line-height: 1.45; margin: 0 0 6px; }\n  /* launcher: soft gold pill with a light sheen sweep and a gentle pulse ring */\n  /* launcher: a speech box (rounded body with a tail, bottom left), soft gold, light sheen, gentle pulse */\n  #hw-chat-btn {\n    width: 104px; height: 104px; padding: 12px; border-radius: 50%;\n    display: flex; align-items: center; justify-content: center;\n    background:\n      linear-gradient(105deg, transparent 35%, rgba(255,255,255,.9) 50%, transparent 65%) 0 0 / 250% 100% no-repeat,\n      linear-gradient(135deg, #FFFBF2 0%, #F3E3C0 50%, #E0AE55 100%) 0 0 / 100% 100% no-repeat;\n    border: 1px solid rgba(200,144,46,.7);\n    animation: hw-launch-sheen 3.2s linear infinite, hw-launch-pulse 2.8s ease-out infinite, hw-launch-float 3.6s ease-in-out infinite;\n    box-shadow: 0 16px 30px -14px rgba(14,34,53,.45), 0 0 26px -6px rgba(200,144,46,.7);\n  }\n  /* round launcher: label wraps inside the circle, no typing dots */\n  #hw-launch-label { display: block; text-align: center; white-space: normal; line-height: 1.15; font-size: 14px; }\n  #hw-launch-label::after { content: none; }\n  @keyframes hw-launch-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -4px; } }\n  @keyframes hw-typing { 0%,100% { opacity: .35; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } }\n  /* the tail of the speech box, bottom left */\n  #hw-chat-btn::before {\n    display: none; content: \"\"; position: absolute; left: 16px; bottom: -9px; width: 16px; height: 16px;\n    background: #F3E3C0; border-right: 1px solid rgba(200,144,46,.7); border-bottom: 1px solid rgba(200,144,46,.7);\n    transform: rotate(45deg); border-bottom-right-radius: 3px; pointer-events: none;\n  }\n  #hw-launch-label { position: relative; font-weight: 600; letter-spacing: .2px; }\n  @keyframes hw-launch-sheen { from { background-position: 150% 0, 0 0; } to { background-position: -150% 0, 0 0; } }\n  @keyframes hw-launch-pulse {\n    0%   { box-shadow: 0 0 0 0 rgba(200,144,46,.45), 0 16px 30px -18px rgba(14,34,53,.45); }\n    70%, 100% { box-shadow: 0 0 0 16px rgba(200,144,46,0), 0 16px 30px -18px rgba(14,34,53,.45); }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    #hw-chat-btn { animation: none; }\n  }\n  /* FINAL launcher: a soft gold orb with a slowly turning gold-jade halo ring and a live light */\n  #hw-chat-btn {\n    isolation: isolate;\n    width: 100px; height: 100px; padding: 14px; border-radius: 50%; border: none;\n    display: flex; align-items: center; justify-content: center;\n    background: radial-gradient(circle at 34% 28%, #FFFFFF 0%, #FBF5E8 38%, #EAD7B0 78%, #E0AE55 100%);\n    box-shadow: inset 0 -8px 16px -8px rgba(200,144,46,.6), 0 18px 34px -16px rgba(14,34,53,.5), 0 0 30px -4px rgba(200,144,46,.6);\n    animation: hw-launch-float 4s ease-in-out infinite, hw-launch-pulse 2.8s ease-out infinite;\n  }\n  #hw-chat-btn::before {\n    display: block; content: \"\"; position: absolute; top: -7px; right: -7px; bottom: -7px; left: -7px;\n    width: auto; height: auto; border: 0; border-radius: 50%; transform: none; z-index: -1;\n    background: conic-gradient(from 0deg, #C8902E, #EAD7B0, #2FBF71, #E0AE55, #C8902E);\n    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));\n            mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));\n    animation: hw-halo-spin 5s linear infinite;\n  }\n  #hw-launch-label {\n    font: 800 13.5px/1.15 Archivo, \"Segoe UI\", sans-serif; color: #0E2235;\n    text-align: center; white-space: normal; letter-spacing: .01em;\n  }\n  @keyframes hw-halo-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {\n    #hw-chat-btn, #hw-chat-btn::before { animation: none; }\n  }\n  /* FINAL launcher: a speech box, soft gold, with a light sheen, a gentle float, a pulse ring and typing dots */\n  #hw-chat-btn {\n    isolation: isolate;\n    width: auto; height: auto; padding: 16px 26px; border-radius: 28px 28px 28px 8px;\n    display: flex; align-items: center; justify-content: center;\n    background: #E3B765;\n    border: 0;\n    box-shadow: 0 16px 30px -16px rgba(14,34,53,.45);\n    animation: hw-launch-float 4s ease-in-out infinite, hw-launch-pulse 2.8s ease-out infinite;\n  }\n  /* the tail of the speech box, bottom left: same solid color, so the box reads as one shape */\n  #hw-chat-btn::before {\n    display: block; content: \"\"; position: absolute; top: auto; right: auto; inset: auto;\n    left: 22px; bottom: -8px; width: 18px; height: 18px;\n    background: #E3B765; border: 0;\n    border-radius: 0 0 4px 0; transform: rotate(45deg); z-index: auto;\n    -webkit-mask: none; mask: none; animation: none; pointer-events: none;\n  }\n  #hw-launch-label {\n    display: inline-flex; align-items: center; gap: 12px; white-space: nowrap;\n    font: 800 15px/1 Archivo, \"Segoe UI\", sans-serif; color: #0E2235; letter-spacing: .02em;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    #hw-chat-btn { animation: none; }\n  }\n";
  var markup = "<div class=\"hw\">\n  <button id=\"hw-chat-btn\" aria-label=\"Open live chat\" aria-expanded=\"false\" aria-controls=\"hw-chat-panel\">\n    <span class=\"hw-launch-label\" id=\"hw-launch-label\">Live chat</span>\n  </button>\n\n  <section id=\"hw-chat-panel\" role=\"dialog\" aria-labelledby=\"hw-chat-title\">\n    <header id=\"hw-chat-head\">\n      <div class=\"hw-head-row\">\n        <div class=\"hw-title\">\n          <strong id=\"hw-chat-title\">Hamwatan Language Solutions</strong>\n          <span class=\"hw-status\"><i></i><span id=\"hw-status-text\">AI assistant \u00b7 Support 24/7</span></span>\n        </div>\n        <a id=\"hw-call\" href=\"tel:+18888399913\" aria-label=\"Call\"><span aria-hidden=\"true\">&#9742;</span></a>\n        <button id=\"hw-chat-close\" aria-label=\"Close chat\">&times;</button>\n      </div>\n      <div class=\"hw-langs hw-head-row2\" role=\"group\" aria-label=\"Language\">\n        <button type=\"button\" data-lang=\"en\" aria-pressed=\"true\">English</button>\n        <button type=\"button\" data-lang=\"fa\" aria-pressed=\"false\">\u062f\u0631\u06cc</button>\n        <button type=\"button\" data-lang=\"ps\" aria-pressed=\"false\">\u067e\u069a\u062a\u0648</button>\n      </div>\n    </header>\n    <div id=\"hw-chat-log\" role=\"log\" aria-live=\"polite\"></div>\n    <div id=\"hw-chips\"></div>\n    <p id=\"hw-disclaimer\"></p>\n    <form id=\"hw-form\" autocomplete=\"off\">\n      <label for=\"hw-input\" style=\"position:absolute;left:-9999px\">Message</label>\n      <input id=\"hw-input\" type=\"text\" maxlength=\"500\" />\n      <button type=\"submit\" id=\"hw-send\">Send</button>\n    </form>\n  </section>\n</div>\n\n";
  var st = document.createElement('style'); st.id = 'hw-chat-css'; st.textContent = css; document.head.appendChild(st);
  var wrap = document.createElement('div'); wrap.innerHTML = markup;
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  (function () {

(function () {
  // ---- CONFIG -------------------------------------------------------------------
  const CONFIG = {
    endpoint: "https://hamwatan-chat-18842072688.us-east1.run.app",     // Cloud Run URL, e.g. "https://hamwatan-chat-xxxxx-ue.a.run.app"; null = FAQ-only mode
    phone: "(888) 839-9913",
    email: "orders@hlanguagesolutions.com",
    careers: "careers@hlanguagesolutions.com"
  };
  const PHONE = CONFIG.phone, EMAIL = CONFIG.email;

  // ---- Strings. en = approved English. fa and ps = drafts pending native review. --
  const T = {
    en: {
      dir: "ltr", status: "AI assistant · Support 24/7", title: "Hamwatan Language Solutions",
      placeholder: "Type your question...", send: "Send", close: "Close chat",
      disclaimer: "I'm an automated assistant, not a person. I can't give legal or medical advice. For urgent matters, call 911.",
      topics: ["Interpreting", "Translation", "Pricing"],
      open: "Open the page",
      svc: [
        "We also offer on-demand services, including dubbing, voice-over, narration, subtitling, transcription, training, curriculum work, and AI and speech data projects.",
        "We provide ongoing language support by sector. Partnerships have a 10-hour-per-month minimum, a named contact, and a four-step onboarding.",
        "To get a quotation, tell us the service, the languages, and the date or number of pages. Our rates are on the quotation page, and larger contracts get discounts.",
        "You can read about mailing and delivery on our page, including how to send documents and track an order.",
        "We hire U.S.-based Dari, Pashto, Tajiki and Farsi linguists. Applicants sign an NDA and complete a sample test. Apply at careers@hlanguagesolutions.com.",
        "Visit our shop to see what we offer online.",
        "Read our blog for articles from our team."
      ],
      pick: { title: "What can we help you with?", askHead: "Ask us about", browseHead: "Explore our services", start: "Start chatting" },
      chips: ["Contact us", "Talk to a person", "Pages and policies"],
      greeting: "Hello, and welcome to Hamwatan Language Solutions. Choose a topic below to start.",
      hero: "How can we help you today?",
      hello: "Hello! I can help with interpreting, translation, pricing, languages, or contact details. What would you like to know?",
      emergency: "If this is an emergency, call 911 or your local emergency number now. This chat can't handle emergencies.",
      price: "Medical interpreting is $80 per hour, with a 2-hour minimum on-site. Document translation is $50 per page, with a $50 minimum. Rush orders are 1.5 times the standard rate. We offer discounts on larger contracts and assignments, and bulk translation discounts start at 5 pages. Our team will confirm the exact amount for your job.",
      interp: "We offer interpreting services. You can read about each one on our Interpreting page, or ask us for a quote.",
      transl: "We offer translation services. You can read about them on our Translation page. For a quote, tell us the document type and the languages.",
      langs: "We interpret in Dari, Pashto and Farsi, and we translate in English, Dari, Pashto, Farsi and Tajiki. We are adding Urdu, Uzbek and Russian soon. For another language, ask us and we'll check.",
      contact: "You can reach our team at " + PHONE + " (support 24/7) or email " + EMAIL + ". Linguist applications: " + CONFIG.careers + ".",
      privacy: "This chat doesn't save your conversation in your browser. Please don't send personal, medical or immigration details here. Our team can discuss those with you directly.",
      unsure: "I'm not sure about that one. Please call " + PHONE + " or email " + EMAIL + " so our team can help you.",
      down: "Sorry, the assistant is unavailable right now. Please call " + PHONE + " or email " + EMAIL + ".",
      call: "Call",
      cbIntro: "I can have our team contact you. Leave your details below and we will call or email you back. To reach someone now, call " + PHONE + ".",
      cbThanks: "Thank you. Your request is in, and our team will call or email you back. For an answer now, call " + PHONE + ".",
      cbFail: "Sorry, we couldn't send your request. Please call " + PHONE + " or email " + EMAIL + ".",
      f_name: "Name (required)", f_phone: "Phone", f_email: "Email", f_lang: "Language", f_time: "Best time to call",
      f_reason: "What do you need? (no health details)", f_submit: "Request a callback", f_sending: "Sending...",
      f_missing: "Please enter your name and a phone number or email.",
      wantsPerson: /talk to a person|real person|speak (to|with) (a |someone|somebody)|\bagent\b|call me back/i,
      kw: {
        emergency: ["emergency", "urgent", "911", "danger", "hurt", "bleeding", "ambulance", "suicid"],
        price: ["price", "pricing", "cost", "how much", "rate", "fee", "quote"],
        interp: ["interpret", "interpreter", "interpreting", "on-demand", "on demand"],
        transl: ["translat", "document"],
        langs: ["language", "dari", "pashto", "english", "farsi", "tajik"],
        contact: ["contact", "phone", "email", "where"],
        privacy: ["privacy", "data", "record", "store", "confidential"],
        greet: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"]
      }
    },
    fa: {
      dir: "rtl", status: "دستیار خودکار · پشتیبانی ۲۴ ساعته", title: "Hamwatan Language Solutions",
      placeholder: "سؤال خود را بنویسید...", send: "ارسال", close: "بستن گفتگو",
      disclaimer: "من یک دستیار خودکار هستم، نه یک شخص. نمی‌توانم مشاوره حقوقی یا پزشکی بدهم. در صورت اورژانس، با ۹۱۱ تماس بگیرید.",
      topics: ["ترجمه شفاهی", "ترجمه اسناد", "قیمت"],
      open: "صفحه را باز کنید",
      svc: [
        "ما خدمات درخواستی هم ارائه می‌دهیم، از جمله دوبله، صداگذاری، روایت، زیرنویس، پیاده‌سازی متن، آموزش، کار روی برنامه درسی و پروژه‌های داده گفتار و هوش مصنوعی.",
        "ما پشتیبانی زبانی مداوم را بر اساس بخش ارائه می‌دهیم. همکاری‌ها حداقل ۱۰ ساعت در ماه دارند، یک مسئول مشخص دارند و یک روند راه‌اندازی چهار مرحله‌ای.",
        "برای دریافت پیش‌فاکتور، خدمت، زبان‌ها و تاریخ یا تعداد صفحات را به ما بگویید. نرخ‌ها در صفحه پیش‌فاکتور است و برای قراردادهای بزرگ تخفیف داریم.",
        "درباره ارسال و تحویل، از جمله نحوه ارسال اسناد و پیگیری سفارش، در صفحه مربوطه بیشتر بخوانید.",
        "ما مترجمان دری، پشتو، تاجیکی و فارسی مقیم ایالات متحده را استخدام می‌کنیم. متقاضیان توافق‌نامه عدم افشا را امضا می‌کنند و یک آزمون نمونه انجام می‌دهند. برای درخواست به careers@hlanguagesolutions.com ایمیل بزنید.",
        "برای دیدن محصولات و خدمات آنلاین ما، به فروشگاه سر بزنید.",
        "برای مطالب تیم ما، وبلاگ را بخوانید."
      ],
      pick: { title: "به چه کمکی نیاز دارید؟", askHead: "درباره", browseHead: "خدمات ما را ببینید", start: "شروع گفتگو" },
      chips: ["تماس با ما", "صحبت با یک شخص", "صفحه‌ها و سیاست‌ها"],
      greeting: "سلام و خوش آمدید به Hamwatan Language Solutions. درباره ترجمه شفاهی، ترجمه اسناد، قیمت یا زبان‌ها بپرسید، یا یکی از موضوع‌های زیر را انتخاب کنید.",
      hero: "امروز چطور می‌توانیم کمک کنیم؟",
      hello: "سلام! من می‌توانم درباره ترجمه شفاهی، ترجمه اسناد، قیمت، زبان‌ها یا راه‌های تماس کمک کنم. چه چیزی را می‌خواهید بدانید؟",
      emergency: "اگر این یک اورژانس است، همین حالا با ۹۱۱ یا شماره اورژانس محلی خود تماس بگیرید. این گفتگو نمی‌تواند در اورژانس کمک کند.",
      price: "ترجمه شفاهی پزشکی ۸۰ دلار در ساعت است، با حداقل ۲ ساعت در محل. ترجمه اسناد ۵۰ دلار در هر صفحه است، با حداقل ۵۰ دلار. سفارش‌های فوری ۱.۵ برابر نرخ معمول هستند. ما برای قراردادهای بزرگ و پروژه‌های بزرگتر تخفیف می‌دهیم، و تخفیف ترجمه گروهی از ۵ صفحه شروع می‌شود. تیم ما مبلغ دقیق کار شما را تأیید خواهد کرد.",
      interp: "ما خدمات ترجمه شفاهی ارائه می‌دهیم. می‌توانید درباره هر خدمت در صفحه ترجمه شفاهی ما بیشتر بخوانید، یا برای دریافت قیمت از ما بپرسید.",
      transl: "ما خدمات ترجمه اسناد ارائه می‌دهیم. می‌توانید درباره آن در صفحه ترجمه ما بخوانید. برای دریافت قیمت، نوع سند و زبان‌های مورد نظر را به ما بگویید.",
      langs: "ترجمه شفاهی را به دری، پشتو و فارسی ارائه می‌دهیم. ترجمه اسناد را به انگلیسی، دری، پشتو، فارسی و تاجیکی انجام می‌دهیم. زبان‌های اردو، ازبکی و روسی به زودی اضافه می‌شوند. برای زبان دیگر، از ما بپرسید تا بررسی کنیم.",
      contact: "می‌توانید با تیم ما از طریق شماره " + PHONE + " (پشتیبانی ۲۴ ساعته) یا ایمیل " + EMAIL + " تماس بگیرید. برای همکاری به عنوان مترجم: " + CONFIG.careers,
      privacy: "این گفتگو، مکالمه شما را در مرورگرتان ذخیره نمی‌کند. لطفاً اطلاعات شخصی، پزشکی یا مربوط به مهاجرت را اینجا نفرستید. تیم ما می‌تواند این موارد را مستقیماً با شما در میان بگذارد.",
      unsure: "درباره این مورد مطمئن نیستم. لطفاً با " + PHONE + " تماس بگیرید یا به " + EMAIL + " ایمیل بزنید تا تیم ما کمک کند.",
      down: "متأسفم، دستیار در حال حاضر در دسترس نیست. لطفاً با " + PHONE + " تماس بگیرید یا به " + EMAIL + " ایمیل بزنید.",
      call: "تماس",
      cbIntro: "می‌توانیم تیم ما با شما تماس بگیرد. اطلاعات خود را در زیر وارد کنید تا با شما تماس تلفنی یا ایمیلی بگیریم. برای صحبت فوری، با " + PHONE + " تماس بگیرید.",
      cbThanks: "متشکریم. درخواست شما ثبت شد و تیم ما با شما تماس تلفنی یا ایمیلی خواهد گرفت. برای پاسخ فوری، با " + PHONE + " تماس بگیرید.",
      cbFail: "متأسفانه درخواست شما ارسال نشد. لطفاً با " + PHONE + " تماس بگیرید یا به " + EMAIL + " ایمیل بزنید.",
      f_name: "نام (الزامی)", f_phone: "تلفن", f_email: "ایمیل", f_lang: "زبان ترجیحی", f_time: "بهترین زمان برای تماس",
      f_reason: "به چه کمکی نیاز دارید؟ (لطفاً اطلاعات پزشکی ننویسید)", f_submit: "درخواست تماس", f_sending: "در حال ارسال...",
      f_missing: "لطفاً نام و یک شماره تلفن یا ایمیل وارد کنید.",
      wantsPerson: /صحبت با یک شخص|با یک شخص|با انسان|نماینده/,
      kw: {
        emergency: ["اورژانس", "فوری", "۹۱۱", "911", "خطر", "خونریزی", "آمبولانس"],
        price: ["قیمت", "هزینه", "چقدر", "نرخ", "تعرفه"],
        interp: ["ترجمه شفاهی", "مترجم شفاهی"],
        transl: ["ترجمه", "سند"],
        langs: ["زبان", "دری", "پشتو", "انگلیسی", "فارسی", "تاجیکی"],
        contact: ["تماس", "شماره", "ایمیل", "کجا"],
        privacy: ["حریم خصوصی", "اطلاعات", "ذخیره", "محرمانه"],
        greet: ["سلام", "درود", "صبح بخیر", "عصر بخیر"]
      }
    },
    ps: {
      dir: "rtl", status: "خودکاره مرستندوی · ۲۴ ساعته ملاتړ", title: "Hamwatan Language Solutions",
      placeholder: "خپله پوښتنه ولیکئ...", send: "لیږل", close: "کړکۍ وتړئ",
      disclaimer: "زه یو خودکاره مرستندوی یم، نه یو کس. زه حقوقي یا طبي مشوره نشم ورکولی. د بیړني حالت لپاره، ۹۱۱ ته زنګ ووهئ.",
      topics: ["شفاهي ژباړه", "د اسنادو ژباړه", "بیه"],
      open: "پاڼه وګورئ",
      svc: [
        "موږ د غوښتنې پر بنسټ خدمتونه هم وړاندې کوو، لکه ډابینګ، غږیز تشریح، روایت، سب ټایټل، متن ته اړول، روزنه، د درسي پلان کار، او د AI او غږ ډیټا پروژې.",
        "موږ سازمانونو ته په سکټور کې دوامداره ژبنۍ ملاتړ ورکوو. همکارۍ لږترلږه ۱۰ ساعته په میاشت کې لري، یو ټاکل شوی اړیکه نیونکی لري، او د پیل کولو ۴ ګامه پروسه لري.",
        "د بیې د وړاندیز لپاره، خدمت، ژبې، او نیټه یا د پاڼو شمیر راته ووایاست. بیې د بیې په پاڼه کې دي، او د لویو قراردادونو لپاره تخفیف شتون لري.",
        "د لیږلو او سپارلو په اړه، په دې پاڼه کې ولولئ، چې د اسنادو د لیږلو او د نظم د تعقیب لاره هم پکې ده.",
        "موږ د متحده ایالاتو مقیم دري، پښتو، تاجکي او فارسۍ ژباړونکي استخداموو. غوښتونکي د محرمیت تړون لاسلیک کوي او یوه نمونه ازموینه ورکوي. د غوښتنې لپاره careers@hlanguagesolutions.com ته بریښنالیک ولیږئ.",
        "د آنلاین محصولاتو او خدماتو لپاره پلورنځي ته لاړ شئ.",
        "د ټیم د مقالو لپاره بلاګ ولولئ."
      ],
      pick: { title: "په کوم کار کې مرسته غواړئ؟", askHead: "پوښتنه وکړئ", browseHead: "زموږ خدمتونه وګورئ", start: "خبرې پیل کړئ" },
      chips: ["اړیکه ونیسئ", "د یو کس سره خبرې", "پاڼې او شرایط"],
      greeting: "ښه راغلاست Hamwatan Language Solutions ته. د شفاهي ژباړې، د اسنادو ژباړې، بیې یا ژبو په اړه وپوښتئ، یا لاندې یوه موضوع وټاکئ.",
      hero: "نن څنګه مرسته وکړو؟",
      hello: "ښه راغلاست! زه کولای شم د شفاهي ژباړې، د اسنادو ژباړې، بیې، ژبو یا اړیکې د لارو په اړه مرسته وکړم. تاسو کوم معلومات غواړئ؟",
      emergency: "که دا بیړنی حالت دی، همدا اوس ۹۱۱ یا خپل ځایی بیړنی شمېره ته زنګ ووهئ. دا خبرې اترې په بیړنیو حالتونو کې مرسته نشي کولی.",
      price: "طبي شفاهي ژباړه په ساعت ۸۰ ډالره ده، په ځای کې لږ تر لږه ۲ ساعته. د اسنادو ژباړه په هر مخ ۵۰ ډالره ده، لږ تر لږه ۵۰ ډالره. بیړني غوښتنې معمولي نرخ ۱.۵ ځله دي. د لویو قراردادونو او لویو پروژو لپاره تخفیف شتون لري، او د ډله ییزې ژباړې تخفیف له ۵ مخونو څخه پیل کیږي. زموږ ټیم به ستاسو د کار دقیق مبلغ تایید کړي.",
      interp: "موږ شفاهي ژباړه وړاندې کوو. تاسو کولی شئ د شفاهي ژباړې په پاڼه کې د هرې خدمت په اړه نور ولولئ، یا د بیې لپاره موږ څخه وپوښتئ.",
      transl: "موږ د اسنادو ژباړه وړاندې کوو. تاسو کولی شئ زموږ په ژباړې پاڼه کې ور په اړه ولولئ. د بیې لپاره، د سند ډول او مطلوب ژبې راته ووایاست.",
      langs: "شفاهي ژباړه په دري، پښتو او فارسۍ کې وړاندې کوو. د اسنادو ژباړه په انګلیسي، دري، پښتو، فارسي او تاجکي کې کوو. اردو، ازبکي او روسي ژبې ژر اضافه کیږي. د بلې ژبې لپاره، موږ څخه وپوښتئ تر څو وڅیړو.",
      contact: "تاسو کولی شئ زموږ ټیم ته د " + PHONE + " (۲۴ ساعته ملاتړ) یا د " + EMAIL + " له لارې اړیکه ونیسئ. د ژباړونکو د همکارۍ لپاره: " + CONFIG.careers,
      privacy: "دا خبرې اترې ستاسو خبرې ستاسو په براوزر کې نه ساتي. لطفاً دلته شخصي، طبي یا د کډوالۍ معلومات مه لیږئ. زموږ ټیم کولی شي دا موضوعات مستقیم ستاسو سره وڅیړي.",
      unsure: "زه د دې په اړه ډاډه نه یم. لطفاً " + PHONE + " ته زنګ ووهئ یا " + EMAIL + " ته بریښنالیک ولیږئ، ترڅو زموږ ټیم مرسته وکړي.",
      down: "بښنه غواړم، مرستندوی اوس شتون نلري. لطفاً " + PHONE + " ته زنګ ووهئ یا " + EMAIL + " ته بریښنالیک ولیږئ.",
      call: "زنګ ووهئ",
      cbIntro: "زموږ ټیم کولی شي له تاسو سره اړیکه ونیسي. لاندې خپل معلومات ولیکئ، ترڅو تلیفوني یا بریښنالیکي اړیکه درسره ونیسو. د سمدستي خبرو لپاره، " + PHONE + " ته زنګ ووهئ.",
      cbThanks: "مننه. ستاسو غوښتنه ثبت شوه، او زموږ ټیم به تلیفوني یا بریښنالیکي اړیکه درسره ونیسي. د سمدستي ځواب لپاره، " + PHONE + " ته زنګ ووهئ.",
      cbFail: "بښنه، ستاسو غوښتنه ونه لیږل شوه. لطفاً " + PHONE + " ته زنګ ووهئ یا " + EMAIL + " ته بریښنالیک ولیږئ.",
      f_name: "نوم (اړین)", f_phone: "تلیفون", f_email: "بریښنالیک", f_lang: "ترجیح شوې ژبه", f_time: "د زنګ وهلو غوره وخت",
      f_reason: "په څه مرسته اړتیا لرئ؟ (لطفاً طبي معلومات مه لیکئ)", f_submit: "د اړیکې غوښتنه", f_sending: "لیږل کیږي...",
      f_missing: "لطفاً نوم او یو تلیفون یا بریښنالیک ولیکئ.",
      wantsPerson: /د یو کس سره|له یو کس سره|انسان|استازی/,
      kw: {
        emergency: ["بیړنی", "بیړني", "۹۱۱", "911", "خطر", "وینه", "ایمبولانس"],
        price: ["بیه", "لګښت", "څومره", "نرخ"],
        interp: ["شفاهي ژباړه", "شفاهي"],
        transl: ["ژباړه", "سند"],
        langs: ["ژبه", "ژبې", "دري", "پښتو", "انګلیسي", "فارسي", "تاجکي"],
        contact: ["اړیکه", "تلیفون", "بریښنالیک", "چیرته"],
        privacy: ["محرمیت", "معلومات", "ساتل", "محرمه"],
        greet: ["سلام", "ښه راغلاست", "ورځ مو ښه"]
      }
    }
  };

  // ---- Pages, services, policies and contact (links to hlanguagesolutions.com) ----
  const SITE = "https://hlanguagesolutions.com/";
  const POLICY_NOTE = {
    en: "Policy pages open on the homepage.",
    fa: "صفحه‌های سیاست در صفحه اصلی باز می‌شوند.",
    ps: "د تګلارو پاڼې په کور پاڼه کې پرانیستل کیږي."
  };
  const PAGES = {
    en: [
      { group: "Services", items: [
        ["Interpreting", "#/hire"], ["Translation", "#/translate"], ["On-demand services", "#/ondemand"],
        ["Partnerships", "#/partnership"], ["Get a quotation", "#/quote"], ["Mailing and delivery", "#shipping"],
        ["Careers", "#/career"], ["Shop", "#/shop"], ["Blog", "#/blog"] ] },
      { group: "Help", items: [
        ["Contact page", "#/contact"], ["FAQ", "#faq"], ["Community map", "#/map"], ["File submission policy", "#/policy"] ] },
      { group: "Policies", note: true, items: [
        ["Privacy policy", ""], ["Terms of use", ""], ["Refunds and cancellations", ""], ["Accessibility", ""], ["Cookie policy", ""] ] },
      { group: "Contact", contact: true, items: [] }
    ],
    fa: [
      { group: "خدمات", items: [
        ["ترجمه شفاهی", "#/hire"], ["ترجمه اسناد", "#/translate"], ["خدمات درخواستی", "#/ondemand"],
        ["همکاری‌های سازمانی", "#/partnership"], ["دریافت پیش‌فاکتور", "#/quote"], ["ارسال و تحویل", "#shipping"],
        ["فرصت‌های شغلی", "#/career"], ["فروشگاه", "#/shop"], ["وبلاگ", "#/blog"] ] },
      { group: "کمک", items: [
        ["تماس با ما", "#/contact"], ["سؤالات متداول", "#faq"], ["نقشه جامعه", "#/map"], ["سیاست ارسال فایل", "#/policy"] ] },
      { group: "سیاست‌ها", note: true, items: [
        ["حریم خصوصی", ""], ["شرایط استفاده", ""], ["بازپرداخت و لغو", ""], ["دسترسی‌پذیری", ""], ["سیاست کوکی", ""] ] },
      { group: "تماس", contact: true, items: [] }
    ],
    ps: [
      { group: "خدمتونه", items: [
        ["شفاهي ژباړه", "#/hire"], ["د اسنادو ژباړه", "#/translate"], ["د غوښتنې خدمتونه", "#/ondemand"],
        ["همکارۍ", "#/partnership"], ["د بیې وړاندیز", "#/quote"], ["لیږل او سپارل", "#shipping"],
        ["دندې او کار", "#/career"], ["پلورنځی", "#/shop"], ["بلاګ", "#/blog"] ] },
      { group: "مرسته", items: [
        ["اړیکه", "#/contact"], ["پوښتنې", "#faq"], ["ټولنیز نقشه", "#/map"], ["د فایلونو لیږلو تګلاره", "#/policy"] ] },
      { group: "تګلارې", note: true, items: [
        ["محرمیت", ""], ["د کارولو شرایط", ""], ["بیرته ورکول او لغوه کول", ""], ["لاسرسي وړتیا", ""], ["د کوکي تګلاره", ""] ] },
      { group: "اړیکه", contact: true, items: [] }
    ]
  };
  const CONTACT_LINES = {
    en: { phone: "Phone (support 24/7)", email: "Email", careers: "Linguist applications" },
    fa: { phone: "تلفن (پشتیبانی ۲۴ ساعته)", email: "ایمیل", careers: "درخواست همکاری مترجمان" },
    ps: { phone: "تلیفون (۲۴ ساعته ملاتړ)", email: "بریښنالیک", careers: "د ژباړونکو غوښتنې" }
  };

  // ---- Elements ------------------------------------------------------------------
  const btn = document.getElementById("hw-chat-btn");
  const panel = document.getElementById("hw-chat-panel");
  const log = document.getElementById("hw-chat-log");
  const chips = document.getElementById("hw-chips");
  const form = document.getElementById("hw-form");
  const input = document.getElementById("hw-input");
  const closeBtn = document.getElementById("hw-chat-close");
  const titleEl = document.getElementById("hw-chat-title");
  const statusEl = document.getElementById("hw-status-text");
  const disclaimerEl = document.getElementById("hw-disclaimer");
  const sendEl = document.getElementById("hw-send");
  const callBtn = document.getElementById("hw-call");
  const langBtns = document.querySelectorAll(".hw-langs button");
  let lang = "en";
  let busy = false;
  let started = false; // true once the customer begins chatting
  const history = []; // in memory only, cleared on page reload
  chips.style.display = "none"; // quick replies appear once the chat starts

  function addMessage(text, who) {
    const div = document.createElement("div");
    div.className = "hw-msg " + (who === "user" ? "hw-user" : "hw-bot");
    div.setAttribute("dir", "auto");
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function showTyping() {
    const t = document.createElement("div");
    t.className = "hw-msg hw-bot hw-typing";
    t.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(t);
    log.scrollTop = log.scrollHeight;
    return t;
  }

  function renderChips() {
    chips.innerHTML = "";
    T[lang].chips.forEach(function (label) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function () { send(label); });
      chips.appendChild(b);
    });
    PAGES[lang][0].items.slice(4, 5).forEach(function (it) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hw-linkchip";
      b.textContent = it[0];
      b.addEventListener("click", function () { showService(4); });
      chips.appendChild(b);
    });
  }

  function applyLanguage(code) {
    lang = code;
    const t = T[code];
    panel.setAttribute("dir", t.dir);
    panel.classList.toggle("hw-rtl", t.dir === "rtl");
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === code)); });
    titleEl.textContent = t.title;
    statusEl.textContent = t.status;
    input.placeholder = t.placeholder;
    input.setAttribute("dir", t.dir === "rtl" ? "rtl" : "ltr");
    sendEl.textContent = t.send;
    closeBtn.setAttribute("aria-label", t.close);
    callBtn.setAttribute("aria-label", t.call);
    disclaimerEl.textContent = t.disclaimer;
    disclaimerEl.setAttribute("dir", t.dir);
    renderChips();
  }

  // Latin keywords must start at a word boundary (so "rate" will not match "generate").
  // Persian and Pashto keywords use plain substring matching.
  function matches(text, words) {
    const s = text.toLowerCase();
    return words.some(function (w) {
      const k = w.toLowerCase();
      if (/^[\x00-\x7F]+$/.test(k)) {
        return new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(s);
      }
      return s.indexOf(k) !== -1;
    });
  }

  function faqAnswer(text) {
    const t = T[lang];
    const order = ["emergency", "price", "interp", "transl", "langs", "contact", "privacy", "greet"];
    const replyKey = { emergency: "emergency", price: "price", interp: "interp", transl: "transl", langs: "langs", contact: "contact", privacy: "privacy", greet: "hello" };
    for (const k of order) {
      if (matches(text, t.kw[k])) return t[replyKey[k]];
    }
    return null;
  }

  function linkEl(label, href, external) {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    a.className = "hw-link";
    return a;
  }

  function showPages() {
    const t = T[lang];
    const card = document.createElement("div");
    card.className = "hw-card hw-menu";
    card.setAttribute("dir", t.dir);
    PAGES[lang].forEach(function (g) {
      const h = document.createElement("p");
      h.className = "hw-group";
      h.textContent = g.group;
      card.appendChild(h);
      if (g.note) {
        const n = document.createElement("p");
        n.className = "hw-note";
        n.textContent = POLICY_NOTE[lang];
        card.appendChild(n);
      }
      if (g.contact) {
        const c = CONTACT_LINES[lang];
        card.appendChild(linkEl(c.phone + ": " + CONFIG.phone, "tel:+18888399913", false));
        card.appendChild(linkEl(c.email + ": " + CONFIG.email, "mailto:" + CONFIG.email, false));
        card.appendChild(linkEl(c.careers + ": " + CONFIG.careers, "mailto:" + CONFIG.careers, false));
      }
      g.items.forEach(function (it) {
        card.appendChild(linkEl(it[0], it[1] ? SITE + it[1] : SITE, true));
      });
    });
    log.appendChild(card);
    log.scrollTop = log.scrollHeight;
  }

  function showCallbackForm() {
    const t = T[lang];
    const card = document.createElement("form");
    card.className = "hw-card";
    card.innerHTML =
      '<div class="hw-row">' +
        '<label>' + t.f_name + '<input name="name" maxlength="100" required></label>' +
        '<label>' + t.f_phone + '<input name="phone" maxlength="30" type="tel"></label>' +
      '</div>' +
      '<label>' + t.f_email + '<input name="email" maxlength="120" type="email"></label>' +
      '<div class="hw-row">' +
        '<label>' + t.f_lang + '<select name="language"><option>English</option><option>Dari</option><option>Pashto</option></select></label>' +
        '<label>' + t.f_time + '<input name="bestTime" maxlength="80"></label>' +
      '</div>' +
      '<label>' + t.f_reason + '<textarea name="reason" maxlength="500" rows="2"></textarea></label>' +
      '<input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">' +
      '<p class="hw-err"></p>' +
      '<button type="submit">' + t.f_submit + '</button>';
    card.setAttribute("dir", t.dir);
    log.appendChild(card);
    log.scrollTop = log.scrollHeight;

    const err = card.querySelector(".hw-err");
    const submitBtn = card.querySelector("button");
    card.addEventListener("submit", async function (e) {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(card).entries());
      if (!d.name || !(d.phone || d.email)) { err.textContent = t.f_missing; return; }
      err.textContent = "";
      submitBtn.disabled = true;
      submitBtn.textContent = t.f_sending;
      try {
        const res = await fetch(CONFIG.endpoint + "/callback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(d)
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        card.remove();
        addMessage(t.cbThanks, "bot");
      } catch (x) {
        submitBtn.disabled = false;
        submitBtn.textContent = t.f_submit;
        addMessage(t.cbFail, "bot");
      }
    });
  }

  async function askAI() {
    const res = await fetch(CONFIG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-10), language: T[lang].dir === "rtl" ? (lang === "fa" ? "Dari" : "Pashto") : "English" })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    return String(data.reply || "").slice(0, 2000);
  }

  async function send(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true;
    const t = T[lang];
    const picker = log.querySelector(".hw-picker");
    if (picker) picker.remove();
    beginChat();
    addMessage(text, "user");
    history.push({ role: "user", content: text });

    if (text === t.chips[2]) { showPages(); busy = false; return; }

    if (t.wantsPerson.test(text)) {
      if (CONFIG.endpoint) addMessage(t.cbIntro, "bot");
      else addMessage(t.contact, "bot");
      if (CONFIG.endpoint) showCallbackForm();
      busy = false;
      return;
    }

    let reply = faqAnswer(text);
    if (!reply && CONFIG.endpoint) {
      const typing = showTyping();
      try {
        reply = await askAI();
      } catch (e) {
        reply = t.down;
      }
      typing.remove();
    }
    if (!reply) reply = t.unsure;

    addMessage(reply, "bot");
    history.push({ role: "assistant", content: reply });
    const topicIdx = t.topics.indexOf(text);
    if (topicIdx !== -1) {
      const pi = [0, 1, 4][topicIdx];
      addLink(SITE + PAGES[lang][0].items[pi][1], PAGES[lang][0].items[pi][0]);
    }
    busy = false;
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.lang === lang) return;
      applyLanguage(b.dataset.lang);
      if (!started) {
        clearLog();
        showPicker();
      } else {
        addMessage(T[lang].greeting, "bot");
      }
    });
  });

  function clearLog() {
    while (log.firstChild) log.removeChild(log.firstChild);
  }

  // The service picker: every service the customer can choose before chatting.
  function showPicker() {
    const t = T[lang];
    const box = document.createElement("div");
    box.className = "hw-hero hw-picker";
    box.setAttribute("dir", t.dir);

    const h = document.createElement("h3");
    h.textContent = t.pick.title;
    box.appendChild(h);

    const h1 = document.createElement("p");
    h1.className = "hw-sub";
    h1.textContent = t.pick.askHead;
    box.appendChild(h1);

    const g1 = document.createElement("div");
    g1.className = "hw-tiles";
    t.topics.concat(t.chips).forEach(function (label) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hw-tile";
      b.textContent = label;
      b.addEventListener("click", function () { send(label); });
      g1.appendChild(b);
    });
    box.appendChild(g1);

    const h2 = document.createElement("p");
    h2.className = "hw-sub";
    h2.textContent = t.pick.browseHead;
    box.appendChild(h2);

    const g2 = document.createElement("div");
    g2.className = "hw-tiles";
    PAGES[lang][0].items.slice(2, 9).forEach(function (it, k) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hw-tile";
      b.textContent = it[0];
      b.addEventListener("click", function () { showService(k + 2); });
      g2.appendChild(b);
    });
    box.appendChild(g2);

    const start = document.createElement("button");
    start.type = "button";
    start.className = "hw-start";
    start.textContent = t.pick.start;
    start.addEventListener("click", function () { box.remove(); beginChat(); });
    box.appendChild(start);

    log.appendChild(box);
    log.scrollTop = log.scrollHeight;
    return box;
  }

  // A page service: explain it in the chat, then offer the website page.
  function showService(i) {
    const t = T[lang];
    const item = PAGES[lang][0].items[i];
    const picker = log.querySelector(".hw-picker");
    if (picker) picker.remove();
    beginChat();
    addMessage(item[0], "user");
    history.push({ role: "user", content: item[0] });
    const reply = t.svc[i - 2];
    addMessage(reply, "bot");
    history.push({ role: "assistant", content: reply });
    addLink(SITE + item[1], item[0]);
  }

  // A button in the chat that opens a page on the website.
  function addLink(href, label) {
    const wrap = document.createElement("div");
    wrap.className = "hw-open-wrap";
    const a = document.createElement("a");
    a.className = "hw-open";
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = T[lang].open + " · " + label + " \u2197";
    wrap.appendChild(a);
    log.appendChild(wrap);
    log.scrollTop = log.scrollHeight;
  }

  function beginChat() {
    if (started) return;
    started = true;
    addMessage(T[lang].greeting, "bot");
    chips.style.display = "";
    renderChips();
  }

  function setOpen(open) {
    panel.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!log.childElementCount) { if (started) addMessage(T[lang].greeting, "bot"); else showPicker(); }
      input.focus();
    }
  }

  const launchLabels = ["Live chat", "گفتگوی زنده", "ژوندۍ خبرې اترې"];
  const launchEl = document.getElementById("hw-launch-label");
  let launchIdx = 0;
  setInterval(function () {
    launchIdx = (launchIdx + 1) % launchLabels.length;
    launchEl.classList.add("fade");
    setTimeout(function () {
      launchEl.textContent = launchLabels[launchIdx];
      launchEl.setAttribute("dir", "auto");
      launchEl.classList.remove("fade");
    }, 600);
  }, 5000);

  applyLanguage("en");
  btn.addEventListener("click", function () { setOpen(!panel.classList.contains("open")); });
  closeBtn.addEventListener("click", function () { setOpen(false); btn.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) closeBtn.click(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); const v = input.value; input.value = ""; send(v); });
})();

  })();
})();
