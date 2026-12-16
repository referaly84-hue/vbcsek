/* Adsgram monetization, Sponsors + RFS Bonus, Friendly Ad Gates, Telegram Leaderboard Identity, Multi-Market Matchday Predictions League, and National Team Proposals */

interface AppBridge {
  api: (path: string, body?: any) => Promise<any>;
  act: (fn: () => Promise<any>, okMsg?: string | ((d: any) => string)) => Promise<any>;
  e: (s: any) => string;
  toast: (msg: string, isErr?: boolean) => void;
  modal: (html: string, mount?: (el: HTMLElement, close: () => void) => void) => void;
  S: { tok: string; code: string; me: any; st: any };
  teamName: (id: string) => string;
  teamLogo: (id: string) => string;
  compName: (id: string) => string;
  pgClub: (app: HTMLElement) => Promise<void>;
  pgNational: (app: HTMLElement) => Promise<void>;
  pgAdmin: (app: HTMLElement) => Promise<void>;
  getClubTid: () => string;
}

declare global {
  interface Window {
    __RPL_APP__?: AppBridge;
    __TG_USER__?: {
      tgId?: string;
      displayName?: string;
      username?: string;
      photoUrl?: string;
      verified?: boolean;
      linkedTeamId?: string | null;
    } | null;
    Adsgram?: {
      init: (opts: { blockId: string; debug?: boolean; debugConsole?: boolean }) => {
        show: () => Promise<{ done?: boolean; error?: boolean; state?: string; description?: string }>;
        addEventListener?: (event: string, cb: (e?: any) => void) => void;
        removeEventListener?: (event: string, cb: (e?: any) => void) => void;
        destroy?: () => void;
      };
    };
    Telegram?: any;
    __RPL_EXT__?: any;
    __ADSGRAM_SDK_STATE__?: string;
    __ADSGRAM_SDK_SRC__?: string;
    __ADSGRAM_FALLBACK_STARTED__?: boolean;
    __loadAdsgramFallback?: () => void;
  }
}

function ensureExtStyles() {
  if (typeof document === 'undefined') return;
  let st = document.getElementById('rpl_ext_styles') as HTMLStyleElement | null;
  if (!st) {
    st = document.createElement('style');
    st.id = 'rpl_ext_styles';
    document.head.appendChild(st);
  }
  st.textContent = `
    .pred-hero{
      background:linear-gradient(135deg,#0b281c 0%,#123d2b 100%);
      color:#ffffff;
      border-radius:14px;
      padding:18px 20px;
      margin-bottom:14px;
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      justify-content:space-between;
      gap:16px;
      border:1px solid #1d583e;
    }
    .pred-hero-title{
      font:700 22px Unbounded,sans-serif;
      margin:0 0 4px;
      color:#ffffff;
      letter-spacing:-0.01em;
    }
    .pred-hero-sub{
      font-size:13px;
      color:#cde2d4;
      line-height:1.4;
    }
    .pred-hero-right{
      display:flex;
      align-items:center;
      gap:14px;
      flex-wrap:wrap;
    }
    .pred-wallet{
      background:rgba(255,255,255,0.08);
      border:1px solid rgba(255,255,255,0.16);
      border-radius:10px;
      padding:8px 14px;
      text-align:right;
      font-variant-numeric:tabular-nums;
    }
    .pred-wallet-lbl{
      font-size:11px;
      color:#b8d4c2;
    }
    .pred-wallet-val{
      font:700 18px Unbounded,sans-serif;
      color:#f0c419;
      margin-top:1px;
    }
    .pred-tg-user{
      display:flex;
      align-items:center;
      gap:9px;
      font-size:13px;
      color:#e8f2ec;
    }
    .pred-tg-ava{
      width:32px;
      height:32px;
      border-radius:50%;
      object-fit:cover;
      border:1.5px solid rgba(255,255,255,0.35);
      flex-shrink:0;
    }
    .pred-ads-panel{
      position:relative;
      overflow:hidden;
      background:linear-gradient(180deg,#ffffff 0%,#f2f8f4 100%);
      border:1px solid #c3d8cb;
      border-top:3px solid #166534;
      border-radius:14px;
      padding:14px 16px;
      margin-bottom:14px;
      box-shadow:0 4px 16px rgba(13,47,33,0.05);
    }
    .pred-ads-head{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
      margin-bottom:12px;
    }
    .pred-ads-title-wrap{
      display:flex;
      align-items:center;
      gap:10px;
    }
    .pred-ads-title-ico{
      width:30px;
      height:30px;
      border-radius:8px;
      background:#0d2f21;
      color:#f0c419;
      display:flex;
      align-items:center;
      justify-content:center;
      flex-shrink:0;
      border:1px solid #1f5c3f;
    }
    .pred-ads-title{
      font:700 14.5px Unbounded,Onest,sans-serif;
      color:#0d2f21;
      letter-spacing:-0.01em;
    }
    .pred-ads-sub{
      font-size:12px;
      color:#536b5d;
      margin-top:1px;
    }
    .pred-ads-grid{
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));
      gap:10px;
    }
    .sp-cards-grid{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:12px;
    }
    .coin-offer-btn{
      appearance:none;
      -webkit-appearance:none;
      position:relative;
      overflow:hidden;
      display:flex;
      flex-direction:column;
      justify-content:space-between;
      gap:10px;
      width:100%;
      min-height:88px;
      text-align:left;
      background:linear-gradient(160deg,#ffffff 0%,#f3f9f5 100%);
      color:#10261c;
      border:1.5px solid #c6dacd;
      border-radius:12px;
      padding:12px 13px 11px;
      cursor:pointer;
      transition:border-color .16s ease,background .16s ease,transform .14s ease,box-shadow .16s ease;
    }
    .coin-offer-btn::after{
      content:'';
      position:absolute;
      right:-22px;
      bottom:-22px;
      width:74px;
      height:74px;
      border-radius:50%;
      border:2px solid rgba(22,101,52,0.08);
      pointer-events:none;
    }
    .coin-offer-btn.featured{
      background:linear-gradient(155deg,#0d2f21 0%,#144530 100%);
      border-color:#1e5f43;
      color:#ffffff;
    }
    .coin-offer-btn.featured::after{
      border-color:rgba(240,196,25,0.14);
    }
    .coin-offer-btn:hover:not(:disabled){
      border-color:#15803d;
      background:linear-gradient(160deg,#ffffff 0%,#e9f6ee 100%);
      transform:translateY(-2px);
      box-shadow:0 6px 16px rgba(13,47,33,0.09);
    }
    .coin-offer-btn.featured:hover:not(:disabled){
      border-color:#f0c419;
      background:linear-gradient(155deg,#103828 0%,#195239 100%);
      box-shadow:0 8px 18px rgba(13,47,33,0.18);
    }
    .coin-offer-btn:disabled{
      opacity:.56;
      cursor:not-allowed;
    }
    .coin-offer-top{
      position:relative;
      z-index:1;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      width:100%;
    }
    .coin-offer-left{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:0;
      flex:1;
    }
    .coin-offer-ico{
      width:38px;
      height:38px;
      border-radius:10px;
      background:#0d2f21;
      color:#f0c419;
      border:1px solid #1e5b3f;
      display:flex;
      align-items:center;
      justify-content:center;
      flex-shrink:0;
    }
    .coin-offer-btn.featured .coin-offer-ico{
      background:rgba(240,196,25,0.15);
      border-color:rgba(240,196,25,0.38);
      color:#f0c419;
    }
    .coin-offer-name{
      font:700 13.5px Onest,system-ui,sans-serif;
      color:#0d2f21;
      line-height:1.25;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .coin-offer-btn.featured .coin-offer-name{
      color:#ffffff;
    }
    .coin-offer-meta{
      font-size:11.5px;
      color:#556e60;
      margin-top:2px;
      font-variant-numeric:tabular-nums;
    }
    .coin-offer-btn.featured .coin-offer-meta{
      color:#c3ddd0;
    }
    .coin-offer-reward{
      display:inline-flex;
      align-items:center;
      gap:5px;
      padding:6px 10px;
      border-radius:9px;
      background:#0d2f21;
      color:#f0c419;
      font:700 13px Unbounded,sans-serif;
      white-space:nowrap;
      flex-shrink:0;
      font-variant-numeric:tabular-nums;
      border:1px solid #1c553b;
    }
    .coin-offer-btn.featured .coin-offer-reward{
      background:#f0c419;
      color:#0d2f21;
      border-color:#ffd747;
    }
    .coin-offer-foot{
      position:relative;
      z-index:1;
      display:flex;
      align-items:center;
      gap:10px;
      width:100%;
    }
    .coin-offer-track{
      flex:1;
      height:6px;
      border-radius:99px;
      background:#dfebe3;
      overflow:hidden;
    }
    .coin-offer-btn.featured .coin-offer-track{
      background:rgba(255,255,255,0.16);
    }
    .coin-offer-fill{
      height:100%;
      border-radius:99px;
      background:linear-gradient(90deg,#166534 0%,#22c55e 100%);
      transition:width .25s ease;
    }
    .coin-offer-btn.featured .coin-offer-fill{
      background:linear-gradient(90deg,#eab308 0%,#fde047 100%);
    }
    .coin-offer-count{
      font-size:11px;
      font-weight:700;
      color:#4b6456;
      white-space:nowrap;
      font-variant-numeric:tabular-nums;
    }
    .coin-offer-btn.featured .coin-offer-count{
      color:#d5eae0;
    }
    .pred-toolbar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      flex-wrap:wrap;
      margin-bottom:14px;
      border-bottom:2px solid var(--line);
      padding-bottom:8px;
    }
    .pred-tabs{
      display:flex;
      gap:6px;
      flex-wrap:wrap;
    }
    .pred-tabs button{
      background:transparent;
      border:0;
      padding:8px 13px;
      min-height:40px;
      border-radius:8px;
      cursor:pointer;
      font-weight:600;
      font-size:13.5px;
      color:var(--muted);
      transition:background .12s,color .12s;
      white-space:nowrap;
    }
    .pred-tabs button:hover{
      color:var(--ink);
      background:#eef4f0;
    }
    .pred-tabs button.on{
      background:#0d2f21;
      color:#ffffff;
    }
    .pred-stake-bar{
      display:flex;
      align-items:center;
      gap:6px;
      flex-wrap:wrap;
    }
    .pred-stake-lbl{
      font-size:12.5px;
      font-weight:600;
      color:#5b7064;
      margin-right:2px;
    }
    .pred-stake-btn{
      min-width:38px;
      min-height:36px;
      padding:4px 10px;
      border-radius:7px;
      border:1px solid #c7d6cc;
      background:#ffffff;
      color:#10261c;
      font-weight:700;
      font-size:13px;
      font-variant-numeric:tabular-nums;
      cursor:pointer;
      transition:all .12s;
    }
    .pred-stake-btn:hover{
      border-color:#1b5c3f;
    }
    .pred-stake-btn.on{
      background:#1b5c3f;
      border-color:#1b5c3f;
      color:#ffffff;
    }
    .pred-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:14px;
    }
    .pred-card{
      background:#ffffff;
      border:1px solid #d1ded5;
      border-radius:12px;
      padding:15px 16px;
      display:flex;
      flex-direction:column;
      gap:12px;
    }
    .pred-card.pred-card-mot{
      border-color:rgba(217,119,6,0.55);
      background:linear-gradient(180deg,#fffdf4 0%,#ffffff 120px);
    }
    .pred-mot-bar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      flex-wrap:wrap;
      padding:6px 10px;
      border-radius:8px;
      background:#fefce8;
      border:1px solid rgba(217,119,6,0.38);
      font-size:11.5px;
      font-weight:700;
      color:#854d0e;
    }
    .pred-card-head{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      font-size:12px;
      color:#5b7064;
      font-variant-numeric:tabular-nums;
    }
    .pred-teams{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);
      align-items:center;
      gap:10px;
    }
    .pred-team{
      display:flex;
      align-items:center;
      gap:8px;
      min-width:0;
    }
    .pred-team.away{
      justify-content:flex-end;
      text-align:right;
    }
    .pred-team-logo{
      width:28px;
      height:28px;
      object-fit:contain;
      flex-shrink:0;
    }
    .pred-team-name{
      font:700 14.5px Onest,system-ui,sans-serif;
      color:#0d2f21;
      overflow:hidden;
      text-overflow:ellipsis;
      white-space:nowrap;
    }
    .pred-vs{
      font-size:12px;
      font-weight:700;
      color:#85998d;
    }
    .pred-sec-lbl{
      font-size:11.5px;
      font-weight:600;
      color:#5b7064;
      margin-bottom:5px;
      display:flex;
      justify-content:space-between;
      align-items:center;
    }
    .pred-line-3{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:6px;
    }
    .pred-line-2{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:6px;
    }
    .pred-quick-split{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:10px;
      padding-top:10px;
      border-top:1px solid #ebf1ed;
    }
    .pred-odd-btn{
      appearance:none;
      -webkit-appearance:none;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:6px;
      width:100%;
      min-height:42px;
      padding:7px 10px;
      border-radius:8px;
      border:1px solid #d0ddd4;
      background:#f7faf8;
      color:#10261c;
      font-size:13px;
      font-weight:500;
      cursor:pointer;
      transition:border-color .12s,background .12s,color .12s;
      text-align:left;
    }
    .pred-odd-btn:hover:not(:disabled){
      border-color:#1b5c3f;
      background:#edf6f0;
    }
    .pred-odd-btn.on{
      background:#0d2f21;
      border-color:#0d2f21;
      color:#ffffff;
    }
    .pred-odd-btn.betted{
      background:#f0fdf4;
      border-color:#86efac;
      color:#166534;
      cursor:default;
    }
    .pred-odd-k{
      overflow:hidden;
      text-overflow:ellipsis;
      white-space:nowrap;
    }
    .pred-odd-v{
      font-variant-numeric:tabular-nums;
      font-weight:700;
      font-size:13px;
      color:#0d2f21;
      flex-shrink:0;
    }
    .pred-odd-btn.on .pred-odd-v{
      color:#f0c419;
    }
    .pred-odd-btn.betted .pred-odd-v{
      color:#15803d;
    }
    .pred-more-btn{
      appearance:none;
      -webkit-appearance:none;
      width:100%;
      min-height:40px;
      padding:8px 12px;
      border-radius:8px;
      border:1px dashed #c2d3c8;
      background:#fbfdfb;
      color:#1b5c3f;
      font-size:12.5px;
      font-weight:600;
      display:flex;
      align-items:center;
      justify-content:space-between;
      cursor:pointer;
      transition:background .12s,border-color .12s;
    }
    .pred-more-btn:hover{
      background:#f1f7f3;
      border-color:#1b5c3f;
    }
    .pred-more-panel{
      padding-top:10px;
      border-top:1px solid #e5eee8;
      display:flex;
      flex-direction:column;
      gap:10px;
    }
    .pred-es-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:6px;
    }
    .pred-es-custom{
      display:flex;
      align-items:center;
      gap:6px;
      margin-top:6px;
      flex-wrap:wrap;
    }
    .pred-inline-input{
      width:48px !important;
      padding:5px 6px !important;
      text-align:center;
      font-variant-numeric:tabular-nums;
    }
    .pred-slip{
      background:#0d2f21;
      color:#ffffff;
      border-radius:10px;
      padding:11px 13px;
      display:flex;
      flex-direction:column;
      gap:9px;
    }
    .pred-slip-top{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
    }
    .toast{
      z-index:2500 !important;
    }
    .pred-slip-cta{
      background:#f0c419;
      color:#0d2f21;
      border:0;
      border-radius:7px;
      padding:8px 15px;
      min-height:38px;
      font-weight:700;
      font-size:13px;
      cursor:pointer;
      white-space:nowrap;
    }
    .pred-slip-cta:hover:not(:disabled){
      background:#ffd43b;
    }
    .pred-slip-cta:disabled{
      opacity:0.65;
      cursor:not-allowed;
    }
    .pred-active-bets{
      border-top:1px solid #e5eee8;
      padding-top:8px;
      display:flex;
      flex-direction:column;
      gap:4px;
      font-size:12.5px;
      font-variant-numeric:tabular-nums;
    }
    .pred-active-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      color:#166534;
    }
    .pred-prob-wrap{
      display:flex;
      flex-direction:column;
      gap:4px;
    }
    .pred-prob-bar{
      height:5px;
      border-radius:999px;
      overflow:hidden;
      display:flex;
      background:#e7efea;
    }
    .pred-prob-1{ background:#1b5c3f; }
    .pred-prob-x{ background:#9fb3a7; }
    .pred-prob-2{ background:#2b6cb0; }
    .pred-prob-meta{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      font-size:11px;
      color:#5b7064;
      font-variant-numeric:tabular-nums;
      flex-wrap:wrap;
    }
    .pred-mkt-tabs{
      display:flex;
      gap:5px;
      flex-wrap:wrap;
      padding-bottom:6px;
      border-bottom:1px solid #e5eee8;
    }
    .pred-mkt-tab{
      appearance:none;
      -webkit-appearance:none;
      background:#f2f6f3;
      border:1px solid #d5e1d9;
      border-radius:7px;
      padding:5px 10px;
      font-size:12px;
      font-weight:600;
      color:#3d5347;
      cursor:pointer;
      transition:all .12s;
    }
    .pred-mkt-tab:hover{
      border-color:#1b5c3f;
      color:#0d2f21;
    }
    .pred-mkt-tab.on{
      background:#0d2f21;
      border-color:#0d2f21;
      color:#ffffff;
    }
    .pred-filter-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
      margin-bottom:14px;
    }
    .pred-comp-pills{
      display:flex;
      gap:6px;
      flex-wrap:wrap;
    }
    .pred-comp-pill{
      appearance:none;
      background:#ffffff;
      border:1px solid #cddad1;
      border-radius:8px;
      padding:6px 11px;
      font-size:12.5px;
      font-weight:600;
      color:#3d5347;
      cursor:pointer;
    }
    .pred-comp-pill.on{
      background:#1b5c3f;
      border-color:#1b5c3f;
      color:#ffffff;
    }
    .pred-search-input{
      min-width:200px;
      max-width:260px;
      padding:7px 11px !important;
      font-size:13px !important;
    }
    .pred-coupon-dock{
      position:fixed;
      right:18px;
      bottom:16px;
      width:min(430px, calc(100vw - 24px));
      background:#0d2f21;
      color:#ffffff;
      border-radius:14px;
      box-shadow:0 14px 36px rgba(9,32,22,0.38);
      border:1px solid rgba(255,255,255,0.14);
      z-index:1200;
      overflow:hidden;
    }
    .pred-coupon-head{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:11px 14px;
      background:#092419;
      cursor:pointer;
    }
    .pred-coupon-body{
      max-height:54vh;
      overflow-y:auto;
      padding:10px 12px;
      display:flex;
      flex-direction:column;
      gap:8px;
    }
    .pred-coupon-item{
      background:rgba(255,255,255,0.08);
      border:1px solid rgba(255,255,255,0.12);
      border-radius:10px;
      padding:9px 10px;
      display:flex;
      flex-direction:column;
      gap:7px;
    }
    .pred-coupon-item-top{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:8px;
    }
    .pred-coupon-stake-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      flex-wrap:wrap;
      font-variant-numeric:tabular-nums;
    }
    .pred-coupon-qty{
      display:flex;
      align-items:center;
      gap:4px;
    }
    .pred-coupon-qty button{
      min-width:28px;
      height:28px;
      border-radius:6px;
      border:1px solid rgba(255,255,255,0.22);
      background:rgba(255,255,255,0.12);
      color:#ffffff;
      font-weight:700;
      font-size:12.5px;
      cursor:pointer;
      padding:0 6px;
    }
    .pred-coupon-qty button:hover{
      background:rgba(255,255,255,0.22);
    }
    .pred-coupon-qty input{
      width:52px !important;
      height:28px !important;
      padding:2px 5px !important;
      border-radius:6px !important;
      border:1px solid rgba(255,255,255,0.28) !important;
      background:#ffffff !important;
      color:#0d2f21 !important;
      font-weight:700 !important;
      text-align:center !important;
      font-size:13px !important;
    }
    .pred-coupon-foot{
      padding:10px 14px 12px;
      background:#092419;
      border-top:1px solid rgba(255,255,255,0.12);
      display:flex;
      flex-direction:column;
      gap:8px;
    }
    .pred-coupon-presets{
      display:flex;
      align-items:center;
      gap:5px;
      flex-wrap:wrap;
      font-size:11.5px;
      color:#b9d4c4;
    }
    .pred-coupon-presets button{
      border:1px solid rgba(255,255,255,0.24);
      background:rgba(255,255,255,0.10);
      color:#ffffff;
      border-radius:6px;
      padding:3px 8px;
      font-size:11.5px;
      font-weight:700;
      cursor:pointer;
    }
    .pred-coupon-presets button:hover{
      background:rgba(255,255,255,0.22);
    }
    .pred-line-4{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:6px;
    }
    @media (max-width:1024px){
      .sp-cards-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); }
      .pred-ads-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); }
    }
    @media (max-width:860px){
      .pred-grid{ grid-template-columns:1fr; }
      .pred-ads-grid{ grid-template-columns:1fr; }
      .sp-cards-grid{ grid-template-columns:1fr; }
    }
    @media (max-width:680px){
      .pred-coupon-dock{
        right:8px; left:8px;
        bottom:calc(8px + var(--mob-nav-h, env(safe-area-inset-bottom, 0px)));
        width:auto;
      }
      .pred-coupon-body{ max-height:44dvh; }
      .pred-coupon-qty input{ width:50px !important; height:32px !important; min-height:32px !important; font-size:14px !important; }
      .mgram-task-row{ flex-wrap:wrap; }
      .adcab-subtabs{ flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; }
      .adcab-subtabs::-webkit-scrollbar{ display:none; }
      .adcab-subtabs button{ flex:0 0 auto; white-space:nowrap; }
    }
    @media (max-width:560px){
      .pred-hero{ padding:14px 15px; }
      .pred-hero-title{ font-size:18px; }
      .pred-quick-split{ grid-template-columns:1fr; gap:8px; }
      .pred-es-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); }
      .pred-line-4{ grid-template-columns:repeat(2,minmax(0,1fr)); }
      .pred-search-input{ min-width:0; max-width:100%; width:100%; }
      .pred-comp-pills{ width:100%; flex-wrap:nowrap; overflow-x:auto; -webkit-overflow-scrolling:touch; padding-bottom:2px; scrollbar-width:none; }
      .pred-comp-pills::-webkit-scrollbar{ display:none; }
      .pred-comp-pill{ flex-shrink:0; min-height:38px; }
      .pred-odd-btn{ padding:7px 7px; font-size:12.5px; }
    }
    .rpl-adsgram-task{
      --adsgram-task-font-size:15px;
      --adsgram-task-icon-size:44px;
      --adsgram-task-icon-title-gap:12px;
      --adsgram-task-icon-border-radius:10px;
      --adsgram-task-button-width:96px;
      display:block;
      width:100%;
      box-sizing:border-box;
      background:linear-gradient(155deg,#0d2f21 0%,#144530 100%);
      color:#fff;
      padding:14px 16px;
      border-radius:12px;
      border:1px solid #1e5f43;
      margin:8px 0 12px;
    }
    .rpl-task-reward{
      font-weight:700;
      color:#f0c419;
      margin:0;
    }
    .rpl-task-btn{
      background:#f0c419;
      color:#0b261b;
      padding:8px 14px;
      border-radius:8px;
      text-align:center;
      cursor:pointer;
      font-weight:700;
      font-size:12.5px;
    }
    .rpl-task-btn.claim{
      background:#22c55e;
      color:#fff;
    }
    .rpl-task-btn.done{
      background:#166534;
      color:#bbf7d0;
      cursor:default;
      opacity:.85;
    }
    .adcab-hero{
      background:linear-gradient(135deg,#0b281c 0%,#144530 100%);
      color:#ffffff;
      border-radius:14px;
      padding:18px 20px;
      margin-bottom:14px;
      border:1px solid #1d583e;
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      justify-content:space-between;
      gap:14px;
    }
    .adcab-hero h2{margin:0 0 4px;font:700 20px Unbounded,sans-serif;color:#fff}
    .adcab-hero-sub{font-size:13px;color:#cde2d4;line-height:1.45;max-width:680px}
    .adcab-kpis{
      display:grid;
      grid-template-columns:repeat(6,minmax(0,1fr));
      gap:10px;
      margin-bottom:14px;
    }
    .adcab-kpi{
      background:#ffffff;
      border:1px solid var(--line);
      border-radius:12px;
      padding:12px 13px;
      display:flex;
      flex-direction:column;
      gap:4px;
      font-variant-numeric:tabular-nums;
    }
    .adcab-kpi-lbl{font-size:11.5px;color:var(--muted);font-weight:600}
    .adcab-kpi-val{font:700 19px Unbounded,sans-serif;color:#0d2f21;line-height:1.15}
    .adcab-kpi-sub{font-size:11.5px;color:#4b6456}
    .adcab-fmt-grid{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:12px;
      margin-bottom:14px;
    }
    .adcab-subtabs{
      display:flex;
      gap:6px;
      flex-wrap:wrap;
      margin-bottom:14px;
      padding-bottom:8px;
      border-bottom:2px solid var(--line);
    }
    .adcab-subtabs button{
      background:#f4f8f5;
      border:1px solid #d4e0d8;
      padding:7px 13px;
      border-radius:8px;
      cursor:pointer;
      font-weight:600;
      font-size:13px;
      color:#3d5347;
      transition:all .12s;
    }
    .adcab-subtabs button:hover{border-color:#15803d;color:#0d2f21}
    .adcab-subtabs button.on{background:#0d2f21;border-color:#0d2f21;color:#fff}
    .adcab-badge{
      display:inline-flex;
      align-items:center;
      gap:4px;
      padding:2px 8px;
      border-radius:6px;
      font-size:11.5px;
      font-weight:700;
      white-space:nowrap;
    }
    .adcab-badge.ok{background:#dcfce7;color:#166534;border:1px solid #86efac}
    .adcab-badge.warn{background:#fef3c7;color:#92400e;border:1px solid #fde68a}
    .adcab-badge.err{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5}
    .adcab-badge.info{background:#e0f2fe;color:#075985;border:1px solid #bae6fd}
    .adcab-badge.muted{background:#f1f5f9;color:#475569;border:1px solid #cbd5e1}
    @media (max-width:1100px){
      .adcab-kpis{grid-template-columns:repeat(3,minmax(0,1fr))}
    }
    @media (max-width:760px){
      .adcab-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
      .adcab-fmt-grid{grid-template-columns:1fr}
    }
    .aderr-hero{
      background:linear-gradient(135deg,#3b0d14 0%,#681421 100%);
      color:#ffffff;
      border-radius:14px;
      padding:18px 20px;
      margin-bottom:14px;
      border:1px solid #881d2e;
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      justify-content:space-between;
      gap:14px;
    }
    .aderr-hero h2{margin:0 0 4px;font:700 20px Unbounded,sans-serif;color:#fff}
    .aderr-hero-sub{font-size:13px;color:#fecdd3;line-height:1.45;max-width:700px}
    .aderr-topgrid{
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));
      gap:10px;
      margin-bottom:14px;
    }
    .aderr-topcard{
      background:#fff;
      border:1px solid #fecaca;
      border-left:4px solid #dc2626;
      border-radius:10px;
      padding:10px 12px;
      cursor:pointer;
      transition:border-color .12s,box-shadow .12s;
    }
    .aderr-topcard:hover{border-color:#b91c1c;box-shadow:0 2px 8px rgba(185,28,28,.12)}
    .aderr-mistake{
      font-weight:700;
      color:#7f1d1d;
      line-height:1.4;
      margin-top:4px;
    }
    .aderr-fix{
      font-size:12px;
      color:#166534;
      background:#f0fdf4;
      border:1px solid #bbf7d0;
      border-radius:6px;
      padding:4px 8px;
      margin-top:5px;
      line-height:1.4;
    }
    .aderr-tech{
      font-size:11.5px;
      color:#64748b;
      margin-top:4px;
      line-height:1.35;
      word-break:break-word;
    }
    .coin-offer-btn.linkni-card{
      background:linear-gradient(155deg,#172554 0%,#1e3a8a 100%);
      border-color:#2563eb;
      color:#ffffff;
    }
    .coin-offer-btn.linkni-card::after{
      border-color:rgba(147,197,253,0.18);
    }
    .coin-offer-btn.linkni-card:hover:not(:disabled){
      border-color:#60a5fa;
      background:linear-gradient(155deg,#1e3a8a 0%,#1d4ed8 100%);
      box-shadow:0 8px 18px rgba(30,58,138,0.22);
    }
    .coin-offer-btn.linkni-card .coin-offer-ico{
      background:rgba(255,255,255,0.12);
      border-color:rgba(191,219,254,0.3);
      color:#bfdbfe;
    }
    .coin-offer-btn.linkni-card .coin-offer-name{color:#ffffff}
    .coin-offer-btn.linkni-card .coin-offer-meta{color:#bfdbfe}
    .coin-offer-btn.linkni-card .coin-offer-track{background:rgba(255,255,255,0.18)}
    .coin-offer-btn.linkni-card .coin-offer-fill{background:#60a5fa}
    .coin-offer-btn.linkni-card .coin-offer-count{color:#dbeafe}
    .coin-offer-btn.mgram-card{
      background:linear-gradient(155deg,#3b0764 0%,#5b21b6 100%);
      border-color:#7c3aed;
      color:#ffffff;
    }
    .coin-offer-btn.mgram-card::after{
      border-color:rgba(221,214,254,0.2);
    }
    .coin-offer-btn.mgram-card:hover:not(:disabled){
      border-color:#a78bfa;
      background:linear-gradient(155deg,#4c1d95 0%,#6d28d9 100%);
      box-shadow:0 8px 18px rgba(91,33,182,0.28);
    }
    .coin-offer-btn.mgram-card .coin-offer-ico{
      background:rgba(255,255,255,0.14);
      border-color:rgba(221,214,254,0.35);
      color:#ede9fe;
    }
    .coin-offer-btn.mgram-card .coin-offer-name{color:#ffffff}
    .coin-offer-btn.mgram-card .coin-offer-meta{color:#ddd6fe}
    .coin-offer-btn.mgram-card .coin-offer-reward{background:#ede9fe;color:#4c1d95;border-color:#c4b5fd}
    .coin-offer-btn.mgram-card .coin-offer-track{background:rgba(255,255,255,0.2)}
    .coin-offer-btn.mgram-card .coin-offer-fill{background:linear-gradient(90deg,#c4b5fd 0%,#f5f3ff 100%)}
    .coin-offer-btn.mgram-card .coin-offer-count{color:#ede9fe}
    .mgram-btn{
      background:linear-gradient(135deg,#4f46e5 0%,#6d28d9 100%) !important;
      border:1px solid #4338ca !important;
      color:#ffffff !important;
      font-weight:700;
    }
    .mgram-btn:hover:not(:disabled){
      background:linear-gradient(135deg,#4338ca 0%,#5b21b6 100%) !important;
      box-shadow:0 4px 12px rgba(79,70,229,0.28);
    }
    .mgram-btn:disabled{
      opacity:0.6;
      cursor:not-allowed;
    }
    .mgram-task-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 12px;
      border:1px solid #ddd6fe;
      border-radius:10px;
      background:#f5f3ff;
    }
    .flyero-gate-backdrop{
      position:fixed;
      inset:0;
      z-index:99999;
      background:rgba(7,24,17,0.88);
      backdrop-filter:blur(6px);
      display:flex;
      align-items:center;
      justify-content:center;
      padding:16px;
      overflow-y:auto;
    }
    .flyero-gate-card{
      width:100%;
      max-width:480px;
      background:#ffffff;
      border-radius:16px;
      border:1px solid #c3d8cb;
      box-shadow:0 24px 60px rgba(0,0,0,0.45);
      overflow:hidden;
    }
    .flyero-gate-head{
      background:linear-gradient(135deg,#0b281c 0%,#144530 100%);
      color:#ffffff;
      padding:18px 20px;
      border-bottom:1px solid #1d583e;
    }
    .flyero-gate-head h3{
      margin:0 0 4px;
      font:700 18px Unbounded,sans-serif;
      color:#ffffff;
    }
    .flyero-gate-body{
      padding:16px 20px 20px;
      display:flex;
      flex-direction:column;
      gap:12px;
    }
    .flyero-task-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:11px 12px;
      border:1px solid var(--line);
      border-radius:11px;
      background:#f8fbf9;
    }
    .flyero-task-info{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:0;
      flex:1;
    }
    .flyero-task-ava{
      width:36px;
      height:36px;
      border-radius:10px;
      object-fit:cover;
      flex-shrink:0;
      border:1px solid var(--line);
    }
  `;
}

ensureExtStyles();

function getClientUid(): string {
  try {
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (tgUser?.id) {
      const id = `tg_${tgUser.id}`;
      localStorage.setItem('rpl_client_uid', id);
      return id;
    }
    if (window.__TG_USER__?.tgId) {
      const id = `tg_${window.__TG_USER__.tgId}`;
      localStorage.setItem('rpl_client_uid', id);
      return id;
    }
    let uid = localStorage.getItem('rpl_client_uid') || '';
    if (!uid) {
      uid = 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem('rpl_client_uid', uid);
    }
    return uid;
  } catch {
    return 'u_browser';
  }
}

function getTgUserMeta(): { id: string; name: string; username: string; photo: string } {
  try {
    const u = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (u?.id) {
      const name = [u.first_name, u.last_name].filter(Boolean).join(' ').trim() || (u.username ? `@${u.username}` : '');
      const photo = typeof u.photo_url === 'string' ? u.photo_url : '';
      return {
        id: String(u.id),
        name,
        username: String(u.username || ''),
        photo,
      };
    }
    const cached = window.__TG_USER__;
    if (cached?.tgId) {
      return {
        id: String(cached.tgId),
        name: String(cached.displayName || ''),
        username: String(cached.username || ''),
        photo: String(cached.photoUrl || ''),
      };
    }
    return { id: '', name: '', username: '', photo: '' };
  } catch {
    return { id: '', name: '', username: '', photo: '' };
  }
}

export function getClientHeaders(): Record<string, string> {
  const meta = getTgUserMeta();
  const h: Record<string, string> = { 'X-Client-Id': getClientUid() };
  if (meta.id) h['X-Tg-Id'] = meta.id;
  if (meta.name) h['X-Tg-Name'] = encodeURIComponent(meta.name);
  if (meta.username) h['X-Tg-Username'] = encodeURIComponent(meta.username);
  if (meta.photo) h['X-Tg-Photo'] = meta.photo;
  return h;
}

export async function syncTelegramAuth(): Promise<any | null> {
  try {
    const wa = window.Telegram?.WebApp;
    const initData = typeof wa?.initData === 'string' ? wa.initData : '';
    const user = wa?.initDataUnsafe?.user || null;
    if (!initData && !user?.id) return null;
    if (user?.id) {
      try {
        localStorage.setItem('rpl_client_uid', `tg_${user.id}`);
      } catch {}
    }
    const res = await B().api('/auth/telegram', { initData, user });
    if (res?.telegramUser) {
      window.__TG_USER__ = {
        ...res.telegramUser,
        linkedTeamId: res.linkedTeamId || null,
      };
    }
    return res;
  } catch {
    return null;
  }
}

function B(): AppBridge {
  return window.__RPL_APP__!;
}

function fmtEuro(n: number): string {
  const v = Math.round(Number(n) || 0);
  return v < 0 ? '-€' + Math.abs(v).toLocaleString('ru-RU') : '€' + v.toLocaleString('ru-RU');
}

function fmtCountdown(ms: number): string {
  if (ms <= 0) return '00:00:00';
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h, m, s].map((x) => String(x).padStart(2, '0')).join(':');
}

function fmtShortCooldown(ms: number): string {
  if (ms <= 0) return '00:00';
  const totalSec = Math.ceil(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function isRealConfiguredSdkBlockId(blockId: string): boolean {
  const v = String(blockId || '').trim();
  return /^\d+$/.test(v) || /^task-\d+$/i.test(v) || /^int-\d+$/i.test(v);
}

function isAdsgramReady(requireTaskElement = false): boolean {
  const hasInit = typeof window !== 'undefined' && typeof window.Adsgram?.init === 'function';
  if (!requireTaskElement) return hasInit;
  const hasTask = typeof customElements !== 'undefined' && Boolean(customElements.get('adsgram-task'));
  return hasTask;
}

function loadScriptOnce(src: string, timeoutMs: number): Promise<{ ok: boolean; reason: string }> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve({ ok: false, reason: 'no_document' });
      return;
    }
    let settled = false;
    const finish = (ok: boolean, reason: string) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ ok, reason });
    };
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => finish(true, 'loaded');
    script.onerror = () => finish(false, 'network_or_blocked');
    const timer = setTimeout(() => finish(false, 'timeout'), timeoutMs);
    (document.head || document.documentElement).appendChild(script);
  });
}

const ADSGRAM_PROXY_HOST_RE = /^https:\/\/(?:api|images|image)\.adsgram\.ai(?:\/|$)/i;
let adsgramDirectApiBlockedUntil = 0;

function extractHeadersRecord(rawHeaders: any): Record<string, string> {
  const out: Record<string, string> = {};
  if (!rawHeaders) return out;
  try {
    if (typeof Headers !== 'undefined' && rawHeaders instanceof Headers) {
      rawHeaders.forEach((v, k) => {
        out[k] = v;
      });
    } else if (Array.isArray(rawHeaders)) {
      for (const pair of rawHeaders) {
        if (Array.isArray(pair) && pair.length >= 2) {
          out[String(pair[0])] = String(pair[1]);
        }
      }
    } else if (typeof rawHeaders === 'object') {
      for (const [k, v] of Object.entries(rawHeaders)) {
        if (v != null) out[k] = String(v);
      }
    }
  } catch {}
  return out;
}

function installAdsgramFetchProxy() {
  if (typeof window === 'undefined' || typeof window.fetch !== 'function') return;
  const w = window as any;
  if (w.__ADSGRAM_FETCH_PROXY_INSTALLED__) return;
  w.__ADSGRAM_FETCH_PROXY_INSTALLED__ = true;
  const origFetch = window.fetch.bind(window);

  const fetchViaProxy = async (urlStr: string, method: string, headersObj: Record<string, string>, userSignal?: AbortSignal | null) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7500);
    const onUserAbort = () => ctrl.abort();
    if (userSignal) {
      if (userSignal.aborted) ctrl.abort();
      else userSignal.addEventListener('abort', onUserAbort, { once: true });
    }
    try {
      return await origFetch('/api/ads/api-proxy', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store',
        signal: ctrl.signal,
        body: JSON.stringify({ url: urlStr, method, headers: headersObj }),
      });
    } finally {
      clearTimeout(timer);
      if (userSignal) userSignal.removeEventListener('abort', onUserAbort);
    }
  };

  const proxiedFetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const urlStr =
      typeof input === 'string'
        ? input
        : typeof URL !== 'undefined' && input instanceof URL
          ? input.toString()
          : typeof Request !== 'undefined' && input instanceof Request
            ? input.url
            : String(input || '');

    if (!ADSGRAM_PROXY_HOST_RE.test(urlStr)) {
      return origFetch(input as any, init);
    }

    const method = String(
      init?.method || (typeof Request !== 'undefined' && input instanceof Request ? input.method : 'GET')
    ).toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      return origFetch(input as any, init);
    }

    const headersObj = {
      ...(typeof Request !== 'undefined' && input instanceof Request ? extractHeadersRecord(input.headers) : {}),
      ...extractHeadersRecord(init?.headers),
    };
    const userSignal = init?.signal || (typeof Request !== 'undefined' && input instanceof Request ? input.signal : undefined);

    if (Date.now() < adsgramDirectApiBlockedUntil) {
      return fetchViaProxy(urlStr, method, headersObj, userSignal);
    }

    const directTimeoutMs = urlStr.includes('/adv?') ? 3800 : 3500;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), directTimeoutMs);
    const onUserAbort = () => ctrl.abort();
    if (userSignal) {
      if (userSignal.aborted) ctrl.abort();
      else userSignal.addEventListener('abort', onUserAbort, { once: true });
    }

    try {
      const resp = await origFetch(input as any, { ...(init || {}), signal: ctrl.signal });
      return resp;
    } catch (err) {
      if (userSignal?.aborted) throw err;
      adsgramDirectApiBlockedUntil = Date.now() + 5 * 60 * 1000;
      return fetchViaProxy(urlStr, method, headersObj, userSignal);
    } finally {
      clearTimeout(timer);
      if (userSignal) userSignal.removeEventListener('abort', onUserAbort);
    }
  };

  try {
    const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (!desc || desc.configurable) {
      Object.defineProperty(window, 'fetch', {
        value: proxiedFetch,
        writable: true,
        configurable: true,
      });
    } else if (desc.writable) {
      window.fetch = proxiedFetch;
    }
  } catch {
    try {
      window.fetch = proxiedFetch;
    } catch {
      w.__ADSGRAM_FETCH_PROXY_INSTALLED__ = false;
    }
  }
}

if (typeof window !== 'undefined') {
  try {
    installAdsgramFetchProxy();
  } catch {}
}

let adsgramLoadInFlight: Promise<{ ok: boolean; reason: string; source: string }> | null = null;

async function ensureAdsgramSdkLoaded(
  requireTaskElement = false
): Promise<{ ok: boolean; reason: string; source: string }> {
  if (isAdsgramReady(requireTaskElement)) {
    return { ok: true, reason: 'ready', source: window.__ADSGRAM_SDK_SRC__ || 'head' };
  }

  if (adsgramLoadInFlight) {
    const res = await adsgramLoadInFlight;
    if (isAdsgramReady(requireTaskElement)) return res;
  }

  adsgramLoadInFlight = (async () => {
    // 1. Wait briefly if initial <head> script or its fallback is still downloading
    if (window.__ADSGRAM_SDK_STATE__ === 'loading' || (window.__ADSGRAM_FALLBACK_STARTED__ && window.__ADSGRAM_SDK_STATE__ === 'error')) {
      const waitStart = Date.now();
      while (Date.now() - waitStart < 1200) {
        if (isAdsgramReady(requireTaskElement)) {
          return { ok: true, reason: 'head_loaded', source: window.__ADSGRAM_SDK_SRC__ || 'head' };
        }
        if (Date.now() - waitStart > 400 && !window.__ADSGRAM_FALLBACK_STARTED__ && typeof window.__loadAdsgramFallback === 'function') {
          window.__loadAdsgramFallback();
        }
        const st = String(window.__ADSGRAM_SDK_STATE__ || '');
        const fbStarted = Boolean(window.__ADSGRAM_FALLBACK_STARTED__);
        if (st === 'error_all' || st === 'loaded' || (st === 'error' && !fbStarted)) {
          break;
        }
        await new Promise((r) => setTimeout(r, 75));
      }
      if (isAdsgramReady(requireTaskElement)) {
        return { ok: true, reason: 'head_loaded', source: window.__ADSGRAM_SDK_SRC__ || 'head' };
      }
    }

    const cdnReason = window.__ADSGRAM_SDK_STATE__ === 'error' || window.__ADSGRAM_SDK_STATE__ === 'error_all' ? 'head_onerror' : 'head_timeout';

    // 2. Fallback immediately to same-origin pre-warmed SDK proxy (/api/ads/sdk.js)
    const proxyRes = await loadScriptOnce('/api/ads/sdk.js', 4500);
    if (proxyRes.ok) {
      if (!isAdsgramReady(requireTaskElement)) {
        await new Promise((r) => setTimeout(r, 80));
      }
      if (isAdsgramReady(requireTaskElement)) {
        window.__ADSGRAM_SDK_STATE__ = 'loaded';
        window.__ADSGRAM_SDK_SRC__ = 'proxy';
        return { ok: true, reason: `proxy_after_${cdnReason}`, source: 'proxy' };
      }
      return { ok: false, reason: `proxy_executed_no_export (${cdnReason})`, source: 'none' };
    }

    return { ok: false, reason: `${cdnReason}, proxy_${proxyRes.reason}`, source: 'none' };
  })();

  try {
    return await adsgramLoadInFlight;
  } finally {
    adsgramLoadInFlight = null;
  }
}

if (typeof window !== 'undefined') {
  const scheduleWarm = () => {
    setTimeout(() => {
      if (!isAdsgramReady(true)) {
        void ensureAdsgramSdkLoaded(false);
      }
    }, 200);
  };
  if (document.readyState !== 'loading') scheduleWarm();
  else window.addEventListener('DOMContentLoaded', scheduleWarm, { once: true });
}

function formatAdsgramErrMsg(raw: any, fallback: string): string {
  const s = String(raw || '').trim();
  if (!s) return fallback;
  if (/There are currently no ads to display/i.test(s)) {
    return 'Adsgram: сейчас нет доступных рекламных объявлений для показа. Попробуйте чуть позже.';
  }
  if (/Unable to retrieve launch parameters|open your app in Telegram/i.test(s)) {
    return 'Adsgram: реклама работает только при запуске игры внутри Telegram Mini App.';
  }
  if (/Platform App url.*not equal/i.test(s)) {
    return `Adsgram: URL мини-приложения не совпадает с настройками платформы (${s}).`;
  }
  if (/is not active/i.test(s)) {
    return `Adsgram: рекламный блок не активен или проходит модерацию (${s}).`;
  }
  if (/is not found/i.test(s)) {
    return `Adsgram: рекламный блок не найден (${s}). Проверьте Block ID в Админке.`;
  }
  if (/wrong prefix|should starts with/i.test(s)) {
    return `Adsgram: неверный тип/префикс Block ID (${s}). Проверьте формат ID (число / int-... / task-...).`;
  }
  if (/Session.*too old|restart the app|Сессия слишком долгая|сессия устарела|перезапустите приложение|too_long_session/i.test(s)) {
    return 'Сессия Telegram для Adsgram устарела — закройте и заново откройте Mini App в Telegram, затем повторите показ.';
  }
  if (/several ads in a row/i.test(s)) {
    return 'Adsgram: подождите пару секунд перед следующим показом.';
  }
  if (/Failed to fetch|NetworkError|Load failed|AbortError|aborted|timeout|upstream unreachable/i.test(s)) {
    return 'Adsgram: сбой сети при загрузке рекламы. Попробуйте ещё раз или проверьте AdGuard / VPN.';
  }
  if (/Error during playing ad|VideoLoadTimeout|VideoPlaybackError/i.test(s)) {
    return 'Adsgram: не удалось загрузить видеоролик (медленная сеть). Попробуйте нажать ещё раз.';
  }
  if (/Error during render ad/i.test(s)) {
    return 'Adsgram: ошибка отображения рекламного объявления. Попробуйте ещё раз.';
  }
  if (/skipped/i.test(s)) {
    return 'Реклама пропущена — просмотр не засчитан.';
  }
  return s;
}

function isTooLongSessionErrorMsg(raw: any): boolean {
  const s = String(raw || '').trim();
  if (!s) return false;
  return /Session.*too old|restart the app|Сессия слишком долгая|сессия устарела|перезапустите приложение|too_long_session|onTooLongSession/i.test(s);
}

function parseTgAuthDateFromInitData(raw: string): number {
  if (!raw) return 0;
  try {
    const p = new URLSearchParams(raw);
    const n = Number(p.get('auth_date') || 0);
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

function extractTgWebAppDataFromUrl(rawUrl: string): { tgWebAppData: string; tgWebAppPlatform: string; tgWebAppVersion: string } | null {
  if (!rawUrl) return null;
  try {
    const cleaned = rawUrl.replace(/^[^#?]*[#?]/, '').replace(/[#?]/g, '&');
    const p = new URLSearchParams(cleaned);
    const tgWebAppData = p.get('tgWebAppData') || '';
    if (!tgWebAppData || !tgWebAppData.includes('user=')) return null;
    return {
      tgWebAppData,
      tgWebAppPlatform: p.get('tgWebAppPlatform') || '',
      tgWebAppVersion: p.get('tgWebAppVersion') || '',
    };
  } catch {
    return null;
  }
}

function syncFreshTelegramLaunchParamsToStorage(clearStaleAuxKeys = false) {
  if (typeof window === 'undefined') return;
  try {
    const wa: any = window.Telegram?.WebApp;
    const waData = typeof wa?.initData === 'string' ? wa.initData.trim() : '';
    const waAuth = parseTgAuthDateFromInitData(waData);
    const hrefParsed = extractTgWebAppDataFromUrl(window.location.href);
    const hrefAuth = parseTgAuthDateFromInitData(hrefParsed?.tgWebAppData || '');

    let storedObj: any = null;
    try {
      const raw = sessionStorage.getItem('__telegram__initParams');
      if (raw) storedObj = JSON.parse(raw);
    } catch {}
    const storedData = typeof storedObj?.tgWebAppData === 'string' ? storedObj.tgWebAppData : '';
    const storedAuth = parseTgAuthDateFromInitData(storedData);

    let bestData = storedData;
    let bestAuth = storedAuth;
    let bestPlatform = storedObj?.tgWebAppPlatform || wa?.platform || '';
    let bestVersion = storedObj?.tgWebAppVersion || wa?.version || '';

    if (waData && waData.includes('user=') && waAuth >= bestAuth) {
      bestData = waData;
      bestAuth = waAuth;
      if (wa?.platform && wa.platform !== 'unknown') bestPlatform = wa.platform;
      if (wa?.version) bestVersion = wa.version;
    }
    if (hrefParsed?.tgWebAppData && hrefAuth > bestAuth) {
      bestData = hrefParsed.tgWebAppData;
      bestAuth = hrefAuth;
      if (hrefParsed.tgWebAppPlatform) bestPlatform = hrefParsed.tgWebAppPlatform;
      if (hrefParsed.tgWebAppVersion) bestVersion = hrefParsed.tgWebAppVersion;
    }

    if (bestData && bestData.includes('user=')) {
      const nextObj = {
        ...(storedObj && typeof storedObj === 'object' ? storedObj : {}),
        tgWebAppData: bestData,
        ...(bestPlatform ? { tgWebAppPlatform: bestPlatform } : {}),
        ...(bestVersion ? { tgWebAppVersion: bestVersion } : {}),
      };
      sessionStorage.setItem('__telegram__initParams', JSON.stringify(nextObj));
    }

    for (const k of ['tma.js/launch-params', 'tapps/launchParams', 'telegram-apps/launch-params', 'adsgram/launch-params']) {
      const val = sessionStorage.getItem(k);
      if (!val) continue;
      if (clearStaleAuxKeys) {
        sessionStorage.removeItem(k);
        continue;
      }
      try {
        let auxData = '';
        if (val.startsWith('{')) {
          auxData = JSON.parse(val)?.tgWebAppData || '';
        } else {
          auxData = extractTgWebAppDataFromUrl(val)?.tgWebAppData || '';
        }
        const auxAuth = parseTgAuthDateFromInitData(auxData);
        if (bestAuth > 0 && auxAuth > 0 && auxAuth < bestAuth) {
          sessionStorage.removeItem(k);
        }
      } catch {
        sessionStorage.removeItem(k);
      }
    }
  } catch {}
}

function showAdLoadingBanner(label: string, onCancel: () => void): () => void {
  if (typeof document === 'undefined') return () => {};
  const existing = document.getElementById('rpl_ad_loading_bar');
  if (existing) existing.remove();
  const box = document.createElement('div');
  box.id = 'rpl_ad_loading_bar';
  box.style.cssText =
    'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:#0d2f21;color:#fff;border:1px solid #2b7a53;box-shadow:0 10px 28px rgba(0,0,0,0.28);font:600 13px/1.3 Onest,system-ui,sans-serif;max-width:calc(100vw - 24px)';
  const spin = document.createElement('span');
  spin.style.cssText =
    'width:16px;height:16px;border-radius:50%;border:2.5px solid rgba(255,255,255,0.28);border-top-color:#f0c419;flex-shrink:0;display:inline-block';
  try {
    spin.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 750, iterations: Infinity });
  } catch {}
  const txt = document.createElement('span');
  txt.textContent = label || 'Загрузка рекламы…';
  txt.style.cssText = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Отмена';
  btn.style.cssText =
    'margin-left:4px;padding:4px 9px;border-radius:7px;border:1px solid rgba(255,255,255,0.26);background:rgba(255,255,255,0.1);color:#fff;font:600 12px Onest,system-ui,sans-serif;cursor:pointer;flex-shrink:0';
  btn.onclick = () => onCancel();
  box.append(spin, txt, btn);
  document.body.appendChild(box);
  return () => {
    try { box.remove(); } catch {}
  };
}

function parseTgLaunchParamsFromRaw(raw: string): boolean {
  if (!raw) return false;
  try {
    const cleaned = raw.replace(/^[^#?]*[#?]/, '').replace(/[#?]/g, '&');
    const p = new URLSearchParams(cleaned);
    const data = p.get('tgWebAppData') || '';
    const platform = p.get('tgWebAppPlatform') || '';
    return Boolean(platform && data && data.includes('user='));
  } catch {
    return false;
  }
}

function hasAdsgramTelegramLaunchParams(): boolean {
  if (typeof window === 'undefined') return false;
  const wa: any = window.Telegram?.WebApp;
  const waInitData = typeof wa?.initData === 'string' ? wa.initData.trim() : '';
  const waPlatform = typeof wa?.platform === 'string' ? wa.platform.trim() : '';
  const waVersion = typeof wa?.version === 'string' ? wa.version.trim() : '';
  const waUserId = wa?.initDataUnsafe?.user?.id;
  if (waInitData && waInitData.includes('user=') && waUserId && waPlatform && waPlatform !== 'unknown' && waVersion) {
    return true;
  }
  try {
    if (parseTgLaunchParamsFromRaw(window.location.href)) return true;
    const nav = performance?.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming | undefined;
    if (nav?.name && parseTgLaunchParamsFromRaw(nav.name)) return true;
  } catch {}
  try {
    const initParamsRaw = sessionStorage.getItem('__telegram__initParams');
    if (initParamsRaw) {
      const obj = JSON.parse(initParamsRaw);
      if (obj?.tgWebAppPlatform && typeof obj?.tgWebAppData === 'string' && obj.tgWebAppData.includes('user=')) {
        return true;
      }
    }
    for (const k of ['tma.js/launch-params', 'tapps/launchParams', 'telegram-apps/launch-params', 'adsgram/launch-params']) {
      const val = sessionStorage.getItem(k);
      if (!val) continue;
      if (val.startsWith('{')) {
        const obj = JSON.parse(val);
        if (obj?.tgWebAppPlatform && typeof obj?.tgWebAppData === 'string' && obj.tgWebAppData.includes('user=')) {
          return true;
        }
      } else if (parseTgLaunchParamsFromRaw(val)) {
        return true;
      }
    }
  } catch {}
  return false;
}

/**
 * Executes an Adsgram ad block (Rewarded, Interstitial int-*, or Task task-*)
 * strictly matching the official Adsgram SDK docs.
 */
export async function runAdsgramBlock(
  blockKey: string,
  title: string,
  subtitle?: string,
  opts?: { teamId?: string; isAdminTest?: boolean; extraStartParams?: Record<string, any> }
): Promise<{ adProof: string; blockKey: string; blockId?: string; clicked: boolean; cooldown?: any } | null> {
  syncFreshTelegramLaunchParamsToStorage(false);
  const { api, e, toast, modal } = B();
  const startupCtx = readTelegramStartupContext();
  const tgInitData = startupCtx.tgInitData || '';
  const tgUser = startupCtx.tgUser || null;
  const teamIdParam = opts?.teamId ? { teamId: opts.teamId } : {};
  const adminTestParam = opts?.isAdminTest ? { isAdminTest: true } : {};
  const extraParams = opts?.extraStartParams && typeof opts.extraStartParams === 'object' ? opts.extraStartParams : {};

  // Adsgram SDK throws a noisy alert/console error (AdsgramError: Unable to retrieve launch parameters...)
  // whenever invoked outside Telegram Mini App without valid launch parameters.
  if (!hasAdsgramTelegramLaunchParams()) {
    api('/ads/client-event', {
      blockKey,
      blockId: '',
      kind: 'cancel',
      reasonCode: 'outside_telegram',
      detail: 'Открытие рекламы Adsgram вне Telegram Mini App (отсутствуют параметры запуска Telegram).',
      tgInitData,
      tgUser,
      ...teamIdParam,
    }).catch(() => {});
    toast('Adsgram: реклама работает только при запуске игры внутри Telegram Mini App.', true);
    return null;
  }

  let userCancelledLoad = false;
  let activeController: any = null;
  let hideLoadingBanner = showAdLoadingBanner('Загрузка рекламы…', () => {
    userCancelledLoad = true;
    hideLoadingBanner();
    try { activeController?.destroy?.(); } catch {}
  });

  // Start SDK load and server session creation in parallel to save round-trip time
  const sdkPreloadPromise = ensureAdsgramSdkLoaded(false);
  let session: any;
  try {
    session = await api('/ads/start', { blockKey, ...teamIdParam, ...adminTestParam, ...extraParams, tgInitData, tgUser });
  } catch (err: any) {
    hideLoadingBanner();
    if (!userCancelledLoad) {
      toast(err?.message || 'Не удалось запустить рекламный блок Adsgram', true);
    }
    return null;
  }

  const blockId = String(session?.blockId || '').trim();
  const sessionToken = String(session?.sessionToken || '').trim();
  const requiresClick = Boolean(session?.requiresClick || blockKey === 'player_talk');
  const cancelSession = (reason = 'cancel', detail = '', afterError = false) => {
    if (sessionToken) {
      api('/ads/cancel', { sessionToken, ...teamIdParam, reason, detail, afterError }).catch(() => {});
    }
  };
  const reportClientEvent = (kind: 'error' | 'cancel' | 'skip', detail: string, reasonCode?: string) => {
    api('/ads/client-event', {
      blockKey,
      blockId,
      kind,
      reasonCode: reasonCode || kind,
      detail,
      sessionToken,
      tgInitData,
      tgUser,
      ...teamIdParam,
    }).catch(() => {});
  };

  if (userCancelledLoad) {
    hideLoadingBanner();
    cancelSession('cancel', 'Отменено пользователем во время подготовки');
    return null;
  }

  if (blockKey === 'player_talk' && blockId !== '62767') {
    hideLoadingBanner();
    cancelSession('error', `Неверный Block ID: ${blockId || blockKey} (требуется 62767)`);
    toast(`Для разговора с игроком требуется рекламный блок Adsgram #62767 (получен ${blockId || '—'}).`, true);
    return null;
  }
  if (blockKey === 'fan_awards_vote' && blockId !== 'int-65712') {
    hideLoadingBanner();
    cancelSession('error', `Неверный Block ID: ${blockId || blockKey} (требуется int-65712)`);
    toast(`Для голосования в «Зрительских симпатиях» требуется блок Adsgram int-65712 (получен ${blockId || '—'}).`, true);
    return null;
  }

  if (!isRealConfiguredSdkBlockId(blockId)) {
    hideLoadingBanner();
    cancelSession('error', `Некорректный Block ID: ${blockId || blockKey}`);
    toast(`Рекламный блок «${blockId || blockKey}» ещё не настроен. Укажите реальный Block ID в Админке.`, true);
    return null;
  }

  const isTaskBlock = /^task-\d+$/i.test(blockId);
  const isInterstitialBlock = /^int-\d+$/i.test(blockId);
  const hasTgContext = Boolean(tgInitData || tgUser?.id || window.__TG_USER__?.tgId);
  let sdkDiag = await sdkPreloadPromise;
  if (isTaskBlock && !isAdsgramReady(true)) {
    sdkDiag = await ensureAdsgramSdkLoaded(true);
  }

  if (userCancelledLoad) {
    hideLoadingBanner();
    cancelSession('cancel', 'Отменено пользователем во время загрузки SDK');
    return null;
  }

  if (isTaskBlock) {
    hideLoadingBanner();
    if (!customElements?.get('adsgram-task')) {
      cancelSession('sdk_error', `SDK <adsgram-task> не загружен (${sdkDiag.reason})`);
      toast(
        hasTgContext
          ? 'Не удалось загрузить скрипт Adsgram (проверьте AdGuard/Private DNS/VPN или интернет-соединение).'
          : 'Рекламный SDK Adsgram не загружен. Отключите блокировщик рекламы или откройте игру в Telegram Mini App.',
        true
      );
      return null;
    }

    return new Promise((resolve) => {
      let resolved = false;
      let taskErrorOccurred = false;
      let observer: MutationObserver | null = null;
      let watchdogTimer: any = null;
      let countdownTimer: any = null;

      const finish = (val: any) => {
        if (resolved) return;
        resolved = true;
        if (observer) observer.disconnect();
        if (watchdogTimer) clearTimeout(watchdogTimer);
        if (countdownTimer) clearInterval(countdownTimer);
        resolve(val);
      };

      const html = `
        <div style="max-width:460px;margin:0 auto">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px">
            <span style="font-size:12px;font-weight:700;color:#0d2f21">Adsgram Task · <code>${e(blockId)}</code></span>
          </div>
          <h3 style="margin:0 0 4px;font-size:17px">${e(title)}</h3>
          ${subtitle ? `<div class="small muted" style="margin-bottom:8px">${e(subtitle)}</div>` : ''}
          <div id="rpl_task_loading" class="small muted" style="padding:10px 12px;background:#f3f9f5;border:1px solid #d1e3d8;border-radius:8px;margin-bottom:8px">⏳ Загружаем задание Adsgram…</div>
          <div id="rpl_task_mount"></div>
          <div id="rpl_task_err" class="small" style="display:none;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;padding:9px 11px;border-radius:8px;margin-bottom:10px;line-height:1.45"></div>
          <div class="row" style="justify-content:flex-end;gap:8px;margin-top:6px">
            <button type="button" id="rpl_task_retry" class="btn alt sm" style="display:none">Повторить</button>
            <button type="button" id="rpl_task_cancel" class="btn alt sm">Закрыть</button>
          </div>
        </div>
      `;

      modal(html, (el, close) => {
        const closeModal = typeof close === 'function' ? close : () => el.remove();
        const loadingBox = el.querySelector('#rpl_task_loading') as HTMLElement | null;
        const mountBox = el.querySelector('#rpl_task_mount') as HTMLElement | null;
        const errBox = el.querySelector('#rpl_task_err') as HTMLElement | null;
        const retryBtn = el.querySelector('#rpl_task_retry') as HTMLButtonElement | null;
        const cancelBtn = el.querySelector('#rpl_task_cancel') as HTMLButtonElement | null;

        const hideTaskLoading = () => {
          if (loadingBox) loadingBox.style.display = 'none';
        };

        const showTaskStatus = (msg: string, showRetry = true) => {
          hideTaskLoading();
          if (errBox) {
            errBox.textContent = msg;
            errBox.style.display = 'block';
          }
          if (retryBtn) {
            retryBtn.style.display = showRetry ? 'inline-flex' : 'none';
          }
        };

        const clearTaskStatus = () => {
          if (loadingBox) loadingBox.style.display = 'block';
          if (errBox) {
            errBox.textContent = '';
            errBox.style.display = 'none';
          }
          if (retryBtn) retryBtn.style.display = 'none';
        };

        const mountTaskElement = () => {
          if (!mountBox) return;
          taskErrorOccurred = false;
          clearTaskStatus();
          if (watchdogTimer) clearTimeout(watchdogTimer);
          if (countdownTimer) clearInterval(countdownTimer);
          mountBox.innerHTML = '';

          if (!customElements?.get('adsgram-task')) {
            showTaskStatus('Веб-компонент <adsgram-task> не зарегистрирован скриптом Adsgram.', true);
            return;
          }

          const taskEl = document.createElement('adsgram-task');
          taskEl.setAttribute('data-block-id', blockId);
          taskEl.className = 'rpl-adsgram-task';
          taskEl.id = 'rpl_adsgram_task_el';
          taskEl.innerHTML = `
            <p slot="reward" class="rpl-task-reward">Награда</p>
            <div slot="button" class="rpl-task-btn">Перейти</div>
            <div slot="claim" class="rpl-task-btn claim">Забрать</div>
            <div slot="done" class="rpl-task-btn done">Готово</div>
          `;

          let taskEventSeen = false;
          let taskRenderPoll: any = null;

          const stopTaskPoll = () => {
            if (taskRenderPoll) {
              clearInterval(taskRenderPoll);
              taskRenderPoll = null;
            }
          };

          // Attach ALL listeners BEFORE appending to live DOM so synchronous connectedCallback events are never missed.
          taskEl.addEventListener('reward', async () => {
            taskEventSeen = true;
            stopTaskPoll();
            hideTaskLoading();
            if (watchdogTimer) clearTimeout(watchdogTimer);
            if (countdownTimer) clearInterval(countdownTimer);
            try {
              const completed = await api('/ads/complete', {
                sessionToken,
                ...teamIdParam,
                clicked: true,
                sdkCompleted: true,
                done: true,
                error: false,
                state: 'task_reward',
                description: '',
                rewardEventFired: true,
              });
              closeModal();
              finish({ adProof: completed.adProof, blockKey, clicked: !!completed.clicked });
            } catch (err: any) {
              const msg = err?.message || 'Сервер не подтвердил выполнение задания Adsgram.';
              showTaskStatus(msg, false);
              toast(msg, true);
            }
          });

          taskEl.addEventListener('onBannerNotFound', () => {
            taskEventSeen = true;
            taskErrorOccurred = true;
            stopTaskPoll();
            if (watchdogTimer) clearTimeout(watchdogTimer);
            const perfNow = typeof performance !== 'undefined' ? performance.now() : 120000;
            const coldLeftSec = perfNow < 120000 ? Math.ceil((120000 - perfNow) / 1000) : 0;
            reportClientEvent(
              'error',
              coldLeftSec > 2 && tgInitData
                ? `Task onBannerNotFound (прогрев Mini App ~${coldLeftSec}с)`
                : 'Task onBannerNotFound: нет активных кампаний',
              'no_ad'
            );
            if (coldLeftSec > 2 && tgInitData) {
              let left = coldLeftSec;
              showTaskStatus(
                `Adsgram проверяет свежесть сессии Mini App — задание автоматически подгрузится через ${left} сек (можно нажать «Повторить»).`,
                true
              );
              countdownTimer = setInterval(() => {
                left -= 1;
                if (left > 0 && !resolved && document.body.contains(el)) {
                  if (errBox) {
                    errBox.textContent = `Adsgram проверяет свежесть сессии Mini App — задание автоматически подгрузится через ${left} сек (можно нажать «Повторить»).`;
                  }
                } else {
                  clearInterval(countdownTimer);
                }
              }, 1000);
            } else {
              showTaskStatus(
                'Задание Adsgram сейчас не найдено (нет активных кампаний или в платформе Adsgram создано больше 1 Task-блока).',
                true
              );
            }
          });

          taskEl.addEventListener('onError', (ev: any) => {
            taskEventSeen = true;
            taskErrorOccurred = true;
            stopTaskPoll();
            if (watchdogTimer) clearTimeout(watchdogTimer);
            const detail = ev?.detail && typeof ev.detail === 'object' ? ev.detail.description : ev?.detail;
            const rawDetail = String(detail || ev?.description || 'Task onError (ошибка загрузки задания)');
            reportClientEvent('error', `Task: ${rawDetail}`, 'sdk_error');
            const msg = formatAdsgramErrMsg(
              detail || ev?.description,
              `Не удалось загрузить задание Adsgram (${blockId}). Нажмите «Повторить».`
            );
            showTaskStatus(msg, true);
          });

          taskEl.addEventListener('onTooLongSession', () => {
            taskEventSeen = true;
            taskErrorOccurred = true;
            stopTaskPoll();
            if (watchdogTimer) clearTimeout(watchdogTimer);
            syncFreshTelegramLaunchParamsToStorage(true);
            cancelSession('too_long_session', 'Adsgram Task: требуется обновление сессии Telegram', true);
            showTaskStatus('Сессия Telegram для Adsgram устарела — нажмите «Повторить» или перезапустите Mini App в Telegram.', true);
          });

          taskEl.addEventListener('onFastReturn', () => {
            taskErrorOccurred = true;
            stopTaskPoll();
            reportClientEvent('cancel', 'Task onFastReturn: быстрый возврат без выполнения', 'fast_return');
            showTaskStatus('Вы слишком быстро вернулись — перейдите по заданию и оставайтесь там несколько секунд.', false);
          });

          mountBox.appendChild(taskEl);

          // Hide loading indicator once <adsgram-task> renders its card height
          let pollChecks = 0;
          taskRenderPoll = setInterval(() => {
            pollChecks += 1;
            if (resolved || !document.body.contains(el) || taskEventSeen) {
              stopTaskPoll();
              return;
            }
            const rect = taskEl.getBoundingClientRect();
            if (rect.height > 20) {
              hideTaskLoading();
              stopTaskPoll();
              if (watchdogTimer) {
                clearTimeout(watchdogTimer);
                watchdogTimer = null;
              }
            } else if (pollChecks > 50) {
              stopTaskPoll();
            }
          }, 200);

          // Watchdog if Task neither renders nor emits an error event
          const watchdogMs = tgInitData ? 17000 : 2200;
          watchdogTimer = setTimeout(() => {
            stopTaskPoll();
            if (!resolved && !taskEventSeen && document.body.contains(el) && taskEl.getBoundingClientRect().height <= 20) {
              taskErrorOccurred = true;
              if (!tgInitData) {
                reportClientEvent('error', 'Task открыт вне Telegram Mini App (нет initData)', 'outside_telegram');
                showTaskStatus(
                  'Блок Adsgram Task работает только внутри Telegram Mini App (в обычном браузере Telegram не передаёт параметры запуска).',
                  true
                );
              } else {
                reportClientEvent('error', 'Task таймаут загрузки задания Adsgram', 'sdk_error');
                showTaskStatus('Задание Adsgram долго не отвечает. Нажмите «Повторить».', true);
              }
            }
          }, watchdogMs);
        };

        mountTaskElement();

        if (retryBtn) {
          retryBtn.onclick = () => mountTaskElement();
        }

        if (cancelBtn) {
          cancelBtn.onclick = () => {
            cancelSession('cancel', 'Закрыто окно Task-задания', taskErrorOccurred);
            closeModal();
            finish(null);
          };
        }

        observer = new MutationObserver(() => {
          if (!document.body.contains(el)) {
            cancelSession('cancel', 'Модальное окно Task закрыто', taskErrorOccurred);
            finish(null);
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
      });
    });
  }

  if (!sdkDiag.ok || typeof window.Adsgram?.init !== 'function') {
    hideLoadingBanner();
    cancelSession('sdk_error', `window.Adsgram.init недоступен (${sdkDiag.reason})`);
    toast(
      hasTgContext
        ? 'Не удалось загрузить скрипт Adsgram (проверьте AdGuard/Private DNS/VPN или интернет-соединение).'
        : 'Рекламный SDK Adsgram не загружен. Отключите блокировщик рекламы или откройте игру в Telegram Mini App.',
      true
    );
    return null;
  }

  let tooLongSessionRetries = 0;
  while (true) {
    let controller: any;
    try {
      syncFreshTelegramLaunchParamsToStorage(tooLongSessionRetries > 0);
      controller = window.Adsgram.init({ blockId });
      activeController = controller;
    } catch (err: any) {
      hideLoadingBanner();
      const initErr = String(err?.description || err?.message || 'Ошибка Adsgram.init');
      cancelSession('sdk_error', initErr);
      toast(formatAdsgramErrMsg(initErr, 'Не удалось инициализировать блок Adsgram'), true);
      return null;
    }

    let eventError: string | null = null;
    let bannerNotFound = false;
    let skipped = false;
    let tooLongSessionHit = false;
    let rewardEventFired = false;
    let completeEventFired = false;
    let adStarted = false;
    let loadTimedOut = false;
    let clickDetected = !requiresClick;
    const clickEvidence: string[] = [];
    const showStartedAt = Date.now();
    let clickArmedAt = showStartedAt + 650;

    const markClick = (src: string) => {
      if (!requiresClick) return;
      clickDetected = true;
      if (!clickEvidence.includes(src)) clickEvidence.push(src);
    };

    const onStart = () => {
      adStarted = true;
      hideLoadingBanner();
      clickArmedAt = Math.min(clickArmedAt, Date.now() + 250);
    };
    const onBannerNotFound = () => {
      hideLoadingBanner();
      bannerNotFound = true;
      eventError = 'Реклама Adsgram сейчас не подобрана для показа. Попробуйте чуть позже.';
    };
    const onError = (ev: any) => {
      hideLoadingBanner();
      const desc = String(ev?.description || '').trim();
      if (isTooLongSessionErrorMsg(desc)) {
        tooLongSessionHit = true;
      }
      if (desc) eventError = desc;
    };
    const onSkip = () => {
      hideLoadingBanner();
      skipped = true;
    };
    const onReward = () => {
      hideLoadingBanner();
      rewardEventFired = true;
    };
    const onComplete = () => {
      hideLoadingBanner();
      completeEventFired = true;
    };
    const onNonStopShow = () => {
      hideLoadingBanner();
      eventError = 'Adsgram: подождите пару секунд перед следующим показом рекламы.';
    };
    const onTooLongSession = () => {
      hideLoadingBanner();
      tooLongSessionHit = true;
    };

    // Track real ad click / external transition while Adsgram overlay is open
    let restoreLinkHooks = () => {};
    if (requiresClick && typeof window !== 'undefined') {
      const onWinBlur = () => {
        if (Date.now() < clickArmedAt) return;
        const activeTag = document.activeElement?.tagName;
        markClick(activeTag === 'IFRAME' ? 'iframe_blur' : 'window_blur');
      };
      const onVisChange = () => {
        if (Date.now() >= clickArmedAt && document.visibilityState === 'hidden') {
          markClick('visibility_hidden');
        }
      };
      const onPageHide = () => {
        if (Date.now() >= clickArmedAt) markClick('pagehide');
      };
      window.addEventListener('blur', onWinBlur);
      document.addEventListener('visibilitychange', onVisChange);
      window.addEventListener('pagehide', onPageHide);

      const origWinOpen = window.open;
      const tgWa: any = window.Telegram?.WebApp;
      const origOpenLink = typeof tgWa?.openLink === 'function' ? tgWa.openLink : null;
      const origOpenTgLink = typeof tgWa?.openTelegramLink === 'function' ? tgWa.openTelegramLink : null;

      try {
        window.open = ((...args: any[]) => {
          markClick('window_open');
          return origWinOpen.apply(window, args as any);
        }) as any;
      } catch {}
      if (tgWa && origOpenLink) {
        try {
          tgWa.openLink = (...args: any[]) => {
            markClick('tg_openLink');
            return origOpenLink.apply(tgWa, args);
          };
        } catch {}
      }
      if (tgWa && origOpenTgLink) {
        try {
          tgWa.openTelegramLink = (...args: any[]) => {
            markClick('tg_openTelegramLink');
            return origOpenTgLink.apply(tgWa, args);
          };
        } catch {}
      }

      restoreLinkHooks = () => {
        window.removeEventListener('blur', onWinBlur);
        document.removeEventListener('visibilitychange', onVisChange);
        window.removeEventListener('pagehide', onPageHide);
        try { window.open = origWinOpen; } catch {}
        if (tgWa && origOpenLink) {
          try { tgWa.openLink = origOpenLink; } catch {}
        }
        if (tgWa && origOpenTgLink) {
          try { tgWa.openTelegramLink = origOpenTgLink; } catch {}
        }
      };
    }

    try {
      if (typeof controller?.addEventListener === 'function') {
        controller.addEventListener('onStart', onStart);
        controller.addEventListener('onBannerNotFound', onBannerNotFound);
        controller.addEventListener('onError', onError);
        controller.addEventListener('onSkip', onSkip);
        controller.addEventListener('onReward', onReward);
        controller.addEventListener('onComplete', onComplete);
        controller.addEventListener('onNonStopShow', onNonStopShow);
        controller.addEventListener('onTooLongSession', onTooLongSession);
      }
    } catch {}

    const cleanupListeners = () => {
      hideLoadingBanner();
      restoreLinkHooks();
      try {
        if (typeof controller?.removeEventListener === 'function') {
          controller.removeEventListener('onStart', onStart);
          controller.removeEventListener('onBannerNotFound', onBannerNotFound);
          controller.removeEventListener('onError', onError);
          controller.removeEventListener('onSkip', onSkip);
          controller.removeEventListener('onReward', onReward);
          controller.removeEventListener('onComplete', onComplete);
          controller.removeEventListener('onNonStopShow', onNonStopShow);
          controller.removeEventListener('onTooLongSession', onTooLongSession);
        }
      } catch {}
    };

    let completeCalled = false;
    let preStartTimer: any = null;
    let shouldRetryTooLong = false;
    try {
      const showPromise = Promise.resolve(controller.show());
      showPromise.catch(() => {});
      const preStartGuard = new Promise<never>((_resolve, reject) => {
        preStartTimer = setTimeout(() => {
          if (!adStarted && !bannerNotFound && !skipped && !tooLongSessionHit && !rewardEventFired && !completeEventFired) {
            loadTimedOut = true;
            try { controller.destroy?.(); } catch {}
            reject(new Error('timeout: Реклама не успела загрузиться за 13 сек'));
          }
        }, 13000);
      });

      const res = await Promise.race([showPromise, preStartGuard]);
      if (preStartTimer) clearTimeout(preStartTimer);
      hideLoadingBanner();

      if (userCancelledLoad) {
        cancelSession('cancel', 'Отменено пользователем при загрузке показа');
        return null;
      }

      if (tooLongSessionHit || isTooLongSessionErrorMsg(res?.description) || isTooLongSessionErrorMsg(eventError)) {
        if (tooLongSessionRetries < 1) {
          shouldRetryTooLong = true;
        } else {
          cancelSession('too_long_session', 'Adsgram session too old', true);
          toast('Сессия Telegram для Adsgram устарела — закройте и заново откройте Mini App в Telegram, затем повторите показ.', true);
          return null;
        }
      }

      if (!shouldRetryTooLong) {
        const isDone = Boolean(
          !res?.error &&
          res?.done !== false &&
          !bannerNotFound &&
          (isInterstitialBlock ? (completeEventFired || res?.done === true || res === undefined) : !skipped)
        );
        if (!isDone) {
          const reason = bannerNotFound ? 'no_ad' : skipped ? 'skip' : 'error';
          const rawDetail = eventError || res?.description || (skipped ? 'Реклама пропущена пользователем' : 'Показ не завершён');
          cancelSession(reason, String(rawDetail));
          toast(
            formatAdsgramErrMsg(
              eventError || res?.description,
              skipped ? 'Реклама пропущена — просмотр не засчитан.' : 'Реклама Adsgram не была досмотрена до конца.'
            ),
            true
          );
          return null;
        }

        const finalClicked = requiresClick ? clickDetected : true;
        completeCalled = true;
        const completed = await api('/ads/complete', {
          sessionToken,
          ...teamIdParam,
          tgInitData,
          tgUser,
          clicked: finalClicked,
          clickEvidence,
          sdkCompleted: true,
          done: true,
          error: false,
          state: String(res?.state || (isInterstitialBlock ? 'interstitial_complete' : 'reward')),
          description: String(res?.description || ''),
          rewardEventFired: rewardEventFired || completeEventFired,
        });
        return { adProof: completed.adProof, blockKey, blockId: completed.blockId || blockId, clicked: !!completed.clicked, cooldown: completed.cooldown || null };
      }
    } catch (err: any) {
      if (preStartTimer) clearTimeout(preStartTimer);
      hideLoadingBanner();
      if (userCancelledLoad) {
        if (!completeCalled) cancelSession('cancel', 'Отменено пользователем во время загрузки');
        return null;
      }
      const rawMsg = String(err?.description || err?.message || eventError || '').trim();
      if (tooLongSessionHit || isTooLongSessionErrorMsg(rawMsg)) {
        if (tooLongSessionRetries < 1) {
          shouldRetryTooLong = true;
        } else {
          if (!completeCalled) cancelSession('too_long_session', 'Adsgram session too old', true);
          toast('Сессия Telegram для Adsgram устарела — закройте и заново откройте Mini App в Telegram, затем повторите показ.', true);
          return null;
        }
      }
      if (!shouldRetryTooLong) {
        if (!completeCalled) {
          const reason = bannerNotFound || /no ads/i.test(rawMsg)
            ? 'no_ad'
            : skipped
              ? 'skip'
              : loadTimedOut
                ? 'sdk_error'
                : (!clickDetected && requiresClick ? 'no_click' : 'error');
          cancelSession(reason, rawMsg || 'Promise show() отклонился');
        }
        toast(
          formatAdsgramErrMsg(rawMsg, 'Просмотр рекламы Adsgram не выполнен или отменён.'),
          true
        );
        return null;
      }
    } finally {
      if (preStartTimer) clearTimeout(preStartTimer);
      cleanupListeners();
    }

    if (shouldRetryTooLong) {
      tooLongSessionRetries += 1;
      try { controller?.destroy?.(); } catch {}
      hideLoadingBanner = showAdLoadingBanner('Обновление рекламного блока…', () => {
        userCancelledLoad = true;
        hideLoadingBanner();
        try { activeController?.destroy?.(); } catch {}
      });
      continue;
    }
    return null;
  }
}

function safeExternalUrl(raw: any): string {
  let s = String(raw || '').trim();
  if (!s) return '';
  if (/^(?:t\.me|telegram\.me)\//i.test(s)) s = 'https://' + s;
  if (/^https?:\/\//i.test(s) || /^tg:\/\//i.test(s)) return s;
  return '';
}

function openExternalSafeUrl(rawUrl: string) {
  const safe = safeExternalUrl(rawUrl);
  if (!safe) return;
  const wa = window.Telegram?.WebApp;
  const normalizedTg = safe.replace(/^https?:\/\/(?:telegram\.me|t\.me)\//i, 'https://t.me/');
  try {
    if (wa && (/^https:\/\/t\.me\//i.test(normalizedTg) || /^tg:\/\//i.test(normalizedTg))) {
      if (typeof wa.openTelegramLink === 'function' && /^https:\/\/t\.me\//i.test(normalizedTg)) {
        wa.openTelegramLink(normalizedTg);
        return;
      }
    }
    if (wa && typeof wa.openLink === 'function' && /^https?:\/\//i.test(safe)) {
      wa.openLink(safe);
      return;
    }
  } catch {}
  try {
    const a = document.createElement('a');
    a.href = normalizedTg;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { try { a.remove(); } catch {} }, 250);
  } catch {}
}

let mgramCooldownTimer: any = null;

function getMgramCooldownLeftMs(): number {
  const until = Number((window as any).__MGRAM_NEXT_AT__ || 0);
  return until > Date.now() ? until - Date.now() : 0;
}

function setMgramCooldownMs(ms = 2000) {
  const dur = Math.max(0, Number(ms) || 0);
  if (dur > 0) {
    (window as any).__MGRAM_NEXT_AT__ = Math.max(Number((window as any).__MGRAM_NEXT_AT__ || 0), Date.now() + dur);
    startMgramCooldownTick();
  }
}

export function startMgramCooldownTick() {
  if (typeof document === 'undefined') return;
  const paintBtns = () => {
    const rem = getMgramCooldownLeftMs();
    const btns = Array.from(document.querySelectorAll('[data-mgram-btn]')) as HTMLButtonElement[];
    btns.forEach((btn) => {
      if (btn.dataset.mgramLocked === '1') return;
      if (!btn.dataset.origMgramHtml) btn.dataset.origMgramHtml = btn.innerHTML;
      if (rem > 0) {
        if (!btn.dataset.busy) {
          btn.disabled = true;
          btn.textContent = `⏳ MGRAM ${Math.max(1, Math.ceil(rem / 1000))}с`;
        }
      } else if (!btn.dataset.busy && btn.dataset.origMgramHtml) {
        if (btn.textContent?.startsWith('⏳ MGRAM')) {
          btn.innerHTML = btn.dataset.origMgramHtml;
          btn.disabled = false;
        }
      }
    });
    return rem;
  };
  const left = paintBtns();
  if (mgramCooldownTimer) {
    clearInterval(mgramCooldownTimer);
    mgramCooldownTimer = null;
  }
  if (left > 0) {
    mgramCooldownTimer = setInterval(() => {
      const rem = paintBtns();
      if (rem <= 0 && mgramCooldownTimer) {
        clearInterval(mgramCooldownTimer);
        mgramCooldownTimer = null;
      }
    }, 250);
  }
}

export async function runMgramBlock(
  blockKey: string,
  title: string,
  subtitle?: string,
  opts?: { teamId?: string }
): Promise<{ adProof: string; blockKey: string; blockId: string; clicked: boolean; source: 'mgram'; cooldownMs?: number } | null> {
  ensureExtStyles();
  const { api, e, toast, modal } = B();
  const cdLeft = getMgramCooldownLeftMs();
  if (cdLeft > 0) {
    toast(`Перерыв MGRAM 2 секунды — подождите ${Math.max(1, Math.ceil(cdLeft / 1000))} сек.`, true);
    startMgramCooldownTick();
    return null;
  }

  const startupCtx = readTelegramStartupContext();
  const tgInitData = startupCtx.tgInitData || '';
  const tgUser = startupCtx.tgUser || null;
  const teamIdParam = opts?.teamId ? { teamId: opts.teamId } : {};

  let cancelledLoad = false;
  const hideLoadingBanner = showAdLoadingBanner('Загрузка задания MGRAM…', () => {
    cancelledLoad = true;
    hideLoadingBanner();
  });

  let startRes: any;
  try {
    startRes = await api('/ads/mgram/start', {
      blockKey,
      ...teamIdParam,
      tgInitData,
      tgUser,
    });
  } catch (err: any) {
    hideLoadingBanner();
    if (err?.cooldownRemainingMs) {
      setMgramCooldownMs(Number(err.cooldownRemainingMs));
    }
    if (!cancelledLoad) {
      toast(err?.message || 'Не удалось запустить задание MGRAM', true);
    }
    return null;
  }

  hideLoadingBanner();
  if (cancelledLoad) return null;

  const cdMs = Number(startRes?.cooldownMs || 2000);
  setMgramCooldownMs(cdMs);

  if (startRes?.completed && startRes?.adProof) {
    if (startRes?.shownReplyAd) {
      toast('Реклама MGRAM отправлена вам в чат Telegram-бота!');
    }
    return {
      adProof: String(startRes.adProof),
      blockKey,
      blockId: 'mgram',
      clicked: true,
      source: 'mgram',
      cooldownMs: cdMs,
    };
  }

  const sessionToken = String(startRes?.sessionToken || '').trim();
  let tasks: any[] = Array.isArray(startRes?.tasks) ? startRes.tasks : [];
  if (!sessionToken || !tasks.length) {
    toast('MGRAM не вернул доступных заданий — попробуйте ещё раз.', true);
    return null;
  }

  return await new Promise((resolve) => {
    let settled = false;
    let openedOnce = false;
    let inFlightCheck = false;
    const visitedIds = new Set<string>();
    let closeModalRef: () => void = () => {};

    const cleanup = () => {
      document.removeEventListener('visibilitychange', onReturnToApp);
      window.removeEventListener('focus', onReturnToApp);
    };

    const html = `
      <div style="min-width:280px;max-width:460px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px">
          <span class="adcab-badge" style="background:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd">⚡ MGRAM · Безлимит (пауза 2с)</span>
        </div>
        <h3 style="margin:0 0 4px;font-size:17px">${e(title || 'Задание MGRAM')}</h3>
        ${subtitle ? `<div class="small muted" style="margin-bottom:10px;line-height:1.4">${e(subtitle)}</div>` : ''}
        <div id="mgram_tasks_list" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px"></div>
        <div id="mgram_status_box" class="small" style="padding:8px 10px;border-radius:8px;background:#f5f3ff;border:1px solid #ddd6fe;color:#4c1d95;margin-bottom:12px;line-height:1.45">
          Перейдите по ссылке задания, выполните условие (подписка/запуск бота) и вернитесь сюда — проверка сработает автоматически или по кнопке ниже.
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn mgram-btn" id="mgram_check_btn" style="flex:1;min-height:42px">Проверить выполнение</button>
          <button type="button" class="btn alt" id="mgram_close_btn" style="min-height:42px">Отмена</button>
        </div>
      </div>
    `;

    const paintTasks = (rootEl: HTMLElement) => {
      const listEl = rootEl.querySelector('#mgram_tasks_list');
      if (!listEl) return;
      listEl.innerHTML = tasks.map((t, idx) => {
        const tid = String(t.id || idx);
        const visited = visitedIds.has(tid);
        return `
          <div class="mgram-task-row">
            <div style="min-width:0;flex:1">
              <div style="font-weight:700;font-size:13.5px;color:#1e1b4b;line-height:1.25">${e(t.title || `Задание #${idx + 1}`)}</div>
              <div class="small muted">${t.username ? `@${e(String(t.username).replace(/^@/, ''))} · ` : ''}${visited ? '<span style="color:#15803d;font-weight:600">✓ Ссылка открыта</span>' : 'Нажмите «Перейти»'}</div>
            </div>
            <button type="button" class="btn sm mgram-btn" data-mg-open="${idx}" style="white-space:nowrap">${e(t.buttonText || (visited ? 'Открыть ещё' : 'Перейти →'))}</button>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-mg-open]').forEach((btn) => {
        (btn as HTMLButtonElement).onclick = () => {
          const idx = Number((btn as HTMLElement).dataset.mgOpen || 0);
          const task = tasks[idx];
          if (!task?.link) return;
          openedOnce = true;
          visitedIds.add(String(task.id || idx));
          openExternalSafeUrl(task.link);
          paintTasks(rootEl);
        };
      });
    };

    const doCheck = async (silentPending = false, rootEl?: HTMLElement) => {
      if (settled || inFlightCheck) return;
      const box = (rootEl || document).querySelector('#mgram_status_box') as HTMLElement | null;
      if (!openedOnce) {
        if (!silentPending && box) {
          box.style.background = '#fef3c7';
          box.style.borderColor = '#fde68a';
          box.style.color = '#92400e';
          box.textContent = 'Сначала нажмите «Перейти →» и выполните задание, затем вернитесь и нажмите «Проверить выполнение».';
        }
        return;
      }
      inFlightCheck = true;
      const chkBtn = (rootEl || document).querySelector('#mgram_check_btn') as HTMLButtonElement | null;
      if (chkBtn && !silentPending) {
        chkBtn.disabled = true;
        chkBtn.textContent = 'Проверяем…';
      }
      try {
        const chk = await api('/ads/mgram/check', {
          sessionToken,
          opened: openedOnce,
          tgInitData,
          tgUser,
        });
        if (chk?.completed && chk?.adProof) {
          settled = true;
          cleanup();
          const doneCd = Number(chk.cooldownMs || 2000);
          setMgramCooldownMs(doneCd);
          closeModalRef();
          resolve({
            adProof: String(chk.adProof),
            blockKey,
            blockId: 'mgram',
            clicked: true,
            source: 'mgram',
            cooldownMs: doneCd,
          });
          return;
        }
        if (Array.isArray(chk?.tasks) && chk.tasks.length && rootEl) {
          tasks = chk.tasks;
          paintTasks(rootEl);
        }
        if (!silentPending && box) {
          box.style.background = '#fef3c7';
          box.style.borderColor = '#fde68a';
          box.style.color = '#92400e';
          box.textContent = chk?.message || 'Задание ещё не подтверждено. Завершите действие и проверьте снова.';
        }
      } catch (err: any) {
        if (!silentPending && box) {
          box.style.background = '#fef2f2';
          box.style.borderColor = '#fecaca';
          box.style.color = '#991b1b';
          box.textContent = err?.message || 'Ошибка проверки MGRAM';
        }
      } finally {
        inFlightCheck = false;
        if (chkBtn && document.body.contains(chkBtn)) {
          chkBtn.disabled = false;
          chkBtn.textContent = 'Проверить выполнение';
        }
      }
    };

    let activeModalEl: HTMLElement | null = null;
    const onReturnToApp = () => {
      if (settled || !openedOnce || !activeModalEl) return;
      if (document.visibilityState === 'visible' || document.hasFocus()) {
        setTimeout(() => {
          if (!settled && activeModalEl && document.body.contains(activeModalEl)) {
            void doCheck(true, activeModalEl);
          }
        }, 700);
      }
    };

    modal(html, (el, close) => {
      activeModalEl = el;
      closeModalRef = () => {
        cleanup();
        close();
      };
      paintTasks(el);

      const checkBtn = el.querySelector('#mgram_check_btn') as HTMLButtonElement | null;
      const closeBtn = el.querySelector('#mgram_close_btn') as HTMLButtonElement | null;
      if (checkBtn) checkBtn.onclick = () => void doCheck(false, el);
      if (closeBtn) {
        closeBtn.onclick = () => {
          if (!settled) {
            settled = true;
            cleanup();
            resolve(null);
          }
          close();
        };
      }

      document.addEventListener('visibilitychange', onReturnToApp);
      window.addEventListener('focus', onReturnToApp);

      const obs = new MutationObserver(() => {
        if (!document.body.contains(el)) {
          obs.disconnect();
          if (!settled) {
            settled = true;
            cleanup();
            resolve(null);
          }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    });
  });
}

let flyeroActivePromise: Promise<boolean> | null = null;
let flyeroPassedUntil = 0;
let flyeroWatcherAttached = false;

function readTelegramStartupContext(): { tgInitData: string; tgUser: any; languageCode: string } {
  const wa = window.Telegram?.WebApp;
  let tgInitData = typeof wa?.initData === 'string' ? wa.initData : '';
  let tgUser = wa?.initDataUnsafe?.user || null;

  if (!tgInitData) {
    try {
      const hashRaw = String(window.location.hash || '').replace(/^#/, '');
      const qRaw = String(window.location.search || '').replace(/^\?/, '');
      for (const raw of [hashRaw, qRaw]) {
        if (!raw || !raw.includes('tgWebAppData=')) continue;
        const p = new URLSearchParams(raw);
        const wData = p.get('tgWebAppData');
        if (wData) {
          tgInitData = wData;
          break;
        }
      }
    } catch {}
  }

  if (!tgUser && tgInitData && tgInitData.includes('user=')) {
    try {
      const params = new URLSearchParams(tgInitData);
      const uStr = params.get('user');
      if (uStr) tgUser = JSON.parse(uStr);
    } catch {}
  }

  if (!tgUser && window.__TG_USER__?.tgId) {
    tgUser = {
      id: Number(window.__TG_USER__.tgId),
      username: window.__TG_USER__.username || undefined,
      first_name: window.__TG_USER__.displayName || undefined,
    };
  }

  const languageCode = String(tgUser?.language_code || 'ru').slice(0, 8) || 'ru';
  return { tgInitData, tgUser, languageCode };
}

function attachFlyeroRevalidationWatcher() {
  if (flyeroWatcherAttached || typeof document === 'undefined') return;
  flyeroWatcherAttached = true;

  const maybeRevalidate = () => {
    if (flyeroActivePromise) return;
    if (flyeroPassedUntil > 0 && Date.now() >= flyeroPassedUntil) {
      flyeroPassedUntil = 0;
      void ensureFlyeroStartupGate();
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      maybeRevalidate();
    }
  });
  window.setInterval(maybeRevalidate, 5 * 60 * 1000);
}

export async function ensureFlyeroStartupGate(opts?: { forceCheck?: boolean }): Promise<boolean> {
  if (flyeroActivePromise) return flyeroActivePromise;
  if (!opts?.forceCheck && flyeroPassedUntil > 0 && Date.now() < flyeroPassedUntil) {
    return true;
  }

  const runner = (async () => {
    ensureExtStyles();
    attachFlyeroRevalidationWatcher();
    const { api, e, toast } = B();
    const { tgInitData, tgUser, languageCode } = readTelegramStartupContext();

    const fetchStatus = async (force = !!opts?.forceCheck) => {
      const payload = {
        tgInitData,
        tgUser,
        forceCheck: force,
        languageCode,
      };
      const callOnce = () => Promise.race([
        api('/ads/flyero/status', payload),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Flyero timeout')), 5500)),
      ]);
      try {
        return await callOnce();
      } catch {
        await new Promise((r) => setTimeout(r, 350));
        return await callOnce();
      }
    };

    let res: any;
    try {
      res = await fetchStatus(!!opts?.forceCheck);
    } catch {
      return true;
    }

    if (!res || res.passed || !res.required) {
      if (res?.expiresAt && Number(res.expiresAt) > Date.now()) {
        flyeroPassedUntil = Number(res.expiresAt);
      }
      return true;
    }

    return await new Promise<boolean>((resolve) => {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      let sessionToken = String(res.sessionToken || '');
      let tasks: any[] = Array.isArray(res.tasks) ? res.tasks : [];
      let statusMsg = String(res.message || '');
      let botUrl = safeExternalUrl(res.botUrl || '');
      let outsideTg = !!res.outsideTelegram && !tasks.length;
      let checking = false;
      let refreshing = false;
      const visitedSigs = new Set<string>();

      const root = document.createElement('div');
      root.className = 'flyero-gate-backdrop';
      root.id = 'flyero_startup_gate';

      const finish = (expiresAt?: number) => {
        if (expiresAt && Number(expiresAt) > Date.now()) {
          flyeroPassedUntil = Number(expiresAt);
        } else {
          const hrs = Number(res?.intervalHours);
          if (Number.isFinite(hrs) && hrs > 0) {
            flyeroPassedUntil = Date.now() + hrs * 3600 * 1000;
          }
        }
        document.body.style.overflow = prevOverflow;
        try { root.remove(); } catch {}
        resolve(true);
      };

      const refreshStatusInModal = async (quiet = false) => {
        if (refreshing) return;
        refreshing = true;
        if (!quiet) statusMsg = '';
        renderGate();
        try {
          const fresh = await fetchStatus(true);
          if (!fresh || fresh.passed || !fresh.required) {
            finish(fresh?.expiresAt);
            return;
          }
          res = fresh;
          sessionToken = String(fresh.sessionToken || '');
          tasks = Array.isArray(fresh.tasks) ? fresh.tasks : [];
          botUrl = safeExternalUrl(fresh.botUrl || '');
          outsideTg = !!fresh.outsideTelegram && !tasks.length;
          if (!quiet) {
            statusMsg = String(fresh.message || '');
          }
        } catch (err: any) {
          statusMsg = err?.message || 'Не удалось обновить список заданий Flyer';
        } finally {
          refreshing = false;
          if (root.isConnected) renderGate();
        }
      };

      const renderGate = () => {
        const intervalLbl = Number.isFinite(Number(res?.intervalHours)) ? Number(res.intervalHours) : 24;
        const isSubMode = res?.mode === 'sub' || (!outsideTg && !tasks.length);
        root.innerHTML = `
          <div class="flyero-gate-card" role="dialog" aria-modal="true" aria-label="Обязательная проверка спонсора Flyer">
            <div class="flyero-gate-head">
              <h3>Проверка перед входом</h3>
              <div style="font-size:12.5px;color:#cde2d4;line-height:1.45">
                Выполните обязательную подписку спонсора <b>Flyer</b> (1 подписка), чтобы войти на сайт и продолжить игру.${intervalLbl > 0 ? ` Повторная проверка — раз в ${intervalLbl} ч.` : ''}
              </div>
            </div>
            <div class="flyero-gate-body">
              ${outsideTg
                ? `
                  <div class="warn">${e(statusMsg || 'Откройте приложение внутри Telegram Mini App для прохождения проверки Flyer.')}</div>
                  ${botUrl ? `<button type="button" class="btn" id="fly_open_tg_btn" style="width:100%;min-height:44px;font-weight:700">Открыть в Telegram</button>` : ''}
                  <button type="button" class="btn alt" id="fly_refresh_btn" ${refreshing ? 'disabled' : ''} style="width:100%">
                    ${refreshing ? 'Проверяем…' : 'Проверить снова'}
                  </button>
                `
                : `
                  ${isSubMode
                    ? `
                      <div class="flyero-task-row" style="flex-direction:column;align-items:stretch;gap:8px">
                        <div style="font-weight:700;font-size:13.5px;color:#0f172a">Обязательная подписка в боте Telegram</div>
                        <div class="small muted" style="line-height:1.45">
                          ${e(statusMsg || 'Бот отправил вам в Telegram список каналов-спонсоров. Подпишитесь на них и нажмите «Проверить и войти на сайт».')}
                        </div>
                        ${botUrl ? `<button type="button" class="btn sm" id="fly_open_tg_btn" style="align-self:flex-start">Открыть чат с ботом</button>` : ''}
                      </div>
                    `
                    : `
                      <div style="display:flex;flex-direction:column;gap:8px">
                        ${tasks.map((t, idx) => {
                          const taskLinks = Array.isArray(t.links) ? t.links.map((u: any) => safeExternalUrl(u)).filter(Boolean) : [];
                          const visited = visitedSigs.has(String(t.signature));
                          return `
                            <div class="flyero-task-row">
                              <div class="flyero-task-info">
                                ${t.photo ? `<img class="flyero-task-ava" src="${e(safeExternalUrl(t.photo))}" alt="" onerror="this.style.display='none'">` : ''}
                                <div style="min-width:0">
                                  <div style="font-weight:700;font-size:13.5px;color:#0f172a;line-height:1.25">${e(t.title || `Спонсор #${idx + 1}`)}</div>
                                  <div class="small muted">${visited ? '✓ Ссылка открыта — нажмите «Проверить»' : 'Выполните задание и вернитесь сюда'}</div>
                                </div>
                              </div>
                              ${taskLinks.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${taskLinks.map((_: string, lIdx: number) => `<button type="button" class="btn sm" data-fly-open="${idx}" data-fly-link="${lIdx}" style="white-space:nowrap">${taskLinks.length > 1 ? `Шаг ${lIdx + 1}` : (visited ? 'Открыть ещё' : 'Выполнить')}</button>`).join('')}</div>` : ''}
                            </div>`;
                        }).join('')}
                      </div>
                    `}
                  ${statusMsg && !isSubMode ? `<div class="small" id="fly_status_msg" style="padding:8px 10px;border-radius:8px;background:#fef3c7;color:#92400e;border:1px solid #fde68a">${e(statusMsg)}</div>` : ''}
                  <button type="button" class="btn" id="fly_verify_btn" ${checking || refreshing ? 'disabled' : ''} style="width:100%;min-height:44px;font-weight:700">
                    ${checking ? 'Проверяем выполнение…' : 'Проверить и войти на сайт'}
                  </button>
                  <button type="button" class="btn alt sm" id="fly_refresh_btn" ${checking || refreshing ? 'disabled' : ''} style="width:100%">
                    ${refreshing ? 'Обновляем задания…' : 'Обновить список заданий'}
                  </button>
                `}
            </div>
          </div>
        `;

        root.querySelectorAll('[data-fly-open]').forEach((btn) => {
          (btn as HTMLButtonElement).onclick = () => {
            const idx = Number((btn as HTMLElement).dataset.flyOpen || 0);
            const lIdx = Number((btn as HTMLElement).dataset.flyLink || 0);
            const t = tasks[idx];
            const url = t?.links?.[lIdx] || t?.links?.[0];
            if (url) {
              visitedSigs.add(String(t.signature));
              openExternalSafeUrl(url);
              renderGate();
            }
          };
        });

        const openTgBtn = root.querySelector('#fly_open_tg_btn') as HTMLButtonElement | null;
        if (openTgBtn && botUrl) {
          openTgBtn.onclick = () => openExternalSafeUrl(botUrl);
        }

        const refreshBtn = root.querySelector('#fly_refresh_btn') as HTMLButtonElement | null;
        if (refreshBtn) {
          refreshBtn.onclick = () => {
            void refreshStatusInModal(false);
          };
        }

        const verifyBtn = root.querySelector('#fly_verify_btn') as HTMLButtonElement | null;
        if (verifyBtn) {
          verifyBtn.onclick = async () => {
            if (checking || refreshing) return;
            checking = true;
            statusMsg = '';
            renderGate();
            try {
              const vr = await api('/ads/flyero/verify', {
                sessionToken,
                tgInitData,
                tgUser,
                languageCode,
              });
              if (vr?.passed) {
                toast(vr.message || 'Проверка Flyer пройдена!');
                finish(vr.expiresAt);
                return;
              }
              if (Array.isArray(vr?.tasks) && vr.tasks.length) {
                tasks = vr.tasks;
              }
              statusMsg = vr?.message || 'Задания ещё не подтверждены. Выполните их и повторите проверку.';
            } catch (err: any) {
              const msg = String(err?.message || 'Ошибка проверки Flyer');
              if (/сессия.*истек/i.test(msg)) {
                checking = false;
                await refreshStatusInModal(true);
                return;
              }
              statusMsg = msg;
            } finally {
              checking = false;
              if (root.isConnected) renderGate();
            }
          };
        }
      };

      document.body.appendChild(root);
      renderGate();
    });
  })().finally(() => {
    flyeroActivePromise = null;
  });

  flyeroActivePromise = runner;
  return runner;
}

export async function runLinkniFlow(
  placement: 'sponsors' | 'predictions',
  opts?: { teamId?: string; onCredited?: (res: any) => void }
): Promise<any | null> {
  ensureExtStyles();
  const { api, e, toast, modal } = B();
  const wa = window.Telegram?.WebApp;
  const tgInitData = typeof wa?.initData === 'string' ? wa.initData : '';
  const tgUser = wa?.initDataUnsafe?.user || null;

  let startRes: any;
  try {
    startRes = await api('/ads/linkni/start', {
      placement,
      ...(opts?.teamId ? { teamId: opts.teamId } : {}),
      tgInitData,
      tgUser,
    });
  } catch (err: any) {
    toast(err?.message || 'Не удалось запустить задание Linkni', true);
    return null;
  }

  if (!startRes?.sessionToken || !startRes?.url) {
    toast('Сервер не вернул ссылку Linkni', true);
    return null;
  }

  return await new Promise((resolve) => {
    let settled = false;
    let openedOnce = false;
    let pollTimer: any = null;
    let pollCount = 0;
    let inFlightCheck = false;

    const cleanup = () => {
      if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
      document.removeEventListener('visibilitychange', onReturnToApp);
      window.removeEventListener('focus', onReturnToApp);
    };

    const html = `
      <div style="min-width:280px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">
          <div>
            <h3 style="margin:0 0 2px">Linkni — Партнёрское задание</h3>
            <div class="small muted">${placement === 'sponsors' ? 'Спонсорская программа клуба' : 'Пополнение монет для прогнозов'}</div>
          </div>
          <span class="adcab-badge info" style="font-size:13px;padding:4px 10px">${e(startRes.rewardText || '')}</span>
        </div>

        <div class="small" style="line-height:1.5;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-bottom:12px">
          <div><b>1.</b> Нажмите <b>«Открыть Linkni»</b> и подпишитесь на предложенных спонсоров в Telegram.</div>
          <div style="margin-top:4px"><b>2.</b> Вернитесь в приложение — награда начислится автоматически (либо нажмите <b>«Проверить подписку»</b>).</div>
          <div class="muted" style="margin-top:6px;font-size:11.5px">Код источника: <code>${e(startRes.subCode)}</code></div>
        </div>

        <div id="linkni_status_box" class="small muted" style="min-height:20px;margin-bottom:12px;padding:8px 10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0">
          Нажмите «Открыть Linkni», чтобы перейти к заданию.
        </div>

        <div style="display:flex;flex-direction:column;gap:8px">
          <button type="button" class="btn" id="linkni_open_btn" style="width:100%;min-height:44px;background:#1d4ed8">Открыть Linkni →</button>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn alt" id="linkni_check_btn" style="flex:1;min-height:40px">Проверить подписку</button>
            <button type="button" class="btn alt" id="linkni_close_btn" style="min-height:40px">Закрыть</button>
          </div>
        </div>
      </div>
    `;

    let closeModalRef: () => void = () => {};

    const doCheck = async (silentPending = false) => {
      if (settled || inFlightCheck) return;
      inFlightCheck = true;
      const box = document.getElementById('linkni_status_box');
      const chkBtn = document.getElementById('linkni_check_btn') as HTMLButtonElement | null;
      if (chkBtn && !silentPending) chkBtn.disabled = true;
      try {
        const chk = await api('/ads/linkni/check', {
          sessionToken: startRes.sessionToken,
          tgInitData,
          tgUser,
        });
        if (chk?.credited) {
          settled = true;
          cleanup();
          toast(chk.message || 'Награда Linkni начислена!');
          try { opts?.onCredited?.(chk); } catch {}
          closeModalRef();
          resolve(chk);
          return;
        }
        if (chk?.status === 'no_sponsors') {
          if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
          if (box) {
            box.style.background = '#fef3c7';
            box.style.color = '#92400e';
            box.style.borderColor = '#fde68a';
            box.textContent = chk.message || 'В Linkni сейчас нет доступных спонсоров для вас.';
          }
          return;
        }
        if (chk?.status === 'not_subscribed') {
          if (box) {
            box.style.background = '#fef2f2';
            box.style.color = '#991b1b';
            box.style.borderColor = '#fecaca';
            box.textContent = chk.message || 'Подписка ещё не завершена. Подпишитесь и проверьте снова.';
          }
          return;
        }
        if (!silentPending && box) {
          box.style.background = '#eff6ff';
          box.style.color = '#1e40af';
          box.style.borderColor = '#bfdbfe';
          box.textContent = chk?.message || 'Ожидаем подтверждение подписки от Linkni…';
        }
      } catch (err: any) {
        if (!silentPending && box) {
          box.style.background = '#fef2f2';
          box.style.color = '#991b1b';
          box.style.borderColor = '#fecaca';
          box.textContent = err?.message || 'Ошибка проверки Linkni';
        }
      } finally {
        inFlightCheck = false;
        if (chkBtn && document.body.contains(chkBtn)) chkBtn.disabled = false;
      }
    };

    const startPolling = () => {
      if (pollTimer || settled) return;
      pollTimer = setInterval(() => {
        if (settled || !document.getElementById('linkni_status_box')) {
          cleanup();
          return;
        }
        pollCount += 1;
        if (pollCount > 45) {
          clearInterval(pollTimer);
          pollTimer = null;
          return;
        }
        doCheck(true);
      }, 3000);
    };

    const onReturnToApp = () => {
      if (settled || !openedOnce) return;
      if (document.visibilityState === 'visible' || document.hasFocus()) {
        doCheck(true);
      }
    };

    modal(html, (el, close) => {
      closeModalRef = () => {
        cleanup();
        close();
      };

      const openBtn = el.querySelector('#linkni_open_btn') as HTMLButtonElement | null;
      const checkBtn = el.querySelector('#linkni_check_btn') as HTMLButtonElement | null;
      const closeBtn = el.querySelector('#linkni_close_btn') as HTMLButtonElement | null;
      const box = el.querySelector('#linkni_status_box') as HTMLElement | null;

      if (openBtn) {
        openBtn.onclick = () => {
          openedOnce = true;
          openExternalSafeUrl(startRes.url);
          if (box) {
            box.style.background = '#eff6ff';
            box.style.color = '#1e40af';
            box.style.borderColor = '#bfdbfe';
            box.textContent = 'Ссылка открыта. После подписки в Linkni вернитесь сюда — статус проверяется автоматически.';
          }
          startPolling();
        };
      }
      if (checkBtn) {
        checkBtn.onclick = () => doCheck(false);
      }
      if (closeBtn) {
        closeBtn.onclick = () => {
          if (!settled) {
            settled = true;
            cleanup();
            resolve(null);
          }
          close();
        };
      }

      document.addEventListener('visibilitychange', onReturnToApp);
      window.addEventListener('focus', onReturnToApp);

      const obs = new MutationObserver(() => {
        if (!document.body.contains(el)) {
          obs.disconnect();
          if (!settled) {
            settled = true;
            cleanup();
            resolve(null);
          }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    });
  });
}

// ─── Club Tab: Sponsors + RFS Bonus ───────────────────────────────────────────
let sponsorTimerHandle: any = null;

export function renderClubSponsorsTab(cb: HTMLElement, c: any, reloadClub: () => void) {
  const { api, e, toast, S, getClubTid } = B();
  const sp = c.sponsors;
  if (!sp) {
    cb.innerHTML = '<div class="panel">Данные спонсоров недоступны.</div>';
    return;
  }
  const curTid = getClubTid ? getClubTid() : '';
  const teamParam = curTid ? { teamId: curTid } : {};
  const pct = Math.min(100, Math.round((sp.totalViews / sp.totalRequired) * 100));

  const nowSp = Date.now();
  const sponsorCards = sp.sponsors
    .map((s: any) => {
      const isUnlimited = !!s.unlimited || Number(s.maxViews || 0) <= 0;
      const done = !isUnlimited && s.views >= s.maxViews;
      const cdTarget = Number(s.nextAvailableAt || 0);
      const inCd = !done && cdTarget > nowSp;
      const btnDisabled = done || inCd;
      const barPct = isUnlimited ? (s.views > 0 ? 100 : 0) : Math.min(100, Math.round((s.views / Math.max(1, s.maxViews)) * 100));
      return `
      <div class="panel" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;border-top:3px solid ${s.accentColor}">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px">
            <div>
              <div style="font:700 16px Unbounded,sans-serif">${e(s.name)}</div>
              <div class="small muted">${e(s.tagline)}</div>
            </div>
            <div style="font-variant-numeric:tabular-nums;font-weight:700;font-size:15px;color:#15803d;white-space:nowrap">+${fmtEuro(s.rewardEur)}</div>
          </div>
          <div class="small" style="margin-bottom:10px;line-height:1.4">${e(s.description)}</div>
          <div class="small muted" style="margin-bottom:10px;font-variant-numeric:tabular-nums">
            ${e(s.formatLabel)} · Одобрение 95/5 · Лимит: <b>${isUnlimited ? 'безлимит' : `${s.maxViews} / 24ч`}</b> · Блок: <code>${e(s.blockId)}</code>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:4px;font-variant-numeric:tabular-nums">
            <span>Показов Adsgram</span>
            <span>${isUnlimited ? `${s.views} (безлимит)` : `${s.views} / ${s.maxViews}`} · одобрено: ${s.approvedCount}${s.declinedCount ? `, отказ: ${s.declinedCount}` : ''}</span>
          </div>
          <div style="height:7px;background:var(--soft);border-radius:99px;overflow:hidden;margin-bottom:12px">
            <div style="height:100%;width:${barPct}%;background:${s.accentColor}"></div>
          </div>
          <button class="btn" data-sp-ask="${e(s.id)}" data-sp-block="${e(s.blockKey)}" data-sp-name="${e(s.name)}" ${btnDisabled ? 'disabled' : ''} style="width:100%;min-height:44px;font-variant-numeric:tabular-nums;${btnDisabled ? 'opacity:0.6' : ''}">
            ${done
              ? `Лимит Adsgram ${s.maxViews}/${s.maxViews}`
              : inCd
                ? `<span data-sp-cd="${cdTarget}">Перерыв ${fmtShortCooldown(cdTarget - nowSp)}</span>`
                : `Смотреть Adsgram (+${fmtEuro(s.rewardEur)})`}
          </button>
        </div>
      </div>`;
    })
    .join('');

  const rfsCdTarget = Number(sp.rfsNextAvailableAt || 0);
  const rfsInCd = sp.rfsUnlocked && sp.rfsExtraViews < sp.rfsMaxViews && rfsCdTarget > nowSp;
  const rfsDisabled = !sp.rfsUnlocked || sp.rfsExtraViews >= sp.rfsMaxViews || rfsInCd;
  const mgSp = sp.mgramSponsor || {
    id: 'mgram',
    name: 'MGRAM — Безлимитный спонсор',
    description: 'Отдельный блок рекламы MGRAM без суточных лимитов и ограничений по показам: +€1 000 в бюджет за каждый одобренный просмотр (одобрение 95/5, пауза 2 сек). Не тратит лимиты Adsgram и не идёт в прогресс РФС.',
    rewardEur: 1000,
    views: 0,
    approvedCount: 0,
    declinedCount: 0,
    configured: !!sp.mgram?.configured,
    enabled: sp.mgram?.enabled !== false,
  };

  cb.innerHTML = `
    <div class="panel">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">
        <div>
          <h2 style="margin:0 0 4px">Спонсорская программа клуба</h2>
          <div class="small muted">3 блока рекламы <b>Adsgram</b> со своими лимитами (по 10 показов на каждый за 24ч, одобрение 95/5) — суммарно ${sp.totalRequired} просмотров открывают бонус от РФС. Ниже также доступен отдельный безлимитный блок <b>⚡ MGRAM</b>.</div>
        </div>
        <div style="text-align:right;font-variant-numeric:tabular-nums">
          <div class="small muted">Общий сброс (24 часа)</div>
          <div id="sp_reset_timer" style="font:700 18px Unbounded,sans-serif;color:var(--deep)">${sp.resetAt ? fmtCountdown(sp.remainingMs) : 'Цикл не начат'}</div>
        </div>
      </div>

      <div style="background:var(--soft);border-radius:10px;padding:12px 14px;border:1px solid var(--line);margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px;font-variant-numeric:tabular-nums">
          <span>Прогресс Adsgram до бонуса РФС</span>
          <span>${sp.totalViews} / ${sp.totalRequired} реклам Adsgram · Заработано за сутки: ${fmtEuro(sp.earnedEurCycle + sp.rfsEarnedEur)}</span>
        </div>
        <div style="height:10px;background:#dce6de;border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:var(--green);transition:width 0.3s"></div>
        </div>
        <div class="small muted" style="margin-top:6px">
          Важно: если не успеть посмотреть ${sp.totalRequired} реклам Adsgram за 24 часа с момента первого просмотра, прогресс до бонуса РФС сбросится на 0/${sp.totalRequired}. Реклама MGRAM в этот счётчик не идёт.
        </div>
      </div>

      <div class="sp-cards-grid">${sponsorCards}</div>
    </div>

    <div class="panel" style="border:1.5px solid #6d28d9;background:linear-gradient(135deg,#f5f3ff 0%,#ffffff 100%)">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
        <div style="flex:1;min-width:240px">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <h3 style="margin:0;color:#4c1d95">⚡ ${e(mgSp.name)}</h3>
            <span class="adcab-badge" style="background:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd">Без ограничений</span>
            <span class="adcab-badge ok">+${fmtEuro(mgSp.rewardEur || 1000)}</span>
          </div>
          <div class="small" style="line-height:1.45;margin-bottom:6px">${e(mgSp.description)}</div>
          <div class="small muted" style="font-variant-numeric:tabular-nums">
            Показов MGRAM за сутки: <b>${Number(mgSp.views || 0)}</b> (без ограничений) · одобрено: <b>${Number(mgSp.approvedCount || 0)}</b>${mgSp.declinedCount ? `, отказ: ${mgSp.declinedCount}` : ''} · Пауза: 2 сек
          </div>
        </div>
        <button type="button" class="btn mgram-btn" id="sp_mgram_btn" data-mgram-btn="1" style="min-height:46px;min-width:240px;font-variant-numeric:tabular-nums">
          ⚡ Смотреть MGRAM (+${fmtEuro(mgSp.rewardEur || 1000)}) · без ограничений
        </button>
      </div>
    </div>

    ${sp.linkni && sp.linkni.enabled !== false ? (() => {
      const ln = sp.linkni;
      const lnDone = Number(ln.views || 0) >= Number(ln.maxViews || 10);
      const lnCdTarget = Number(ln.nextAvailableAt || 0);
      const lnInCd = !lnDone && lnCdTarget > nowSp;
      const lnDisabled = lnDone || lnInCd;
      const lnPct = Math.min(100, Math.round((Number(ln.views || 0) / Math.max(1, Number(ln.maxViews || 10))) * 100));
      return `
      <div class="panel" style="border:1.5px solid #2563eb;background:linear-gradient(135deg,#eff6ff 0%,#ffffff 100%)">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <div style="flex:1;min-width:240px">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
              <h3 style="margin:0;color:#1e3a8a">${e(ln.name)}</h3>
              <span class="adcab-badge info">+${fmtEuro(ln.rewardEur)}</span>
            </div>
            <div class="small" style="line-height:1.45;margin-bottom:8px">${e(ln.description)}</div>
            <div style="display:flex;align-items:center;gap:10px;max-width:340px">
              <div style="flex:1;height:7px;background:#dbeafe;border-radius:99px;overflow:hidden">
                <div style="height:100%;width:${lnPct}%;background:#2563eb"></div>
              </div>
              <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums">${ln.views}/${ln.maxViews} за 24ч</span>
            </div>
          </div>
          <button class="btn" id="sp_linkni_btn" ${lnDisabled ? 'disabled' : ''} style="min-height:46px;background:#1d4ed8;font-variant-numeric:tabular-nums;${lnDisabled ? 'opacity:0.55' : ''}">
            ${lnDone
              ? `Лимит ${ln.maxViews}/${ln.maxViews} выполнен`
              : lnInCd
                ? `<span data-sp-cd="${lnCdTarget}">Перерыв ${fmtShortCooldown(lnCdTarget - nowSp)}</span>`
                : `Выполнить в Linkni (+${fmtEuro(ln.rewardEur)})`}
          </button>
        </div>
      </div>`;
    })() : ''}

    <div class="panel" style="border:1.5px solid ${sp.rfsUnlocked ? '#15803d' : 'var(--line)'};background:${sp.rfsUnlocked ? '#f0fdf4' : 'var(--panel)'}">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
        <div style="flex:1;min-width:240px">
          <h3 style="margin:0 0 4px">Бонус от РФС — Премиум-финансирование</h3>
          <div class="small" style="line-height:1.45">
            ${sp.rfsUnlocked
              ? `Все ${sp.totalRequired} реклам Adsgram просмотрены! ${sp.rfsClaimed
                  ? `Бонус активирован. Каждая дополнительная реклама в этом блоке приносит +€1 000 в бюджет клуба (просмотрено: ${sp.rfsExtraViews}/${sp.rfsMaxViews}, заработано: ${fmtEuro(sp.rfsEarnedEur)}).`
                  : 'Нажмите кнопку и посмотрите 1 бонусную рекламу РФС, чтобы получить +€1 000 и открыть режим выплат по €1 000 за каждый следующий показ до 24-часового сброса!'}`
              : `Откроется после ${sp.totalRequired} просмотров рекламы Adsgram у спонсора (осталось ${Math.max(0, sp.totalRequired - sp.totalViews)}). После активации каждая дополнительная реклама приносит по €1 000 до конца 24-часового цикла.`}
          </div>
          <div class="small muted" style="margin-top:4px">Рекламный блок Adsgram: <code>${e(sp.rfsBlockId)}</code> · Перерыв между показами: 2 мин</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;min-width:220px">
          <button class="btn" id="sp_rfs_btn" ${rfsDisabled ? 'disabled' : ''} style="min-height:44px;font-variant-numeric:tabular-nums;${rfsDisabled ? 'opacity:0.55' : ''}">
            ${!sp.rfsUnlocked
              ? `Заблокировано (${sp.totalViews}/${sp.totalRequired})`
              : sp.rfsExtraViews >= sp.rfsMaxViews
                ? 'Лимит Adsgram 30/30 исчерпан'
                : rfsInCd
                  ? `<span data-sp-cd="${rfsCdTarget}">Перерыв ${fmtShortCooldown(rfsCdTarget - nowSp)}</span>`
                  : sp.rfsClaimed
                    ? 'Adsgram РФС (+€1 000)'
                    : 'Получить бонус от РФС (+€1 000)'}
          </button>
          <button type="button" class="btn mgram-btn" id="sp_rfs_mgram_btn" ${!sp.rfsUnlocked ? 'disabled data-mgram-locked="1"' : 'data-mgram-btn="1"'} style="min-height:40px;font-variant-numeric:tabular-nums;${!sp.rfsUnlocked ? 'opacity:0.55' : ''}">
            ${!sp.rfsUnlocked ? `⚡ MGRAM РФС (после ${sp.totalRequired}/${sp.totalRequired})` : '⚡ MGRAM РФС (+€1 000) · безлимит'}
          </button>
        </div>
      </div>
    </div>

    <div class="panel">
      <h3 style="margin:0 0 10px">История обращений к спонсорам и РФС</h3>
      ${sp.history.length
        ? `<div class="wrap"><table><thead><tr><th class="l">Источник</th><th class="l">Решение</th><th>Сумма</th><th class="l">Время</th></tr></thead><tbody>
          ${sp.history.map((h: any) => `
            <tr>
              <td class="l"><b>${e(h.sponsorName)}</b></td>
              <td class="l">${h.approved ? '<span style="color:#15803d;font-weight:600">Одобрено</span>' : '<span style="color:#b91c1c;font-weight:600">Отказ (5%)</span>'}</td>
              <td style="font-variant-numeric:tabular-nums">${h.approved ? `+${fmtEuro(h.amount)}` : '€0'}</td>
              <td class="l small muted">${new Date(h.date).toLocaleString('ru-RU')}</td>
            </tr>`).join('')}
        </tbody></table></div>`
        : '<div class="small muted">Обращений в этом цикле пока нет.</div>'}
    </div>
  `;

  if (sponsorTimerHandle) clearInterval(sponsorTimerHandle);
  const hasSpCd = !!cb.querySelector('[data-sp-cd]');
  if (sp.resetAt || hasSpCd) {
    sponsorTimerHandle = setInterval(() => {
      const el = document.getElementById('sp_reset_timer');
      if (!el) {
        clearInterval(sponsorTimerHandle);
        return;
      }
      const nowTick = Date.now();
      let needReload = false;
      if (sp.resetAt) {
        const left = sp.resetAt - nowTick;
        if (left > 0) el.textContent = fmtCountdown(left);
        else {
          el.textContent = 'Сброс…';
          needReload = true;
        }
      }
      cb.querySelectorAll('[data-sp-cd]').forEach((cdEl) => {
        const target = Number((cdEl as HTMLElement).dataset.spCd || 0);
        const rem = target - nowTick;
        if (rem > 0) {
          cdEl.textContent = `Перерыв ${fmtShortCooldown(rem)}`;
        } else {
          needReload = true;
        }
      });
      if (needReload) {
        clearInterval(sponsorTimerHandle);
        setTimeout(() => reloadClub(), 500);
      }
    }, 1000);
  }

  cb.querySelectorAll('[data-sp-ask]').forEach((btn) => {
    (btn as HTMLButtonElement).onclick = async () => {
      const bEl = btn as HTMLButtonElement;
      if (bEl.disabled) return;
      bEl.disabled = true;
      try {
        const sponsorId = bEl.dataset.spAsk!;
        const blockKey = bEl.dataset.spBlock!;
        const spName = bEl.dataset.spName!;
        const adRes = await runAdsgramBlock(
          blockKey,
          `Запрос к спонсору «${spName}»`,
          'После просмотра спонсор рассмотрит заявку (вероятность одобрения 95/5).',
          teamParam
        );
        if (!adRes) return;
        const res = await api('/club/sponsors/request', { ...teamParam, sponsorId, adProof: adRes.adProof });
        toast(res.message, !res.approved);
        reloadClub();
      } catch (err: any) {
        toast(err?.message || 'Ошибка обращения к спонсору', true);
      } finally {
        if (document.body.contains(bEl)) bEl.disabled = false;
      }
    };
  });

  const spMgramBtn = document.getElementById('sp_mgram_btn') as HTMLButtonElement | null;
  if (spMgramBtn) {
    spMgramBtn.onclick = async () => {
      if (spMgramBtn.disabled) return;
      spMgramBtn.disabled = true;
      spMgramBtn.dataset.busy = '1';
      try {
        const adRes = await runMgramBlock(
          'sponsor_mgram',
          'MGRAM · Спонсорская реклама',
          'Отдельный блок MGRAM без ограничений и лимитов (пауза 2 сек).',
          teamParam
        );
        if (!adRes) return;
        const res = await api('/club/sponsors/request', { ...teamParam, sponsorId: 'mgram', adProof: adRes.adProof });
        toast(res.message, !res.approved);
        reloadClub();
      } catch (err: any) {
        toast(err?.message || 'Ошибка обращения к спонсору через MGRAM', true);
      } finally {
        delete spMgramBtn.dataset.busy;
        if (document.body.contains(spMgramBtn)) spMgramBtn.disabled = false;
        startMgramCooldownTick();
      }
    };
  }

  const rfsBtn = document.getElementById('sp_rfs_btn') as HTMLButtonElement | null;
  if (rfsBtn && !rfsBtn.disabled) {
    rfsBtn.onclick = async () => {
      if (rfsBtn.disabled) return;
      rfsBtn.disabled = true;
      try {
        const adRes = await runAdsgramBlock(
          'rfs_bonus',
          'Бонус от РФС (+€1 000)',
          `Премиум-показ после выполнения ${sp.totalRequired}/${sp.totalRequired} реклам спонсоров.`,
          teamParam
        );
        if (!adRes) return;
        const res = await api('/club/sponsors/rfs-claim', { ...teamParam, adProof: adRes.adProof });
        toast(res.message);
        reloadClub();
      } catch (err: any) {
        toast(err?.message || 'Ошибка получения бонуса РФС', true);
      } finally {
        if (document.body.contains(rfsBtn)) rfsBtn.disabled = false;
      }
    };
  }

  const rfsMgBtn = document.getElementById('sp_rfs_mgram_btn') as HTMLButtonElement | null;
  if (rfsMgBtn && !rfsMgBtn.disabled) {
    rfsMgBtn.onclick = async () => {
      if (rfsMgBtn.disabled) return;
      rfsMgBtn.disabled = true;
      rfsMgBtn.dataset.busy = '1';
      try {
        const adRes = await runMgramBlock(
          'rfs_bonus',
          'MGRAM · Бонус от РФС (+€1 000)',
          'Безлимитное получение бонуса РФС через MGRAM (пауза 2 сек).',
          teamParam
        );
        if (!adRes) return;
        const res = await api('/club/sponsors/rfs-claim', { ...teamParam, adProof: adRes.adProof });
        toast(res.message);
        reloadClub();
      } catch (err: any) {
        toast(err?.message || 'Ошибка получения бонуса РФС через MGRAM', true);
      } finally {
        delete rfsMgBtn.dataset.busy;
        if (document.body.contains(rfsMgBtn)) rfsMgBtn.disabled = false;
        startMgramCooldownTick();
      }
    };
  }
  startMgramCooldownTick();

  const spLinkniBtn = document.getElementById('sp_linkni_btn') as HTMLButtonElement | null;
  if (spLinkniBtn && !spLinkniBtn.disabled) {
    spLinkniBtn.onclick = async () => {
      if (spLinkniBtn.disabled) return;
      spLinkniBtn.disabled = true;
      try {
        await runLinkniFlow('sponsors', {
          ...teamParam,
          onCredited: () => reloadClub(),
        });
      } finally {
        if (document.body.contains(spLinkniBtn)) spLinkniBtn.disabled = false;
      }
    };
  }
}

// ─── Predictions Page (#/predictions) ─────────────────────────────────────────
let PRED_SUBTAB: 'matches' | 'leagues' | 'history' = 'matches';
let SELECTED_STAKE = 1;
let PRED_COMP_FILTER = 'all';
let PRED_SEARCH = '';
let COUPON_EXPANDED = true;
const OPEN_MARKETS_FIXTURES = new Set<string>();
const FIXTURE_ACTIVE_GROUP = new Map<string, string>();
let CACHED_PRED_DATA: any = null;
let CACHED_PRED_AT = 0;
let PRED_FETCH_SEQ = 0;

interface CouponItem {
  key: string;
  fixtureId: string;
  matchLabel: string;
  market: string;
  marketTitle: string;
  pick: string;
  label: string;
  odd: number;
  stake: number;
  exactHome?: number;
  exactAway?: number;
}
let COUPON_ITEMS: CouponItem[] = [];

function fmtCoins(n: any): string {
  const num = Math.round(Number(n || 0) * 100) / 100;
  return Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, '');
}

function isFixtureBetLocked(f: any, nowMs = Date.now()): boolean {
  const closeAt = Number(f?.betCloseAt || 0);
  return closeAt > 0 && nowMs >= closeAt;
}

export async function renderPredictionsPage(app: HTMLElement, opts?: { forceReload?: boolean; silent?: boolean }) {
  ensureExtStyles();
  const { api, e } = B();
  const seq = ++PRED_FETCH_SEQ;

  if (CACHED_PRED_DATA && !opts?.forceReload) {
    renderPredictionsContent(app, CACHED_PRED_DATA);
    if (Date.now() - CACHED_PRED_AT > 15_000) {
      api('/predictions').then((fresh) => {
        if (seq !== PRED_FETCH_SEQ || !document.body.contains(app)) return;
        CACHED_PRED_DATA = fresh;
        CACHED_PRED_AT = Date.now();
        if (PRED_SUBTAB !== 'matches' || !COUPON_ITEMS.length) {
          renderPredictionsContent(app, fresh);
        }
      }).catch(() => {});
    }
    return;
  }

  if (!CACHED_PRED_DATA && !opts?.silent) {
    app.innerHTML = '<div class="panel">Загрузка линии прогнозов…</div>';
  }
  try {
    const fresh = await api('/predictions');
    if (seq !== PRED_FETCH_SEQ) return;
    CACHED_PRED_DATA = fresh;
    CACHED_PRED_AT = Date.now();
    renderPredictionsContent(app, fresh);
  } catch (err: any) {
    if (seq !== PRED_FETCH_SEQ) return;
    if (!CACHED_PRED_DATA) {
      app.innerHTML = `<div class="panel warn">${e(err?.message || 'Ошибка загрузки прогнозов')}</div>`;
    }
  }
}

function renderPredictionsContent(app: HTMLElement, data: any) {
  ensureExtStyles();
  const { api, e, toast } = B();

  const wallet = data.wallet;
  const prof = data.profile || {};
  const tgMeta = getTgUserMeta();
  const viewerName = tgMeta.name || prof.displayName || '';
  const viewerPhoto = tgMeta.photo || prof.photoUrl || '';

  // Map fixtureId -> list of placed predictions, and placed key set for O(1) lookup
  const myPredsByFixture = new Map<string, any[]>();
  const placedByKey = new Map<string, any>();
  for (const p of data.myPredictions || []) {
    if (!myPredsByFixture.has(p.fixtureId)) myPredsByFixture.set(p.fixtureId, []);
    myPredsByFixture.get(p.fixtureId)!.push(p);
    const mk = p.market || 'outcome';
    const key = mk === 'exact_score'
      ? `${p.fixtureId}|${mk}|${p.exactHome}:${p.exactAway}`
      : `${p.fixtureId}|${mk}|${p.pick}`;
    placedByKey.set(key, p);
  }

  // Prune coupon items for fixtures no longer open, locked (<=2 min to kickoff), or already placed
  const nowRender = Date.now();
  const openFixSet = new Set<string>(
    (data.fixtures || []).filter((f: any) => !isFixtureBetLocked(f, nowRender)).map((f: any) => f.id)
  );
  COUPON_ITEMS = COUPON_ITEMS.filter((it) => openFixSet.has(it.fixtureId) && !placedByKey.has(it.key));

  const couponKeySet = new Set<string>(COUPON_ITEMS.map((it) => it.key));

  const renderOddBtn = (
    fid: string,
    matchLabel: string,
    marketId: string,
    marketTitle: string,
    shortLbl: string,
    odd: number,
    pick: string,
    fullLabel: string,
    isBetClosed = false
  ) => {
    const itemKey = `${fid}|${marketId}|${pick}`;
    const placed = placedByKey.get(itemKey);
    const inCoupon = couponKeySet.has(itemKey);
    const isDisabled = !!placed || isBetClosed;
    const titleAttr = placed
      ? 'title="Ставка уже принята"'
      : isBetClosed
        ? 'title="Приём ставок завершается за 2 минуты до матча"'
        : '';
    return `
      <button type="button"
        class="pred-odd-btn ${placed ? 'betted' : inCoupon ? 'on' : ''}"
        ${isDisabled ? `disabled ${titleAttr}` : ''}
        data-sel-bet="${e(fid)}"
        data-match-label="${e(matchLabel)}"
        data-market="${e(marketId)}"
        data-market-title="${e(marketTitle)}"
        data-pick="${e(pick)}"
        data-label="${e(fullLabel)}"
        data-odd="${odd}">
        <span class="pred-odd-k">${placed ? `✓ ${fmtCoins(placed.stake)}м · ` : ''}${e(shortLbl)}</span>
        <span class="pred-odd-v">${Number(odd).toFixed(2)}</span>
      </button>`;
  };

  const renderMarketBlock = (f: any, m: any, matchLabel: string, isBetClosed = false) => {
    if (!m || !Array.isArray(m.options) || !m.options.length) return '';
    const colsClass = m.options.length === 2
      ? 'pred-line-2'
      : (m.id === 'combo_w_total' || m.id === 'combo_w_btts' || m.id === 'ht_ft')
        ? 'pred-line-4'
        : 'pred-line-3';
    return `
      <div>
        <div class="pred-sec-lbl">
          <span>${e(m.title)}</span>
          <span style="font-weight:400;font-size:11px;color:#7a9183">${e(m.subtitle || '')}</span>
        </div>
        <div class="${colsClass}">
          ${m.options.map((o: any) =>
            renderOddBtn(f.id, matchLabel, m.id, m.title, o.shortLabel, o.odd, o.pick, o.label, isBetClosed)
          ).join('')}
        </div>
      </div>`;
  };

  const renderMatchesTab = () => {
    const allFx: any[] = data.fixtures || [];
    if (!allFx.length) {
      return '<div class="panel"><div class="empty">На данный момент нет открытых матчей для прогноза. Как только появятся новые туры РПЛ, Кубка или товарищеские матчи — они появятся здесь.</div></div>';
    }

    const q = PRED_SEARCH.trim().toLowerCase();
    const filtered = allFx.filter((f) => {
      if (PRED_COMP_FILTER !== 'all' && f.comp !== PRED_COMP_FILTER) return false;
      if (q) {
        const txt = `${f.homeName} ${f.awayName} ${f.label} ${f.compName}`.toLowerCase();
        if (!txt.includes(q)) return false;
      }
      return true;
    });

    const compCounts: Record<string, number> = { all: allFx.length };
    for (const f of allFx) compCounts[f.comp] = (compCounts[f.comp] || 0) + 1;
    const compPills = [
      { id: 'all', name: 'Все' },
      { id: 'rpl', name: 'РПЛ' },
      { id: 'cup', name: 'Кубок' },
      { id: 'supercup', name: 'Суперкубок' },
      { id: 'friendly_match', name: 'Товарищ.' },
    ].filter((cp) => cp.id === 'all' || (compCounts[cp.id] || 0) > 0);

    return `
      <div class="pred-filter-row">
        <div class="pred-comp-pills">
          ${compPills.map((cp) => `
            <button type="button" class="pred-comp-pill ${PRED_COMP_FILTER === cp.id ? 'on' : ''}" data-pred-comp="${e(cp.id)}">${e(cp.name)} (${compCounts[cp.id] || 0})</button>
          `).join('')}
        </div>
        <input id="pred_search_inp" class="pred-search-input" type="search" placeholder="Поиск команды…" value="${e(PRED_SEARCH)}">
      </div>

      ${!filtered.length
        ? '<div class="panel"><div class="empty">По выбранному фильтру матчей не найдено.</div></div>'
        : `<div class="pred-grid" style="${COUPON_ITEMS.length ? 'padding-bottom:130px' : ''}">
        ${filtered.map((f: any) => {
          const matchLabel = `${f.homeName} — ${f.awayName}`;
          const placedList = myPredsByFixture.get(f.id) || [];
          const fxMarkets: any[] = Array.isArray(f.markets) && f.markets.length ? f.markets : (data.markets || []);
          const byId = new Map<string, any>(fxMarkets.map((m) => [m.id, m]));

          const mOutcome = byId.get('outcome');
          const mDouble = byId.get('double_chance');
          const mHcp0 = byId.get('hcp_0');
          const mTotal25 = byId.get('total_goals');
          const mBtts = byId.get('btts');

          const quickScores: Array<{ h: number; a: number; score: string; odd: number }> = f.quickScores || [];
          const isExtraOpen = OPEN_MARKETS_FIXTURES.has(f.id);
          const activeGroup = FIXTURE_ACTIVE_GROUP.get(f.id) || 'main';
          const probs = f.probs || { p1: 36, pX: 28, p2: 36 };
          const totalOutcomesCount = fxMarkets.reduce((s, m) => s + (m.id === 'exact_score' || m.id === 'specials' ? 0 : (m.options?.length || 0)), 0) + quickScores.length;

          const groupTabs = [
            { id: 'main', label: 'Форы и Тоталы' },
            { id: 'goals', label: 'ИТ и Комбо' },
            { id: 'halves', label: 'Таймы' },
            { id: 'stats', label: 'Статистика и События' },
            { id: 'exact', label: 'Точный счёт' },
          ];

          const groupMarkets = fxMarkets.filter((m) =>
            m.group === activeGroup &&
            m.id !== 'exact_score' &&
            m.id !== 'specials' &&
            !(activeGroup === 'main' && (m.id === 'outcome' || m.id === 'double_chance' || m.id === 'total_goals' || m.id === 'btts'))
          );

          const customH = Math.max(0, Math.min(15, Number((document.getElementById(`es_h_${f.id}`) as HTMLInputElement)?.value ?? 1)));
          const customA = Math.max(0, Math.min(15, Number((document.getElementById(`es_a_${f.id}`) as HTMLInputElement)?.value ?? 1)));
          const customOdd = f.exactMatrix?.[customH]?.[customA] ?? Math.min(3.0, Math.round((1.5 + Math.min(1.5, Math.max(0, customH + customA - 4) * 0.18)) * 100) / 100);
          const betCloseAt = Number(f.betCloseAt || 0);
          const nowFx = Date.now();
          const isBetClosed = betCloseAt > 0 && nowFx >= betCloseAt;
          const remCloseMs = betCloseAt > nowFx ? betCloseAt - nowFx : 0;
          const closeBadgeHtml = isBetClosed
            ? '<span style="color:#b91c1c;font-weight:700">Приём закрыт (за 2 мин)</span>'
            : (remCloseMs > 0 && remCloseMs <= 60 * 60 * 1000)
              ? `<span style="color:#b45309;font-weight:600" data-fx-lock="${betCloseAt}">⏳ Приём ещё ${fmtShortCooldown(remCloseMs)}</span>`
              : `<span>${e(f.date)} · ${e(f.time)}</span>`;

          const isMot = !!f.isMatchOfTheTour;
          return `
          <div class="pred-card${isMot ? ' pred-card-mot' : ''}" data-fx-card="${e(f.id)}" style="${isBetClosed ? 'opacity:0.72' : ''}">
            ${isMot ? `
              <div class="pred-mot-bar">
                <span>⭐ МАТЧ ТУРА${f.matchOfTheTourReason ? ` · ${e(f.matchOfTheTourReason)}` : ''}</span>
                <span>+2 бонус-очка за заход</span>
              </div>
            ` : ''}
            <div class="pred-card-head">
              <span><b>${e(f.compName)}</b> · ${e(f.label)}</span>
              ${closeBadgeHtml}
            </div>

            <div class="pred-teams">
              <div class="pred-team">
                ${f.homeLogo ? `<img src="${e(f.homeLogo)}" alt="" class="pred-team-logo">` : ''}
                <span class="pred-team-name">${e(f.homeName)}</span>
              </div>
              <span class="pred-vs">vs</span>
              <div class="pred-team away">
                <span class="pred-team-name">${e(f.awayName)}</span>
                ${f.awayLogo ? `<img src="${e(f.awayLogo)}" alt="" class="pred-team-logo">` : ''}
              </div>
            </div>

            <div class="pred-prob-wrap">
              <div class="pred-prob-bar" title="Оценка шансов линии">
                <div class="pred-prob-1" style="width:${probs.p1}%"></div>
                <div class="pred-prob-x" style="width:${probs.pX}%"></div>
                <div class="pred-prob-2" style="width:${probs.p2}%"></div>
              </div>
              <div class="pred-prob-meta">
                <span>Шансы: П1 ${Math.round(probs.p1)}% · Х ${Math.round(probs.pX)}% · П2 ${Math.round(probs.p2)}%</span>
                <span>xG: ${Number(f.expectedGoals?.home || 1.2).toFixed(2)} – ${Number(f.expectedGoals?.away || 1.1).toFixed(2)}${f.refereeName ? ` · Судья: ${e(f.refereeName)}` : ''}</span>
              </div>
            </div>

            ${mOutcome ? `
              <div>
                <div class="pred-sec-lbl"><span>Основной исход (1 Х 2)</span></div>
                <div class="pred-line-3">
                  ${mOutcome.options.map((o: any) =>
                    renderOddBtn(f.id, matchLabel, 'outcome', 'Исход матча', o.shortLabel, o.odd, o.pick, o.label, isBetClosed)
                  ).join('')}
                </div>
              </div>` : ''}

            ${mDouble ? `
              <div>
                <div class="pred-sec-lbl"><span>Двойной шанс</span></div>
                <div class="pred-line-3">
                  ${mDouble.options.map((o: any) =>
                    renderOddBtn(f.id, matchLabel, 'double_chance', 'Двойной шанс', o.shortLabel, o.odd, o.pick, o.label, isBetClosed)
                  ).join('')}
                </div>
              </div>` : ''}

            <div class="pred-quick-split">
              ${mTotal25 ? `
                <div>
                  <div class="pred-sec-lbl"><span>Тотал 2.5</span></div>
                  <div class="pred-line-2">
                    ${mTotal25.options.map((o: any) =>
                      renderOddBtn(f.id, matchLabel, 'total_goals', 'Тотал 2.5', o.shortLabel, o.odd, o.pick, o.label, isBetClosed)
                    ).join('')}
                  </div>
                </div>` : ''}
              ${mBtts ? `
                <div>
                  <div class="pred-sec-lbl"><span>Обе забьют</span></div>
                  <div class="pred-line-2">
                    ${mBtts.options.map((o: any) =>
                      renderOddBtn(f.id, matchLabel, 'btts', 'Обе забьют', o.shortLabel === 'ОЗ Да' ? 'Да' : 'Нет', o.odd, o.pick, o.label, isBetClosed)
                    ).join('')}
                  </div>
                </div>` : ''}
            </div>

            ${mHcp0 ? `
              <div>
                <div class="pred-sec-lbl"><span>Фора (0) · возврат при ничьей</span></div>
                <div class="pred-line-2">
                  ${mHcp0.options.map((o: any) =>
                    renderOddBtn(f.id, matchLabel, 'hcp_0', 'Фора (0)', o.shortLabel, o.odd, o.pick, o.label, isBetClosed)
                  ).join('')}
                </div>
              </div>` : ''}

            <button type="button" class="pred-more-btn" data-toggle-mk="${e(f.id)}">
              <span>Вся роспись БК (${totalOutcomesCount} пунктов: Форы, Тоталы, ИТ, Таймы, ЖК, Угловые, Счёт)</span>
              <span>${isExtraOpen ? 'Скрыть ▲' : 'Открыть ▼'}</span>
            </button>

            ${isExtraOpen ? `
              <div class="pred-more-panel">
                <div class="pred-mkt-tabs">
                  ${groupTabs.map((gt) => `
                    <button type="button" class="pred-mkt-tab ${activeGroup === gt.id ? 'on' : ''}" data-fx-group="${e(f.id)}" data-group="${e(gt.id)}">${e(gt.label)}</button>
                  `).join('')}
                </div>

                ${activeGroup !== 'exact'
                  ? groupMarkets.map((m) => renderMarketBlock(f, m, matchLabel, isBetClosed)).join('')
                  : `<div>
                      <div class="pred-sec-lbl">
                        <span>Популярные счета</span>
                        <span style="font-weight:400;font-size:11px;color:#7a9183">Можно выбрать несколько вариантов</span>
                      </div>
                      <div class="pred-es-grid">
                        ${quickScores.map((qs) => {
                          const k = `${f.id}|exact_score|${qs.h}:${qs.a}`;
                          const placed = placedByKey.get(k);
                          const inCoupon = couponKeySet.has(k);
                          return `
                            <button type="button"
                              class="pred-odd-btn ${placed ? 'betted' : inCoupon ? 'on' : ''}"
                              ${(placed || isBetClosed) ? 'disabled' : ''}
                              data-es-pick="${e(f.id)}"
                              data-match-label="${e(matchLabel)}"
                              data-eh="${qs.h}"
                              data-ea="${qs.a}"
                              data-odd="${qs.odd}">
                              <span class="pred-odd-k">${placed ? '✓ ' : ''}${qs.score}</span>
                              <span class="pred-odd-v">${Number(qs.odd).toFixed(2)}</span>
                            </button>`;
                        }).join('')}
                      </div>
                      <div class="pred-es-custom">
                        <span class="small muted">Свой счёт:</span>
                        <input id="es_h_${e(f.id)}" class="pred-inline-input" type="number" min="0" max="15" value="${customH}" data-es-inp="${e(f.id)}" ${isBetClosed ? 'disabled' : ''}>
                        <b>:</b>
                        <input id="es_a_${e(f.id)}" class="pred-inline-input" type="number" min="0" max="15" value="${customA}" data-es-inp="${e(f.id)}" ${isBetClosed ? 'disabled' : ''}>
                        <button type="button" class="btn alt sm" data-es-custom="${e(f.id)}" data-match-label="${e(matchLabel)}" style="min-height:36px" ${isBetClosed ? 'disabled' : ''}>
                          В купон (<span id="es_odd_lbl_${e(f.id)}">×${Number(customOdd).toFixed(2)}</span>)
                        </button>
                      </div>
                    </div>`}
              </div>` : ''}

            ${placedList.length ? `
              <div class="pred-active-bets">
                <div class="small muted" style="font-weight:600;margin-bottom:2px">Ваши ставки на матч (${placedList.length}):</div>
                ${placedList.map((pr: any) => `
                  <div class="pred-active-row">
                    <span>✓ ${e(pr.pickLabel)}${pr.market === 'outcome' && pr.exactHome !== null && pr.exactAway !== null ? ` (бонус ${pr.exactHome}:${pr.exactAway})` : ''}</span>
                    <span><b>×${Number(pr.odd || 1.35).toFixed(2)}</b> · ${fmtCoins(pr.stake)} мон.</span>
                  </div>
                `).join('')}
              </div>` : ''}
          </div>`;
        }).join('')}
      </div>`}
    `;
  };

  const renderLeaguesTab = () => {
    const baseBoard: any[] = Array.isArray(data.leaderboard) ? data.leaderboard : [];

    const byCorrect = [...baseBoard].sort(
      (a, b) =>
        b.correct - a.correct ||
        b.points - a.points ||
        b.kpd - a.kpd ||
        a.wrong - b.wrong ||
        String(a.displayName || '').localeCompare(String(b.displayName || ''), 'ru')
    );

    const byWrong = [...baseBoard].sort(
      (a, b) =>
        b.wrong - a.wrong ||
        b.total - a.total ||
        a.correct - b.correct ||
        String(a.displayName || '').localeCompare(String(b.displayName || ''), 'ru')
    );

    const byKpd = [...baseBoard].sort(
      (a, b) =>
        b.kpd - a.kpd ||
        b.correct - a.correct ||
        b.total - a.total ||
        b.points - a.points ||
        String(a.displayName || '').localeCompare(String(b.displayName || ''), 'ru')
    );

    const byPoints = [...baseBoard].sort(
      (a, b) =>
        b.points - a.points ||
        b.correct - a.correct ||
        b.kpd - a.kpd ||
        a.wrong - b.wrong ||
        String(a.displayName || '').localeCompare(String(b.displayName || ''), 'ru')
    );

    const renderBoardCard = (
      title: string,
      subtitle: string,
      rows: any[],
      focusCol: 'correct' | 'wrong' | 'kpd' | 'points'
    ) => {
      const colLabel = focusCol === 'correct'
        ? 'Угадал'
        : focusCol === 'wrong'
          ? 'Не угадал'
          : focusCol === 'kpd'
            ? 'КПД'
            : 'Очки';
      return `
      <div class="panel" style="margin-bottom:0">
        <div style="margin-bottom:10px">
          <h3 style="margin:0 0 3px">${e(title)}</h3>
          <div class="small muted">${e(subtitle)}</div>
        </div>
        <div class="wrap">
          <table class="idx-table">
            <thead>
              <tr>
                <th>#</th>
                <th class="l">Участник</th>
                <th>${colLabel}</th>
              </tr>
            </thead>
            <tbody style="font-variant-numeric:tabular-nums">
              ${rows.map((r: any, idx: number) => {
                const rank = idx + 1;
                const isMe = r.actorKey === data.actorKey || (Array.isArray(r.aliasActorKeys) && r.aliasActorKeys.includes(data.actorKey));
                const subBits: string[] = [];
                if (r.teamName) {
                  subBits.push(
                    `<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle">${
                      r.teamLogo
                        ? `<img src="${e(r.teamLogo)}" alt="" style="width:14px;height:14px;object-fit:contain;flex-shrink:0;border-radius:2px">`
                        : ''
                    }<span>${e(r.teamName)}</span></span>`
                  );
                }
                if (r.telegramUsername) {
                  subBits.push(`<span>@${e(r.telegramUsername)}</span>`);
                }
                const subHtml = subBits.length
                  ? subBits.join('<span style="opacity:0.55">·</span>')
                  : '<span>Участник</span>';
                const initialChar = e((String(r.displayName || 'У').replace(/^@/, '') || 'У').slice(0, 1).toUpperCase());
                const avatarHtml = r.photoUrl
                  ? `<img src="${e(r.photoUrl)}" alt="" referrerpolicy="no-referrer" style="width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;border:1px solid var(--line)" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex'"><div style="width:32px;height:32px;border-radius:50%;background:var(--deep);color:#fff;display:none;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">${initialChar}</div>`
                  : `<div style="width:32px;height:32px;border-radius:50%;background:var(--deep);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">${initialChar}</div>`;
                const valHtml = focusCol === 'correct'
                  ? `<td style="color:#15803d;font-weight:700">${r.correct}</td>`
                  : focusCol === 'wrong'
                    ? `<td style="color:#b91c1c;font-weight:700">${r.wrong}</td>`
                    : focusCol === 'kpd'
                      ? `<td style="color:#0369a1;font-weight:700">${r.kpd}%</td>`
                      : `<td style="color:#0d2f21;font-weight:800">${r.points}</td>`;
                return `
                <tr style="${isMe ? 'background:#f0fdf4;' : ''}">
                  <td><b>${rank <= 3 ? (rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉') : rank}</b></td>
                  <td class="l">
                    <div style="display:flex;align-items:center;gap:9px">
                      ${avatarHtml}
                      <div style="min-width:0">
                        <div style="font-weight:600;line-height:1.25">${e(r.displayName)}${isMe ? ' (вы)' : ''}${r.cups > 0 ? ` <span title="Кубок победителя Лиги прогнозов" style="margin-left:4px">🏆${r.cups > 1 ? '×' + r.cups : ''}</span>` : ''}</div>
                        <div class="small muted" style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-top:2px;line-height:1.2">${subHtml}</div>
                      </div>
                    </div>
                  </td>
                  ${valHtml}
                </tr>`;
              }).join('') || '<tr><td colspan="3" class="empty">Участников пока нет</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;
    };

    return `
      <div class="grid g2" style="gap:14px">
        ${renderBoardCard('Лучшие по угадыванию', 'Больше всего верных прогнозов', byCorrect, 'correct')}
        ${renderBoardCard('Лучшие по не угадыванию', 'Больше всего неугаданных прогнозов', byWrong, 'wrong')}
        ${renderBoardCard('Лучшие по КПД', 'Наивысший процент точных ставок', byKpd, 'kpd')}
        ${renderBoardCard('Лучшие по очкам', 'Максимум набранных очков в сезоне', byPoints, 'points')}
      </div>
    `;
  };

  const renderHistoryTab = () => `
    <div class="panel">
      <h3 style="margin:0 0 10px">Мои ставки и прогнозы (${(data.myPredictions || []).length})</h3>
      ${(data.myPredictions || []).length
        ? `<div class="wrap"><table><thead><tr><th class="l">Матч</th><th class="l">Событие и выбор</th><th>Коэф.</th><th>Ставка</th><th class="l">Результат</th><th>Начисление</th></tr></thead><tbody style="font-variant-numeric:tabular-nums">
          ${data.myPredictions.map((p: any) => `
            <tr>
              <td class="l"><b>${e(p.homeName)} — ${e(p.awayName)}</b><div class="small muted">${e(p.label)} · ${e(p.date)}</div></td>
              <td class="l">
                <div style="font-weight:600">${e(p.pickLabel || p.pick)}${p.market === 'outcome' && p.exactHome !== null && p.exactAway !== null ? ` (бонус ${p.exactHome}:${p.exactAway})` : ''}</div>
                <div class="small muted">${e(p.marketTitle || 'Исход матча')}</div>
              </td>
              <td><b>×${Number(p.odd || 1.35).toFixed(2)}</b></td>
              <td>${fmtCoins(p.stake)} мон.</td>
              <td class="l">${
                p.status === 'won'
                  ? `<span style="color:#15803d;font-weight:700">Зашёл (${e(p.statSummary || p.actualScore || '')})</span>`
                  : p.status === 'lost'
                    ? `<span style="color:#b91c1c">Не зашёл (${e(p.statSummary || p.actualScore || '')})</span>`
                    : p.status === 'void'
                      ? `<span style="color:#b45309;font-weight:600">Возврат (${e(p.actualScore || 'нет статистики')})</span>`
                      : '<span class="muted">Ожидание матча</span>'
              }</td>
              <td>${
                p.status === 'won'
                  ? `+${p.pointsAwarded} очк.${p.motBonusAwarded > 0 ? ` <span class="small" style="color:#b45309;font-weight:700">(+${p.motBonusAwarded} Матч тура)</span>` : ''} / +${fmtCoins(p.coinsWon)} мон.`
                  : p.status === 'void'
                    ? `+${fmtCoins(p.coinsWon)} мон.`
                    : '—'
              }</td>
            </tr>`).join('')}
        </tbody></table></div>`
        : '<div class="empty">Вы ещё не делали ставок в этом сезоне.</div>'}
    </div>
  `;

  const renderCouponHtml = () => {
    if (!COUPON_ITEMS.length || PRED_SUBTAB !== 'matches') return '';
    const totalStake = COUPON_ITEMS.reduce((s, it) => s + Math.max(1, Number(it.stake || 1)), 0);
    const totalReturn = COUPON_ITEMS.reduce((s, it) => s + Math.max(1, Number(it.stake || 1)) * Number(it.odd || 1), 0);
    const notEnough = totalStake > Number(wallet.coins || 0);

    return `
      <div class="pred-coupon-dock" id="pred_coupon_dock">
        <div class="pred-coupon-head" id="pred_coupon_toggle">
          <div>
            <div style="font-weight:700;font-size:14px">Купон ставок (${COUPON_ITEMS.length} ${COUPON_ITEMS.length === 1 ? 'пункт' : COUPON_ITEMS.length < 5 ? 'пункта' : 'пунктов'})</div>
            <div style="font-size:11.5px;color:#b8d4c2;font-variant-numeric:tabular-nums">
              К оплате: <b>${fmtCoins(totalStake)} мон.</b> · Макс. выплата: <b style="color:#f0c419">${fmtCoins(totalReturn)} мон.</b>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:12px;color:#cde2d4">${COUPON_EXPANDED ? 'Свернуть ▼' : 'Открыть ▲'}</span>
          </div>
        </div>
        ${COUPON_EXPANDED ? `
          <div class="pred-coupon-body">
            <div class="pred-coupon-presets">
              <span>На все пункты:</span>
              ${[1, 2, 3, 5, 10].map((v) => `<button type="button" data-cp-all="${v}">${v} м.</button>`).join('')}
              <button type="button" id="pred_cp_clear" style="margin-left:auto;border-color:rgba(255,140,140,0.4);color:#fecaca">Очистить</button>
            </div>
            ${COUPON_ITEMS.map((it, idx) => {
              const winCoins = Math.round(it.stake * it.odd * 100) / 100;
              const pts = Math.max(1, Math.round(it.stake * it.odd * 1.5));
              return `
                <div class="pred-coupon-item">
                  <div class="pred-coupon-item-top">
                    <div style="min-width:0;flex:1">
                      <div style="font-size:11px;color:#b8d4c2">${e(it.matchLabel)} · ${e(it.marketTitle)}</div>
                      <div style="font-weight:700;font-size:13px;margin-top:1px">${e(it.label)} <span style="color:#f0c419">×${Number(it.odd).toFixed(2)}</span></div>
                    </div>
                    <button type="button" data-cp-del="${idx}" title="Убрать пункт" style="background:none;border:0;color:#d1ded5;font-size:17px;line-height:1;cursor:pointer;padding:2px 4px">×</button>
                  </div>
                  <div class="pred-coupon-stake-row">
                    <div class="pred-coupon-qty">
                      <button type="button" data-cp-step="${idx}" data-delta="-1">−</button>
                      <input type="number" min="1" max="500" value="${it.stake}" data-cp-input="${idx}">
                      <button type="button" data-cp-step="${idx}" data-delta="1">+</button>
                      ${[2, 5, 10].map((q) => `<button type="button" data-cp-set="${idx}" data-val="${q}">${q}</button>`).join('')}
                    </div>
                    <div style="font-size:12px;color:#d6e9dd;text-align:right">
                      Выплата: <b style="color:#f0c419">${fmtCoins(winCoins)} м.</b> <span style="opacity:0.75">(+${pts} очк.)</span>
                    </div>
                  </div>
                </div>`;
            }).join('')}
          </div>
          <div class="pred-coupon-foot">
            ${notEnough
              ? `<div style="font-size:12px;color:#fecaca">Не хватает монет: нужно ${fmtCoins(totalStake)}, на балансе ${fmtCoins(wallet.coins)}. Уменьшите ставки или посмотрите рекламу выше.</div>`
              : ''}
            <div id="pred_cp_status" style="display:none;font-size:12px;color:#fecaca;line-height:1.35"></div>
            <button type="button" class="pred-slip-cta" id="pred_cp_submit" style="width:100%;min-height:42px;font-size:13.5px;${notEnough ? 'opacity:0.55;cursor:not-allowed' : ''}" ${notEnough ? 'disabled' : ''}>
              ${COUPON_ITEMS.length === 1
                ? `Поставить за ${fmtCoins(totalStake)} мон.`
                : `Поставить ${COUPON_ITEMS.length} ставок за ${fmtCoins(totalStake)} мон.`}
            </button>
          </div>` : ''}
      </div>`;
  };

  app.innerHTML = `
    <div class="pred-hero">
      <div style="min-width:220px;flex:1">
        <h1 class="pred-hero-title">Прогноз на тур</h1>
        <div class="pred-hero-sub">
          Сезон ${e(data.season)} · Призы Топ-3: 1 место — €1 250 000 + 10 мон. + 🏆 Кубок победителя · 2 место — €500 000 + 5 мон. · 3 место — €250 000 + 3 мон.
        </div>
      </div>
      <div class="pred-hero-right">
        ${viewerName ? `
          <div class="pred-tg-user">
            ${viewerPhoto ? `<img src="${e(viewerPhoto)}" alt="" referrerpolicy="no-referrer" class="pred-tg-ava" onerror="this.style.display='none'">` : ''}
            <div>
              <div style="font-weight:600">${e(viewerName)}</div>
              <div style="font-size:11px;color:#b8d4c2">Отображается в лиге</div>
            </div>
          </div>` : ''}
        <div class="pred-wallet">
          <div class="pred-wallet-lbl">Ваш баланс</div>
          <div class="pred-wallet-val">${fmtCoins(wallet.coins)} мон.</div>
        </div>
      </div>
    </div>

    <div class="pred-ads-panel">
      <div class="pred-ads-head">
        <div class="pred-ads-title-wrap">
          <span class="pred-ads-title-ico" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9.5"/>
              <polygon points="12,7.5 16,10.4 14.5,15 9.5,15 8,10.4"/>
              <line x1="12" y1="2.5" x2="12" y2="7.5"/>
              <line x1="21" y1="9.2" x2="16" y2="10.4"/>
              <line x1="17.8" y1="19.5" x2="14.5" y2="15"/>
              <line x1="6.2" y1="19.5" x2="9.5" y2="15"/>
              <line x1="3" y1="9.2" x2="8" y2="10.4"/>
            </svg>
          </span>
          <div>
            <div class="pred-ads-title">Игровая касса прогнозов</div>
            <div class="pred-ads-sub">5 монет на старте · Каждая ставка оплачивается монетами · Пополняйте баланс через 3 блока Adsgram, отдельный безлимитный ⚡ MGRAM и Linkni</div>
          </div>
        </div>
        <span class="small muted" style="font-weight:600;font-variant-numeric:tabular-nums">
          Сброс Adsgram (24 ч): <b id="pred_reset_timer">${wallet.resetAt ? fmtCountdown(Math.max(0, wallet.resetAt - Date.now())) : '24:00:00'}</b> · MGRAM: <b>без ограничений</b>
        </span>
      </div>
      <div class="pred-ads-grid">
        ${data.coinOffers.map((o: any) => {
          const maxV = Number(o.maxViews || 30);
          const pct = Math.min(100, Math.round((Number(o.views || 0) / maxV) * 100));
          const maxed = Number(o.views || 0) >= maxV;
          const cdTarget = Number(o.nextAvailableAt || 0);
          const nowPr = Date.now();
          const inCd = !maxed && cdTarget > nowPr;
          const isFeatured = o.blockKey === 'coins_long';
          const footMeta = o.blockKey === 'coins_short'
            ? { title: 'Быстрый пас', sub: 'Короткий ролик · 5 сек' }
            : o.blockKey === 'coins_banner'
              ? { title: 'Щит у поля', sub: 'Баннер матча · бровка' }
              : { title: 'Перерыв матча', sub: 'Полный ролик · 30 сек' };
          const iconSvg = o.blockKey === 'coins_short'
            ? `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg>`
            : o.blockKey === 'coins_banner'
              ? `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><line x1="12" y1="5" x2="12" y2="19"/><circle cx="12" cy="12" r="2.6"/><path d="M2.5 9.2h2.8v5.6H2.5"/><path d="M21.5 9.2h-2.8v5.6h2.8"/></svg>`
              : `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55-.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;
          return `
          <button type="button" class="coin-offer-btn${isFeatured ? ' featured' : ''}" data-earn-coins="${e(o.blockKey)}" ${(maxed || inCd) ? 'disabled' : ''}>
            <div class="coin-offer-top">
              <div class="coin-offer-left">
                <span class="coin-offer-ico" aria-hidden="true">${iconSvg}</span>
                <div style="min-width:0">
                  <div class="coin-offer-name">${e(footMeta.title)}</div>
                  <div class="coin-offer-meta">${e(footMeta.sub)}</div>
                </div>
              </div>
              <span class="coin-offer-reward" ${inCd ? `data-pred-cd="${cdTarget}" style="background:#fef3c7;color:#92400e"` : ''}>${maxed ? 'Лимит' : inCd ? `⏳ ${fmtShortCooldown(cdTarget - nowPr)}` : `+${o.rewardCoins} мон.`}</span>
            </div>
            <div class="coin-offer-foot">
              <div class="coin-offer-track"><div class="coin-offer-fill" style="width:${pct}%"></div></div>
              <span class="coin-offer-count">${o.views}/${maxV}</span>
            </div>
          </button>`;
        }).join('')}
        ${(() => {
          const mo = data.mgramOffer || {
            blockKey: 'coins_mgram',
            rewardCoins: 4,
            views: 0,
            enabled: data.mgram?.enabled !== false,
          };
          if (mo.enabled === false) return '';
          return `
          <button type="button" class="coin-offer-btn mgram-card" id="pred_mgram_btn" data-mgram-btn="1">
            <div class="coin-offer-top">
              <div class="coin-offer-left">
                <span class="coin-offer-ico" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </span>
                <div style="min-width:0">
                  <div class="coin-offer-name">⚡ MGRAM</div>
                  <div class="coin-offer-meta">Без ограничений · пауза 2с</div>
                </div>
              </div>
              <span class="coin-offer-reward">+${Number(mo.rewardCoins || 4)} мон.</span>
            </div>
            <div class="coin-offer-foot">
              <div class="coin-offer-track"><div class="coin-offer-fill" style="width:100%"></div></div>
              <span class="coin-offer-count">${Number(mo.views || 0)} · ∞</span>
            </div>
          </button>`;
        })()}
        ${data.linkniOffer && data.linkniOffer.enabled !== false ? (() => {
          const lo = data.linkniOffer;
          const maxV = Number(lo.maxViews || 30);
          const pct = Math.min(100, Math.round((Number(lo.views || 0) / maxV) * 100));
          const maxed = Number(lo.views || 0) >= maxV;
          const cdTarget = Number(lo.nextAvailableAt || 0);
          const nowPr = Date.now();
          const inCd = !maxed && cdTarget > nowPr;
          return `
          <button type="button" class="coin-offer-btn linkni-card" id="pred_linkni_btn" ${(maxed || inCd) ? 'disabled' : ''}>
            <div class="coin-offer-top">
              <div class="coin-offer-left">
                <span class="coin-offer-ico" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                </span>
                <div style="min-width:0">
                  <div class="coin-offer-name">Linkni · Спонсоры</div>
                  <div class="coin-offer-meta">Подписка в Telegram · без 5%</div>
                </div>
              </div>
              <span class="coin-offer-reward" ${inCd ? `data-pred-cd="${cdTarget}" style="background:#fef3c7;color:#92400e"` : ''}>${maxed ? 'Лимит' : inCd ? `⏳ ${fmtShortCooldown(cdTarget - nowPr)}` : `+${lo.rewardCoins} мон.`}</span>
            </div>
            <div class="coin-offer-foot">
              <div class="coin-offer-track"><div class="coin-offer-fill" style="width:${pct}%"></div></div>
              <span class="coin-offer-count">${lo.views}/${maxV}</span>
            </div>
          </button>`;
        })() : ''}
      </div>
    </div>

    <div class="pred-toolbar">
      <div class="pred-tabs">
        <button type="button" data-pred-tab="matches" class="${PRED_SUBTAB === 'matches' ? 'on' : ''}">Линия матчей (${data.fixtures.length})</button>
        <button type="button" data-pred-tab="leagues" class="${PRED_SUBTAB === 'leagues' ? 'on' : ''}">Таблица лидеров (${data.leaderboard.length})</button>
        <button type="button" data-pred-tab="history" class="${PRED_SUBTAB === 'history' ? 'on' : ''}">Мои ставки (${(data.myPredictions || []).length})</button>
      </div>
      ${PRED_SUBTAB === 'matches' ? `
        <div class="pred-stake-bar">
          <span class="pred-stake-lbl">Ставка по умолч.:</span>
          ${[1, 2, 3, 5, 10].map((v) => `
            <button type="button" class="pred-stake-btn ${SELECTED_STAKE === v ? 'on' : ''}" data-stake-val="${v}">${v}</button>
          `).join('')}
        </div>` : ''}
    </div>

    ${PRED_SUBTAB === 'matches' ? renderMatchesTab() : PRED_SUBTAB === 'leagues' ? renderLeaguesTab() : renderHistoryTab()}
    ${renderCouponHtml()}
  `;

  if ((window as any).__predTimerHandle) clearInterval((window as any).__predTimerHandle);
  const hasPredCd = !!app.querySelector('[data-pred-cd]');
  const hasFxLock = !!app.querySelector('[data-fx-lock]');
  if (wallet.resetAt || hasPredCd || hasFxLock) {
    (window as any).__predTimerHandle = setInterval(() => {
      const el = document.getElementById('pred_reset_timer');
      if (!el) {
        clearInterval((window as any).__predTimerHandle);
        return;
      }
      const nowTick = Date.now();
      let needReload = false;
      let needLockRefresh = false;
      if (wallet.resetAt) {
        const left = wallet.resetAt - nowTick;
        if (left > 0) el.textContent = fmtCountdown(left);
        else {
          el.textContent = 'Сброс…';
          needReload = true;
        }
      }
      app.querySelectorAll('[data-pred-cd]').forEach((cdEl) => {
        const target = Number((cdEl as HTMLElement).dataset.predCd || 0);
        const rem = target - nowTick;
        if (rem > 0) {
          cdEl.textContent = `⏳ ${fmtShortCooldown(rem)}`;
        } else {
          needReload = true;
        }
      });
      app.querySelectorAll('[data-fx-lock]').forEach((lockEl) => {
        const target = Number((lockEl as HTMLElement).dataset.fxLock || 0);
        const rem = target - nowTick;
        if (rem > 0) {
          lockEl.textContent = `⏳ Приём ещё ${fmtShortCooldown(rem)}`;
        } else {
          needLockRefresh = true;
        }
      });
      if (needReload) {
        clearInterval((window as any).__predTimerHandle);
        setTimeout(() => renderPredictionsPage(app, { forceReload: true, silent: true }), 500);
      } else if (needLockRefresh) {
        clearInterval((window as any).__predTimerHandle);
        toast('Приём ставок на матч завершён за 2 минуты до начала', true);
        renderPredictionsContent(app, data);
      }
    }, 1000);
  }

  app.querySelectorAll('[data-pred-tab]').forEach((b) => {
    (b as HTMLElement).onclick = () => {
      PRED_SUBTAB = (b as HTMLElement).dataset.predTab as any;
      renderPredictionsContent(app, data);
    };
  });

  app.querySelectorAll('[data-earn-coins]').forEach((b) => {
    (b as HTMLButtonElement).onclick = async () => {
      const btn = b as HTMLButtonElement;
      if (btn.disabled) return;
      btn.disabled = true;
      try {
        const blockKey = btn.dataset.earnCoins!;
        const label = blockKey === 'coins_short'
          ? '+1 монета (5 сек)'
          : blockKey === 'coins_banner'
            ? '+2 монеты (баннер)'
            : '+3 монеты (30 сек)';
        const adRes = await runAdsgramBlock(blockKey, `Пополнение баланса: ${label}`);
        if (!adRes) return;
        const res = await api('/predictions/earn-coins', { blockKey, adProof: adRes.adProof });
        toast(res.message);
        renderPredictionsPage(app, { forceReload: true, silent: true });
      } catch (err: any) {
        toast(err?.message || 'Ошибка начисления монет', true);
      } finally {
        if (document.body.contains(btn)) btn.disabled = false;
      }
    };
  });

  const predMgramBtn = document.getElementById('pred_mgram_btn') as HTMLButtonElement | null;
  if (predMgramBtn) {
    predMgramBtn.onclick = async () => {
      if (predMgramBtn.disabled) return;
      predMgramBtn.disabled = true;
      predMgramBtn.dataset.busy = '1';
      try {
        const coinsReward = Number(data.mgramOffer?.rewardCoins || 4);
        const adRes = await runMgramBlock(
          'coins_mgram',
          `MGRAM · Пополнение (+${coinsReward} мон.)`,
          'Отдельный блок рекламы MGRAM без ограничений по показам (пауза 2 сек).'
        );
        if (!adRes) return;
        const res = await api('/predictions/earn-coins', { blockKey: 'coins_mgram', adProof: adRes.adProof });
        toast(res.message);
        renderPredictionsPage(app, { forceReload: true, silent: true });
      } catch (err: any) {
        toast(err?.message || 'Ошибка начисления монет через MGRAM', true);
      } finally {
        delete predMgramBtn.dataset.busy;
        if (document.body.contains(predMgramBtn)) predMgramBtn.disabled = false;
        startMgramCooldownTick();
      }
    };
  }
  startMgramCooldownTick();

  const predLinkniBtn = document.getElementById('pred_linkni_btn') as HTMLButtonElement | null;
  if (predLinkniBtn && !predLinkniBtn.disabled) {
    predLinkniBtn.onclick = async () => {
      if (predLinkniBtn.disabled) return;
      predLinkniBtn.disabled = true;
      try {
        await runLinkniFlow('predictions', {
          onCredited: () => renderPredictionsPage(app, { forceReload: true, silent: true }),
        });
      } finally {
        if (document.body.contains(predLinkniBtn)) predLinkniBtn.disabled = false;
      }
    };
  }

  // Competition filter & search
  app.querySelectorAll('[data-pred-comp]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      PRED_COMP_FILTER = (b as HTMLElement).dataset.predComp || 'all';
      renderPredictionsContent(app, data);
    };
  });

  const searchInp = document.getElementById('pred_search_inp') as HTMLInputElement | null;
  if (searchInp) {
    searchInp.oninput = () => {
      PRED_SEARCH = searchInp.value;
      const pos = searchInp.selectionStart ?? PRED_SEARCH.length;
      renderPredictionsContent(app, data);
      const nextInp = document.getElementById('pred_search_inp') as HTMLInputElement | null;
      if (nextInp) {
        nextInp.focus();
        try { nextInp.setSelectionRange(pos, pos); } catch {}
      }
    };
  }

  // Global default stake switcher (applied to newly picked items)
  app.querySelectorAll('[data-stake-val]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      SELECTED_STAKE = Number((b as HTMLElement).dataset.stakeVal || 1);
      app.querySelectorAll('[data-stake-val]').forEach((btn) => {
        btn.classList.toggle('on', Number((btn as HTMLElement).dataset.stakeVal) === SELECTED_STAKE);
      });
    };
  });

  // Toggle any standard market odd button in/out of the multi-item coupon
  app.querySelectorAll('[data-sel-bet]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const ds = (b as HTMLElement).dataset;
      const fid = ds.selBet!;
      const fxObj = (data.fixtures || []).find((x: any) => x.id === fid);
      if (fxObj && isFixtureBetLocked(fxObj)) {
        toast('Приём ставок на этот матч закрыт за 2 минуты до начала.', true);
        renderPredictionsContent(app, data);
        return;
      }
      const matchLabel = ds.matchLabel || '';
      const market = ds.market!;
      const marketTitle = ds.marketTitle || '';
      const pick = ds.pick!;
      const label = ds.label || pick;
      const odd = Number(ds.odd || 1.35);
      const key = `${fid}|${market}|${pick}`;

      const idx = COUPON_ITEMS.findIndex((it) => it.key === key);
      if (idx >= 0) {
        COUPON_ITEMS.splice(idx, 1);
      } else {
        COUPON_ITEMS.push({
          key,
          fixtureId: fid,
          matchLabel,
          market,
          marketTitle,
          pick,
          label,
          odd,
          stake: SELECTED_STAKE,
        });
        COUPON_EXPANDED = true;
      }
      renderPredictionsContent(app, data);
    };
  });

  // Toggle quick exact-score odd button in/out of coupon
  app.querySelectorAll('[data-es-pick]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const ds = (b as HTMLElement).dataset;
      const fid = ds.esPick!;
      const fxObj = (data.fixtures || []).find((x: any) => x.id === fid);
      if (fxObj && isFixtureBetLocked(fxObj)) {
        toast('Приём ставок на этот матч закрыт за 2 минуты до начала.', true);
        renderPredictionsContent(app, data);
        return;
      }
      const matchLabel = ds.matchLabel || '';
      const eh = Number(ds.eh);
      const ea = Number(ds.ea);
      const odd = Number(ds.odd || 1.48);
      const key = `${fid}|exact_score|${eh}:${ea}`;

      const idx = COUPON_ITEMS.findIndex((it) => it.key === key);
      if (idx >= 0) {
        COUPON_ITEMS.splice(idx, 1);
      } else {
        COUPON_ITEMS.push({
          key,
          fixtureId: fid,
          matchLabel,
          market: 'exact_score',
          marketTitle: 'Точный счёт',
          pick: 'exact',
          label: `Точный счёт ${eh}:${ea}`,
          odd,
          stake: SELECTED_STAKE,
          exactHome: eh,
          exactAway: ea,
        });
        COUPON_EXPANDED = true;
      }
      renderPredictionsContent(app, data);
    };
  });

  // Live exact-score custom odd preview from server matrix
  app.querySelectorAll('[data-es-inp]').forEach((inp) => {
    (inp as HTMLInputElement).oninput = () => {
      const fid = (inp as HTMLElement).dataset.esInp!;
      const fxObj = (data.fixtures || []).find((x: any) => x.id === fid);
      const eh = Math.max(0, Math.min(15, Math.round(Number((document.getElementById(`es_h_${fid}`) as HTMLInputElement)?.value || 0))));
      const ea = Math.max(0, Math.min(15, Math.round(Number((document.getElementById(`es_a_${fid}`) as HTMLInputElement)?.value || 0))));
      const matOdd = fxObj?.exactMatrix?.[eh]?.[ea];
      const estOdd = matOdd || Math.min(3.0, Math.round((1.5 + Math.min(1.5, Math.max(0, eh + ea - 4) * 0.18)) * 100) / 100);
      const lbl = document.getElementById(`es_odd_lbl_${fid}`);
      if (lbl) lbl.textContent = `×${Number(estOdd).toFixed(2)}`;
    };
  });

  // Add custom exact score into coupon
  app.querySelectorAll('[data-es-custom]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const ds = (b as HTMLElement).dataset;
      const fid = ds.esCustom!;
      const fxObj = (data.fixtures || []).find((x: any) => x.id === fid);
      if (fxObj && isFixtureBetLocked(fxObj)) {
        toast('Приём ставок на этот матч закрыт за 2 минуты до начала.', true);
        renderPredictionsContent(app, data);
        return;
      }
      const matchLabel = ds.matchLabel || '';
      const eh = Math.max(0, Math.min(15, Math.round(Number((document.getElementById(`es_h_${fid}`) as HTMLInputElement)?.value || 0))));
      const ea = Math.max(0, Math.min(15, Math.round(Number((document.getElementById(`es_a_${fid}`) as HTMLInputElement)?.value || 0))));
      const matOdd = fxObj?.exactMatrix?.[eh]?.[ea];
      const estOdd = matOdd || Math.min(3.0, Math.round((1.5 + Math.min(1.5, Math.max(0, eh + ea - 4) * 0.18)) * 100) / 100);
      const key = `${fid}|exact_score|${eh}:${ea}`;
      if (placedByKey.has(key)) {
        toast(`Счёт ${eh}:${ea} уже поставлен в этом матче`, true);
        return;
      }
      if (!COUPON_ITEMS.some((it) => it.key === key)) {
        COUPON_ITEMS.push({
          key,
          fixtureId: fid,
          matchLabel,
          market: 'exact_score',
          marketTitle: 'Точный счёт',
          pick: 'exact',
          label: `Точный счёт ${eh}:${ea}`,
          odd: estOdd,
          stake: SELECTED_STAKE,
          exactHome: eh,
          exactAway: ea,
        });
        COUPON_EXPANDED = true;
      }
      renderPredictionsContent(app, data);
    };
  });

  // Coupon interactions
  const cpToggle = document.getElementById('pred_coupon_toggle');
  if (cpToggle) {
    cpToggle.onclick = () => {
      COUPON_EXPANDED = !COUPON_EXPANDED;
      renderPredictionsContent(app, data);
    };
  }
  const cpClear = document.getElementById('pred_cp_clear');
  if (cpClear) {
    cpClear.onclick = () => {
      COUPON_ITEMS = [];
      renderPredictionsContent(app, data);
    };
  }
  app.querySelectorAll('[data-cp-all]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const v = Math.max(1, Math.min(500, Number((b as HTMLElement).dataset.cpAll || 1)));
      COUPON_ITEMS.forEach((it) => { it.stake = v; });
      renderPredictionsContent(app, data);
    };
  });
  app.querySelectorAll('[data-cp-del]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const idx = Number((b as HTMLElement).dataset.cpDel);
      COUPON_ITEMS.splice(idx, 1);
      renderPredictionsContent(app, data);
    };
  });
  app.querySelectorAll('[data-cp-step]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const idx = Number((b as HTMLElement).dataset.cpStep);
      const delta = Number((b as HTMLElement).dataset.delta || 0);
      if (COUPON_ITEMS[idx]) {
        COUPON_ITEMS[idx].stake = Math.max(1, Math.min(500, COUPON_ITEMS[idx].stake + delta));
        renderPredictionsContent(app, data);
      }
    };
  });
  app.querySelectorAll('[data-cp-set]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const idx = Number((b as HTMLElement).dataset.cpSet);
      const val = Number((b as HTMLElement).dataset.val || 1);
      if (COUPON_ITEMS[idx]) {
        COUPON_ITEMS[idx].stake = Math.max(1, Math.min(500, val));
        renderPredictionsContent(app, data);
      }
    };
  });
  app.querySelectorAll('[data-cp-input]').forEach((inp) => {
    (inp as HTMLInputElement).onchange = () => {
      const idx = Number((inp as HTMLElement).dataset.cpInput);
      const val = Math.max(1, Math.min(500, Math.round(Number((inp as HTMLInputElement).value || 1))));
      if (COUPON_ITEMS[idx]) {
        COUPON_ITEMS[idx].stake = val;
        renderPredictionsContent(app, data);
      }
    };
  });

  const cpSubmit = document.getElementById('pred_cp_submit') as HTMLButtonElement | null;
  if (cpSubmit) {
    cpSubmit.onclick = async () => {
      if (!COUPON_ITEMS.length || cpSubmit.disabled) return;
      const origLabel = cpSubmit.textContent || '';
      const statusEl = document.getElementById('pred_cp_status');
      if (statusEl) {
        statusEl.style.display = 'none';
        statusEl.textContent = '';
      }
      cpSubmit.disabled = true;
      cpSubmit.textContent = '⏳ Оформляем ставку…';
      let timeoutId: ReturnType<typeof setTimeout> | null = null;
      try {
        const res = await Promise.race([
          api('/predictions/bet-batch', {
            bets: COUPON_ITEMS.map((it) => ({
              fixtureId: it.fixtureId,
              market: it.market,
              pick: it.pick,
              stake: it.stake,
              exactHome: it.exactHome,
              exactAway: it.exactAway,
            })),
          }),
          new Promise<never>((_, reject) => {
            timeoutId = setTimeout(
              () => reject(new Error('Сервер не ответил за 2 секунды. Попробуйте ещё раз.')),
              2000
            );
          }),
        ]);
        if (timeoutId) clearTimeout(timeoutId);
        toast(res.message);
        COUPON_ITEMS = [];
        if (typeof res.coins === 'number') data.wallet.coins = res.coins;
        if (Array.isArray(res.predictions) && res.predictions.length) {
          data.myPredictions = [...res.predictions].reverse().concat(data.myPredictions || []);
        }
        renderPredictionsContent(app, data);
      } catch (err: any) {
        if (timeoutId) clearTimeout(timeoutId);
        const msg = err?.message || 'Ошибка оформления купона';
        toast(msg, true);
        if (statusEl) {
          statusEl.textContent = msg;
          statusEl.style.display = 'block';
        }
        cpSubmit.disabled = false;
        cpSubmit.textContent = origLabel;
      }
    };
  }

  // Expand / Collapse full bookmaker rospis & switch category tabs
  app.querySelectorAll('[data-toggle-mk]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const fid = (b as HTMLElement).dataset.toggleMk!;
      if (OPEN_MARKETS_FIXTURES.has(fid)) OPEN_MARKETS_FIXTURES.delete(fid);
      else OPEN_MARKETS_FIXTURES.add(fid);
      renderPredictionsContent(app, data);
    };
  });

  app.querySelectorAll('[data-fx-group]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const ds = (b as HTMLElement).dataset;
      FIXTURE_ACTIVE_GROUP.set(ds.fxGroup!, ds.group || 'main');
      renderPredictionsContent(app, data);
    };
  });
}

// ─── National Team Proposals & Voting Enhancement ─────────────────────────────
let nationalTimerHandle: any = null;

export async function renderNationalProposalsSection(
  container: HTMLElement,
  cur: any,
  isAdmin: boolean,
  reloadNational: () => void,
  teamTypeParam?: string
) {
  const { api, e, toast, S } = B();
  const activeTeamType = teamTypeParam === 'u21' || cur?.teamType === 'u21' ? 'u21' : 'main';
  const isU21 = activeTeamType === 'u21';
  const seniorFinalSet = new Set<string>(isU21 && Array.isArray(cur?.seniorFinalIds) ? cur.seniorFinalIds : []);
  const isClub = S.me?.role === 'club';
  let clubRoster: any[] = [];
  if (isClub) {
    try {
      const c = await api('/club');
      if (!document.body.contains(container)) return;
      const posOrd: Record<string, number> = { ВР: 0, ЛЗ: 1, ЛФЗ: 2, ЦЗ: 3, ПЗ: 4, ПФЗ: 5, ОП: 6, ЛП: 7, ЦП: 8, ПП: 9, АП: 10, ЛВ: 11, ЦФ: 12, СТ: 13, ПВ: 14 };
      const ruCollator = new Intl.Collator('ru');
      clubRoster = (c.roster || c.squad || [])
        .filter((p: any) => !p.playedForOtherNationalTeam && (!p.nation || String(p.nation).toLowerCase().includes('росс')) && (!isU21 || ((p.age == null || Number(p.age) <= 21) && !seniorFinalSet.has(p.id))))
        .sort((a: any, b: any) => (posOrd[a.pos] ?? 99) - (posOrd[b.pos] ?? 99) || (a.age ?? 99) - (b.age ?? 99) || ruCollator.compare(String(a.name || ''), String(b.name || '')));
    } catch {
      if (!document.body.contains(container)) return;
      clubRoster = [];
    }
  }

  const playerProps = cur.playerProposals || [];
  const oppProps = cur.opponentProposals || [];
  const adQuota = cur.adQuota || {
    views: 0,
    maxViews: 30,
    remaining: 30,
    resetAt: null,
    remainingMs: 0,
    cooldownMs: 120000,
    cooldownRemainingMs: 0,
    nextAvailableAt: null,
  };

  const nowNt = Date.now();
  const ntViews = Math.max(0, Number(adQuota.views || 0));
  const ntMax = Math.max(1, Number(adQuota.maxViews || 30));
  const ntPct = Math.min(100, Math.round((ntViews / ntMax) * 100));
  const ntMaxed = ntViews >= ntMax;
  const ntCdTarget =
    Number(adQuota.nextAvailableAt || 0) ||
    (Number(adQuota.cooldownRemainingMs || 0) > 0 ? nowNt + Number(adQuota.cooldownRemainingMs) : 0);
  const ntInCd = !ntMaxed && ntCdTarget > nowNt;
  const ntResetTarget =
    Number(adQuota.resetAt || 0) ||
    (Number(adQuota.remainingMs || 0) > 0 ? nowNt + Number(adQuota.remainingMs) : 0);
  const ntBtnDisabled = ntMaxed || ntInCd;

  container.innerHTML = `
    <div class="panel" style="margin-top:16px;margin-bottom:0">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px">
        <div>
          <h3 style="margin:0 0 4px">Реклама в разделе сборной</h3>
          <div class="small muted">Перерыв Adsgram — 2 мин (лимит ${ntMax}/день) · <b>⚡ MGRAM</b> работает без ограничений и перерывов (пауза 2 сек)</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;font-variant-numeric:tabular-nums">
          <div style="text-align:right">
            <div class="small muted">Перерыв (2 мин)</div>
            <div id="nt_cd_status" ${ntInCd ? `data-nt-cd-status="${ntCdTarget}"` : ''} style="font:700 15px Unbounded,sans-serif;color:${ntMaxed ? '#b91c1c' : ntInCd ? '#b45309' : '#15803d'}">
              ${ntMaxed ? 'Лимит исчерпан' : ntInCd ? `⏳ ${fmtShortCooldown(ntCdTarget - nowNt)}` : 'Готово'}
            </div>
          </div>
          <div style="text-align:right">
            <div class="small muted">Сброс (24 часа)</div>
            <div id="nt_reset_timer" style="font:700 15px Unbounded,sans-serif;color:var(--deep)">
              ${ntResetTarget > nowNt ? fmtCountdown(ntResetTarget - nowNt) : 'Цикл не начат'}
            </div>
          </div>
        </div>
      </div>
      <div style="background:var(--soft);border-radius:10px;padding:10px 12px;border:1px solid var(--line)">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px;font-variant-numeric:tabular-nums">
          <span>Просмотры рекламы за сутки</span>
          <span>${ntViews} / ${ntMax} (осталось ${Math.max(0, ntMax - ntViews)})</span>
        </div>
        <div style="height:8px;background:#dce6de;border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${ntPct}%;background:${ntMaxed ? '#dc2626' : 'var(--green)'};transition:width 0.3s"></div>
        </div>
      </div>
    </div>

    <div class="grid g2" style="margin-top:12px">
      <div class="panel" style="margin-bottom:0">
        <div class="row sp" style="gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px">
          <h3 style="margin:0">${isU21 ? 'Предложить игрока в сборную U21' : 'Предложить игрока в сборную России'}</h3>
          ${isAdmin && playerProps.length ? `<button type="button" class="btn alt sm" id="nt_prop_players_clear_btn" style="color:#b91c1c;border-color:#fca5a5" title="Удалить всех предложенных игроков из списка">🗑 Очистить предложенных (${playerProps.length})</button>` : ''}
        </div>
        <div class="small muted" style="margin-bottom:10px;line-height:1.45">
          За просмотр рекламы можно предложить своего российского игрока и голосовать за кандидатов. Больше голосов даёт приоритет при равной хорошей форме (например, 4 голоса важнее 1), но провально играющий игрок не займёт место сильного кандидата.
        </div>

        ${isClub && clubRoster.length
          ? `<div style="background:var(--soft);padding:10px;border-radius:8px;border:1px solid var(--line);margin-bottom:12px">
              <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <select id="nt_prop_pid" style="flex:1;min-width:190px">
                  ${clubRoster.map((p: any) => `<option value="${e(p.id)}">${e(p.name)} (${e(p.pos)}${p.age != null ? ` · ${p.age} л.` : ''})</option>`).join('')}
                </select>
                <div class="row" style="gap:6px;flex-wrap:wrap">
                  <button class="btn sm" id="nt_prop_player_btn" ${ntBtnDisabled ? 'disabled' : ''} style="min-height:42px;font-variant-numeric:tabular-nums;${ntBtnDisabled ? 'opacity:0.6' : ''}">
                    ${ntMaxed
                      ? `Лимит ${ntMax}/${ntMax}`
                      : ntInCd
                        ? `<span data-nt-cd="${ntCdTarget}" data-nt-cd-fmt="long">Перерыв ${fmtShortCooldown(ntCdTarget - nowNt)}</span>`
                        : 'Adsgram'}
                  </button>
                  <button type="button" class="btn sm mgram-btn" id="nt_prop_player_mgram_btn" data-mgram-btn="1" style="min-height:42px;font-variant-numeric:tabular-nums">⚡ MGRAM</button>
                </div>
              </div>
              <input id="nt_prop_note" maxlength="160" placeholder="Почему достоин вызова (необязательно)" style="width:100%">
            </div>`
          : !isClub && !isAdmin
            ? '<div class="small muted" style="margin-bottom:10px">Войдите по коду клуба, чтобы предложить игрока своего клуба. Голосовать за кандидатов могут все!</div>'
            : ''}

        ${playerProps.length
          ? `<div class="wrap"><table><thead><tr><th class="l">Кандидат</th><th>Стат.</th><th>Голоса</th><th></th></tr></thead><tbody style="font-variant-numeric:tabular-nums">
            ${playerProps.map((pr: any) => {
              const pRat = Number(pr.avgRating || pr.rating || 0);
              const statBadge = pRat > 0 ? ` · ★${pRat.toFixed(1)}` : '';
              const blockedSenior = isU21 && (pr.inSeniorFinal || seniorFinalSet.has(pr.pid));
              const voteBtnDisabled = ntBtnDisabled || blockedSenior;
              return `
              <tr>
                <td class="l">
                  <b>${e(pr.playerName)}</b> <span class="small muted">(${e(pr.pos)}, ${e(pr.teamName)})</span>
                  <div class="small muted">
                    ${blockedSenior
                      ? '<span style="color:#b91c1c;font-weight:700">Вызван в основную сборную — недоступен для U21</span>'
                      : pr.inFinal
                        ? '<span style="color:#15803d;font-weight:700">В основном составе сборной</span>'
                        : pr.inExtended
                          ? '<span style="color:#0284c7;font-weight:600">В расширенном списке</span>'
                          : 'Кандидат'}
                    ${pr.note ? ' · ' + e(pr.note) : ''}
                  </div>
                </td>
                <td class="small">М:${pr.matches || 0} Г:${pr.goals || 0}${(pr.assists || 0) > 0 ? ` П:${pr.assists}` : ''}${statBadge}</td>
                <td><b>${pr.votes}</b></td>
                <td>
                  <div class="row" style="gap:4px;justify-content:flex-end;flex-wrap:nowrap">
                    <button class="btn alt sm" data-nt-vote-pl="${e(pr.pid)}" ${voteBtnDisabled ? 'disabled' : ''} style="min-height:38px;font-variant-numeric:tabular-nums;${voteBtnDisabled ? 'opacity:0.6' : ''}" ${blockedSenior ? 'title="Игрок вызван в основную сборную — в U21 брать нельзя"' : ''}>
                      ${blockedSenior
                        ? 'В основе'
                        : ntMaxed
                          ? 'Лимит'
                          : ntInCd
                            ? `<span data-nt-cd="${ntCdTarget}" data-nt-cd-fmt="short">⏳ ${fmtShortCooldown(ntCdTarget - nowNt)}</span>`
                            : '+1 Adsgram'}
                    </button>
                    ${!blockedSenior ? `<button type="button" class="btn sm mgram-btn" data-nt-vote-pl-mgram="${e(pr.pid)}" data-mgram-btn="1" style="min-height:38px;font-variant-numeric:tabular-nums" title="Голосовать через MGRAM (безлимит)">⚡ +1</button>` : ''}
                    ${isAdmin ? `<button type="button" class="btn alt sm" data-nt-del-pl="${e(pr.pid)}" data-nt-del-name="${e(pr.playerName || '')}" style="min-height:38px;color:#b91c1c;border-color:#fca5a5" title="Удалить предложенного игрока">✕</button>` : ''}
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody></table></div>`
          : '<div class="small muted">На этот сбор клубы ещё не предлагали кандидатов.</div>'}
      </div>

      <div class="panel" style="margin-bottom:0">
        <h3 style="margin:0 0 6px">${isU21 ? 'Соперник для товарищеского матча U21' : 'Соперник для товарищеского матча сборной'}</h3>
        <div class="small muted" style="margin-bottom:10px;line-height:1.45">
          Предложите сборную-соперника за рекламу или проголосуйте за уже созданный вариант. Голосование открыто для всех пользователей.
        </div>

        <div style="background:var(--soft);padding:10px;border-radius:8px;border:1px solid var(--line);margin-bottom:12px">
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <input id="nt_prop_opp_name" list="nat_list" maxlength="60" placeholder="Страна / Сборная (например: Сербия, Египет)" style="flex:1;min-width:190px">
            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button class="btn sm" id="nt_prop_opp_btn" ${ntBtnDisabled ? 'disabled' : ''} style="min-height:42px;font-variant-numeric:tabular-nums;${ntBtnDisabled ? 'opacity:0.6' : ''}">
                ${ntMaxed
                  ? `Лимит ${ntMax}/${ntMax}`
                  : ntInCd
                    ? `<span data-nt-cd="${ntCdTarget}" data-nt-cd-fmt="long">Перерыв ${fmtShortCooldown(ntCdTarget - nowNt)}</span>`
                    : 'Adsgram'}
              </button>
              <button type="button" class="btn sm mgram-btn" id="nt_prop_opp_mgram_btn" data-mgram-btn="1" style="min-height:42px;font-variant-numeric:tabular-nums">⚡ MGRAM</button>
            </div>
          </div>
          <input id="nt_prop_opp_comment" maxlength="140" placeholder="Комментарий (например: матч на ВТБ Арене)" style="width:100%">
        </div>

        ${oppProps.length
          ? `<div class="wrap"><table><thead><tr><th class="l">Сборная</th><th>Голоса</th><th></th></tr></thead><tbody style="font-variant-numeric:tabular-nums">
            ${oppProps.map((op: any) => `
              <tr>
                <td class="l">
                  <b>${e(op.opponent)}</b>
                  <div class="small muted">От: ${e(op.proposedByName)}${op.comment ? ' · ' + e(op.comment) : ''}</div>
                </td>
                <td><b>${op.votes}</b></td>
                <td>
                  <div class="row" style="gap:4px;justify-content:flex-end;flex-wrap:nowrap">
                    <button class="btn alt sm" data-nt-vote-opp="${e(op.id)}" ${ntBtnDisabled ? 'disabled' : ''} style="min-height:38px;font-variant-numeric:tabular-nums;${ntBtnDisabled ? 'opacity:0.6' : ''}">
                      ${ntMaxed
                        ? 'Лимит'
                        : ntInCd
                          ? `<span data-nt-cd="${ntCdTarget}" data-nt-cd-fmt="short">⏳ ${fmtShortCooldown(ntCdTarget - nowNt)}</span>`
                          : 'Adsgram'}
                    </button>
                    <button type="button" class="btn sm mgram-btn" data-nt-vote-opp-mgram="${e(op.id)}" data-mgram-btn="1" style="min-height:38px;font-variant-numeric:tabular-nums" title="Голосовать через MGRAM (безлимит)">⚡ +1</button>
                    ${isAdmin ? `<button class="btn sm" data-nt-pick-opp="${e(op.opponent)}" title="Подставить соперника в форму матча">Выбрать</button>` : ''}
                    ${isAdmin ? `<button type="button" class="btn alt sm" data-nt-del-opp="${e(op.id)}" style="color:#b91c1c;border-color:#fca5a5" title="Удалить вариант соперника">✕</button>` : ''}
                  </div>
                </td>
              </tr>`).join('')}
          </tbody></table></div>`
          : '<div class="small muted">Предложений соперника пока нет — будьте первым!</div>'}
      </div>
    </div>
  `;

  if (nationalTimerHandle) clearInterval(nationalTimerHandle);
  if (ntResetTarget > nowNt || ntInCd) {
    nationalTimerHandle = setInterval(() => {
      if (!document.body.contains(container)) {
        clearInterval(nationalTimerHandle);
        return;
      }
      const nowTick = Date.now();
      let needReload = false;
      const resetEl = document.getElementById('nt_reset_timer');
      if (resetEl && ntResetTarget > 0) {
        const left = ntResetTarget - nowTick;
        if (left > 0) resetEl.textContent = fmtCountdown(left);
        else {
          resetEl.textContent = 'Сброс…';
          needReload = true;
        }
      }
      const statusEl = container.querySelector('[data-nt-cd-status]') as HTMLElement | null;
      if (statusEl) {
        const target = Number(statusEl.dataset.ntCdStatus || 0);
        const rem = target - nowTick;
        if (rem > 0) {
          statusEl.textContent = `⏳ ${fmtShortCooldown(rem)}`;
        } else {
          needReload = true;
        }
      }
      container.querySelectorAll('[data-nt-cd]').forEach((cdEl) => {
        const el = cdEl as HTMLElement;
        const target = Number(el.dataset.ntCd || 0);
        const rem = target - nowTick;
        if (rem > 0) {
          el.textContent = el.dataset.ntCdFmt === 'long'
            ? `Перерыв ${fmtShortCooldown(rem)}`
            : `⏳ ${fmtShortCooldown(rem)}`;
        } else {
          needReload = true;
        }
      });
      if (needReload) {
        clearInterval(nationalTimerHandle);
        setTimeout(() => reloadNational(), 400);
      }
    }, 1000);
  }

  const propPlBtn = document.getElementById('nt_prop_player_btn') as HTMLButtonElement | null;
  if (propPlBtn && !propPlBtn.disabled) {
    propPlBtn.onclick = async () => {
      if (propPlBtn.disabled) return;
      const pid = (document.getElementById('nt_prop_pid') as HTMLSelectElement).value;
      const note = (document.getElementById('nt_prop_note') as HTMLInputElement).value.trim();
      if (!pid) return;
      propPlBtn.disabled = true;
      let reloaded = false;
      try {
        const adRes = await runAdsgramBlock(isU21 ? 'nt_u21_propose_player' : 'nt_propose_player', isU21 ? 'Предложение игрока в сборную U21' : 'Предложение игрока в сборную России');
        if (!adRes) {
          reloadNational();
          reloaded = true;
          return;
        }
        const res = await api('/national/propose-player', { team: activeTeamType, pid, note, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка предложения игрока', true);
        reloadNational();
        reloaded = true;
      } finally {
        if (!reloaded && document.body.contains(propPlBtn)) propPlBtn.disabled = false;
      }
    };
  }

  const propPlMgBtn = document.getElementById('nt_prop_player_mgram_btn') as HTMLButtonElement | null;
  if (propPlMgBtn && !propPlMgBtn.disabled) {
    propPlMgBtn.onclick = async () => {
      if (propPlMgBtn.disabled) return;
      const pid = (document.getElementById('nt_prop_pid') as HTMLSelectElement).value;
      const note = (document.getElementById('nt_prop_note') as HTMLInputElement).value.trim();
      if (!pid) return;
      propPlMgBtn.disabled = true;
      propPlMgBtn.dataset.busy = '1';
      let reloaded = false;
      try {
        const adRes = await runMgramBlock(isU21 ? 'nt_u21_propose_player' : 'nt_propose_player', isU21 ? 'MGRAM · Предложение в U21' : 'MGRAM · Предложение в сборную');
        if (!adRes) return;
        const res = await api('/national/propose-player', { team: activeTeamType, pid, note, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка предложения игрока (MGRAM)', true);
      } finally {
        delete propPlMgBtn.dataset.busy;
        if (!reloaded && document.body.contains(propPlMgBtn)) propPlMgBtn.disabled = false;
        startMgramCooldownTick();
      }
    };
  }

  container.querySelectorAll('[data-nt-vote-pl]').forEach((b) => {
    const btn = b as HTMLButtonElement;
    if (btn.disabled) return;
    btn.onclick = async () => {
      if (btn.disabled) return;
      const pid = btn.dataset.ntVotePl!;
      btn.disabled = true;
      let reloaded = false;
      try {
        const adRes = await runAdsgramBlock(isU21 ? 'nt_u21_vote_player' : 'nt_vote_player', isU21 ? 'Голосование за игрока в сборную U21' : 'Голосование за игрока в сборную России');
        if (!adRes) {
          reloadNational();
          reloaded = true;
          return;
        }
        const res = await api('/national/vote-player', { team: activeTeamType, pid, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка голосования', true);
        reloadNational();
        reloaded = true;
      } finally {
        if (!reloaded && document.body.contains(btn)) btn.disabled = false;
      }
    };
  });

  container.querySelectorAll('[data-nt-vote-pl-mgram]').forEach((b) => {
    const btn = b as HTMLButtonElement;
    if (btn.disabled) return;
    btn.onclick = async () => {
      if (btn.disabled) return;
      const pid = btn.dataset.ntVotePlMgram!;
      btn.disabled = true;
      btn.dataset.busy = '1';
      let reloaded = false;
      try {
        const adRes = await runMgramBlock(isU21 ? 'nt_u21_vote_player' : 'nt_vote_player', isU21 ? 'MGRAM · Голос за игрока U21' : 'MGRAM · Голос за игрока');
        if (!adRes) return;
        const res = await api('/national/vote-player', { team: activeTeamType, pid, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка голосования (MGRAM)', true);
      } finally {
        delete btn.dataset.busy;
        if (!reloaded && document.body.contains(btn)) btn.disabled = false;
        startMgramCooldownTick();
      }
    };
  });

  container.querySelectorAll('[data-nt-del-pl]').forEach((b) => {
    const btn = b as HTMLButtonElement;
    btn.onclick = async () => {
      const pid = btn.dataset.ntDelPl!;
      if (!pid) return;
      btn.disabled = true;
      try {
        const res = await api('/admin/national/proposal/player/delete', { team: activeTeamType, pid });
        toast(res.message || 'Игрок удалён из списка предложенных');
        reloadNational();
      } catch (err: any) {
        toast(err?.message || 'Не удалось удалить игрока', true);
        if (document.body.contains(btn)) btn.disabled = false;
      }
    };
  });

  const clearPropsBtn = document.getElementById('nt_prop_players_clear_btn') as HTMLButtonElement | null;
  if (clearPropsBtn) {
    clearPropsBtn.onclick = async () => {
      clearPropsBtn.disabled = true;
      try {
        const res = await api('/admin/national/proposal/player/clear', { team: activeTeamType });
        toast(res.message || 'Список предложенных игроков очищен');
        reloadNational();
      } catch (err: any) {
        toast(err?.message || 'Не удалось очистить список', true);
        if (document.body.contains(clearPropsBtn)) clearPropsBtn.disabled = false;
      }
    };
  }

  const propOppBtn = document.getElementById('nt_prop_opp_btn') as HTMLButtonElement | null;
  if (propOppBtn && !propOppBtn.disabled) {
    propOppBtn.onclick = async () => {
      if (propOppBtn.disabled) return;
      const opponent = (document.getElementById('nt_prop_opp_name') as HTMLInputElement).value.trim();
      const comment = (document.getElementById('nt_prop_opp_comment') as HTMLInputElement).value.trim();
      if (opponent.length < 2) {
        toast('Укажите название сборной-соперника', true);
        return;
      }
      propOppBtn.disabled = true;
      let reloaded = false;
      try {
        const adRes = await runAdsgramBlock(isU21 ? 'nt_u21_propose_opp' : 'nt_propose_opp', `Предложить соперника: ${opponent}`);
        if (!adRes) {
          reloadNational();
          reloaded = true;
          return;
        }
        const res = await api('/national/propose-opponent', { team: activeTeamType, opponent, comment, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка предложения соперника', true);
        reloadNational();
        reloaded = true;
      } finally {
        if (!reloaded && document.body.contains(propOppBtn)) propOppBtn.disabled = false;
      }
    };
  }

  const propOppMgBtn = document.getElementById('nt_prop_opp_mgram_btn') as HTMLButtonElement | null;
  if (propOppMgBtn && !propOppMgBtn.disabled) {
    propOppMgBtn.onclick = async () => {
      if (propOppMgBtn.disabled) return;
      const opponent = (document.getElementById('nt_prop_opp_name') as HTMLInputElement).value.trim();
      const comment = (document.getElementById('nt_prop_opp_comment') as HTMLInputElement).value.trim();
      if (opponent.length < 2) {
        toast('Укажите название сборной-соперника', true);
        return;
      }
      propOppMgBtn.disabled = true;
      propOppMgBtn.dataset.busy = '1';
      let reloaded = false;
      try {
        const adRes = await runMgramBlock(isU21 ? 'nt_u21_propose_opp' : 'nt_propose_opp', `MGRAM · Соперник: ${opponent}`);
        if (!adRes) return;
        const res = await api('/national/propose-opponent', { team: activeTeamType, opponent, comment, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка предложения соперника (MGRAM)', true);
      } finally {
        delete propOppMgBtn.dataset.busy;
        if (!reloaded && document.body.contains(propOppMgBtn)) propOppMgBtn.disabled = false;
        startMgramCooldownTick();
      }
    };
  }

  container.querySelectorAll('[data-nt-vote-opp]').forEach((b) => {
    const btn = b as HTMLButtonElement;
    if (btn.disabled) return;
    btn.onclick = async () => {
      if (btn.disabled) return;
      const proposalId = btn.dataset.ntVoteOpp!;
      btn.disabled = true;
      let reloaded = false;
      try {
        const adRes = await runAdsgramBlock(isU21 ? 'nt_u21_vote_opp' : 'nt_vote_opp', isU21 ? 'Голосование за соперника сборной U21' : 'Голосование за соперника сборной России');
        if (!adRes) {
          reloadNational();
          reloaded = true;
          return;
        }
        const res = await api('/national/vote-opponent', { team: activeTeamType, proposalId, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка голосования', true);
        reloadNational();
        reloaded = true;
      } finally {
        if (!reloaded && document.body.contains(btn)) btn.disabled = false;
      }
    };
  });

  container.querySelectorAll('[data-nt-vote-opp-mgram]').forEach((b) => {
    const btn = b as HTMLButtonElement;
    if (btn.disabled) return;
    btn.onclick = async () => {
      if (btn.disabled) return;
      const proposalId = btn.dataset.ntVoteOppMgram!;
      btn.disabled = true;
      btn.dataset.busy = '1';
      let reloaded = false;
      try {
        const adRes = await runMgramBlock(isU21 ? 'nt_u21_vote_opp' : 'nt_vote_opp', isU21 ? 'MGRAM · Голос за соперника U21' : 'MGRAM · Голос за соперника');
        if (!adRes) return;
        const res = await api('/national/vote-opponent', { team: activeTeamType, proposalId, adProof: adRes.adProof });
        toast(res.message);
        reloadNational();
        reloaded = true;
      } catch (err: any) {
        toast(err?.message || 'Ошибка голосования (MGRAM)', true);
      } finally {
        delete btn.dataset.busy;
        if (!reloaded && document.body.contains(btn)) btn.disabled = false;
        startMgramCooldownTick();
      }
    };
  });
  startMgramCooldownTick();

  container.querySelectorAll('[data-nt-del-opp]').forEach((b) => {
    const btn = b as HTMLButtonElement;
    btn.onclick = async () => {
      const proposalId = btn.dataset.ntDelOpp!;
      if (!proposalId) return;
      btn.disabled = true;
      try {
        const res = await api('/admin/national/proposal/opponent/delete', { team: activeTeamType, proposalId });
        toast(res.message || 'Вариант соперника удалён');
        reloadNational();
      } catch (err: any) {
        toast(err?.message || 'Не удалось удалить вариант соперника', true);
        if (document.body.contains(btn)) btn.disabled = false;
      }
    };
  });

  container.querySelectorAll('[data-nt-pick-opp]').forEach((b) => {
    (b as HTMLButtonElement).onclick = () => {
      const inp = document.getElementById('nt_opp') as HTMLInputElement | null;
      if (inp) {
        inp.value = (b as HTMLElement).dataset.ntPickOpp!;
        inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
        toast(`Соперник «${inp.value}» подставлен в форму матча`);
      }
    };
  });
}

// ─── Admin Settings Adsgram Block Panel ───────────────────────────────────────
export function renderAdminAdsSettingsHtml(ov: any, e: (s: any) => string): string {
  const defs = ov.settings?.adsgramBlockDefs || [];
  const blocks = ov.settings?.adsgramBlocks || {};
  if (!defs.length) return '';
  const baseUrl = String(ov.settings?.appBaseUrl || ov.settings?.siteUrl || (typeof location !== 'undefined' ? location.origin : '')).replace(/\/+$/, '');
  const sdkRewardUrl = baseUrl ? `${baseUrl}/api/ads/sdk-reward?userid=[userId]` : '/api/ads/sdk-reward?userid=[userId]';
  const isBlockOk = (_d: any, val: string) => {
    const v = String(val || '').trim();
    return isRealConfiguredSdkBlockId(v);
  };

  return `
    <div class="panel" style="margin-top:16px">
      <h3>Рекламная сеть Adsgram (отдельный Block ID для каждой кнопки)</h3>
      <p class="small muted" style="margin:0 0 10px">Укажите реальные Block ID из личного кабинета Adsgram: числовой ID (<code>62768</code> — Reward), <code>int-12345</code> (Interstitial) или <code>task-12345</code> (Task). По правилам Adsgram на одно Mini App допускается не более 1 блока типа Task — один и тот же <code>task-...</code> можно указать в обоих полях для баннерных заданий.</p>
      <div class="grid g2">
        ${defs.map((d: any) => {
          const curVal = String(blocks[d.key] || d.defaultBlockId);
          const ok = isBlockOk(d, curVal);
          return `
          <label class="small" style="display:block">
            <span style="display:flex;justify-content:space-between;gap:6px;align-items:center">
              <span>${e(d.label)}</span>
              <span style="font-size:11px;font-weight:700;color:${ok ? '#15803d' : '#b91c1c'}">${ok ? '✓ Подключён' : '✕ Заглушка'}</span>
            </span>
            <input id="ads_blk_${e(d.key)}" value="${e(curVal)}" style="width:100%;margin-top:4px;font-family:monospace">
          </label>`;
        }).join('')}
      </div>

      <div style="margin-top:14px;padding:12px 14px;background:var(--soft);border:1px solid var(--line);border-radius:10px">
        <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">Серверная проверка Mini App SDK (S2S Reward URL)</div>
        <div class="small muted" style="line-height:1.5;margin-bottom:8px">
          <b>SDK Reward URL</b> (необязательно; включайте галочку ниже только если прописали этот URL во всех Reward-блоках в кабинете Adsgram):<br>
          <code style="user-select:all;word-break:break-all">${e(sdkRewardUrl)}</code>
        </div>
        <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="ads_require_s2s" ${ov.settings?.requireAdsgramS2S ? 'checked' : ''} style="width:auto">
          <span>Требовать строгое S2S-подтверждение от сервера Adsgram (Reward URL) для мини-приложения</span>
        </label>
      </div>

      <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div class="small muted">Наградить Топ-3 Лиги прогнозов по итогам текущего сезона (€1 250 000 + 10 мон. + Кубок / €500 000 + 5 мон. / €250 000 + 3 мон.)</div>
        <button type="button" class="btn alt sm" id="btn_award_pred_season">Выдать призы Лиги прогнозов</button>
      </div>
    </div>
  `;
}

export function collectAdminAdsBlocks(ov: any): Record<string, string> {
  const defs = ov.settings?.adsgramBlockDefs || [];
  const out: Record<string, string> = {};
  for (const d of defs) {
    const inp = document.getElementById('ads_blk_' + d.key) as HTMLInputElement | null;
    if (inp && inp.value.trim()) out[d.key] = inp.value.trim();
  }
  return out;
}

export function collectAdminAdsRequireS2S(): boolean {
  const inp = document.getElementById('ads_require_s2s') as HTMLInputElement | null;
  return !!inp?.checked;
}

// ─── Admin Tab: Personal Ads Cabinet ("Реклама") ──────────────────────────────
let ADM_ADS_SUBTAB: 'overview' | 'clubs' | 'wallets' | 'logs' | 'settings' = 'overview';
let ADM_ADS_CLUB_Q = '';
let ADM_ADS_CLUB_COMP = 'all';
let ADM_ADS_WALLET_Q = '';
let ADM_ADS_LOG_TYPE = 'all';
let ADM_ADS_LOG_Q = '';
let LAST_TEST_RESULT: { blockKey: string; ok: boolean; msg: string; ts: number } | null = null;

function fmtRelTime(ts: number): string {
  if (!ts) return '—';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return `${diffSec}с назад`;
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}м назад`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}ч назад`;
  return new Date(ts).toLocaleDateString('ru-RU');
}

function formatBadgeHtml(sdkType: string): string {
  if (sdkType === 'interstitial') return '<span class="adcab-badge info">Interstitial (int-)</span>';
  if (sdkType === 'task') return '<span class="adcab-badge warn">Task (task-)</span>';
  return '<span class="adcab-badge ok">Rewarded</span>';
}

function catLabelRu(cat: string): string {
  switch (cat) {
    case 'sponsors': return 'Спонсоры / РФС';
    case 'friendly': return 'Товарищеские';
    case 'predictions': return 'Лига прогнозов';
    case 'national': return 'Сборная России';
    case 'interview': return 'Интервью';
    case 'transfers': return 'Трансферы';
    case 'morale': return 'Настроение и состав';
    case 'logistics': return 'Логистика выездов';
    case 'community': return 'Работа с обществом';
    case 'fan_awards': return 'Зрительские симпатии';
    default: return cat;
  }
}

export async function renderAdminAdsTab(ab: HTMLElement, ov: any, _reloadAdmin: () => void) {
  ensureExtStyles();
  const { api, act, e, toast } = B();

  ab.innerHTML = '<div class="panel">Загрузка личного кабинета рекламы Adsgram…</div>';

  let dash: any;
  try {
    dash = await api('/admin/ads/dashboard');
  } catch (err: any) {
    ab.innerHTML = `<div class="panel warn">Не удалось загрузить статистику рекламы: ${e(err?.message || 'Ошибка сервера')}</div>`;
    return;
  }

  const paint = () => {
    const k = dash.kpis || {};
    const cfg = dash.config || {};
    const fmt = dash.formatStats || {};
    const uniqueTaskIds: string[] = Array.isArray(cfg.uniqueTaskIds) ? cfg.uniqueTaskIds : [];
    const taskRuleOk = uniqueTaskIds.length <= 1;

    const approvalRateTotal = (k.totalSponsorApprovals + k.totalSponsorDeclines) > 0
      ? Math.round((k.totalSponsorApprovals / (k.totalSponsorApprovals + k.totalSponsorDeclines)) * 100)
      : 95;

    const heroHtml = `
      <div class="adcab-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <h2>Личный кабинет рекламы</h2>
            <span class="adcab-badge ${cfg.requireAdsgramS2S ? 'ok' : 'muted'}">S2S: ${cfg.requireAdsgramS2S ? 'Строгий режим ВКЛ' : 'Клиентский режим'}</span>
            <span class="adcab-badge ${taskRuleOk ? 'ok' : 'err'}">Task-блоков: ${uniqueTaskIds.length}/1</span>
          </div>
          <div class="adcab-hero-sub">
            Полная аналитика по всем ${(dash.blocksTable || []).length} рекламным блокам Adsgram, выплатам клубам в евро, начислению монет болельщикам, активным сессиям, S2S-подтверждениям и логам ошибок SDK.
          </div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn sm" id="adcab_refresh" style="background:#f0c419;color:#0d2f21;font-weight:700">🔄 Обновить</button>
          <button type="button" class="btn sm alt" id="adcab_clear_logs">🧹 Очистить журнал</button>
        </div>
      </div>

      ${!taskRuleOk ? `
        <div class="warn" style="margin-bottom:14px">
          <b>⚠️ Внимание по правилам Adsgram:</b> сейчас указано <b>${uniqueTaskIds.length}</b> разных ID формата <code>task-*</code> (${uniqueTaskIds.map((x) => `<code>${e(x)}</code>`).join(', ')}).
          Adsgram разрешает только <b>1 блок типа Task на одно Mini App</b>. Укажите один и тот же <code>task-...</code> во всех Task-полях во вкладке «Настройки блоков», иначе лишние блоки не будут отдавать рекламу!
        </div>
      ` : ''}

      <div class="adcab-kpis">
        <div class="adcab-kpi">
          <span class="adcab-kpi-lbl">Просмотров завершено</span>
          <span class="adcab-kpi-val">${Number(k.totalCompleted || 0).toLocaleString('ru-RU')}</span>
          <span class="adcab-kpi-sub">За сессию: ${k.totalCompletedSession || 0} / ${k.totalStartedSession || 0} запусков</span>
        </div>
        <div class="adcab-kpi">
          <span class="adcab-kpi-lbl">Выплачено клубам</span>
          <span class="adcab-kpi-val" style="color:#15803d">${fmtEuro(k.totalEurAllTime || 0)}</span>
          <span class="adcab-kpi-sub">За 24ч: ${fmtEuro(k.totalEurCycle || 0)} · Одобрено ${approvalRateTotal}%</span>
        </div>
        <div class="adcab-kpi">
          <span class="adcab-kpi-lbl">Монет с рекламы</span>
          <span class="adcab-kpi-val" style="color:#b45309">${Number(k.totalCoinsIssuedByAds || 0).toLocaleString('ru-RU')}</span>
          <span class="adcab-kpi-sub">На руках: ${fmtCoins(k.totalCoinsInCirculation || 0)} мон. (${k.totalWallets || 0} чел.)</span>
        </div>
        <div class="adcab-kpi">
          <span class="adcab-kpi-lbl">Конверсия показа</span>
          <span class="adcab-kpi-val">${k.completionRatePct !== null && k.completionRatePct !== undefined ? k.completionRatePct + '%' : '—'}</span>
          <span class="adcab-kpi-sub">Ошибок: ${k.totalErrorsSession || 0} · Пропусков: ${k.totalCancelsSession || 0}</span>
        </div>
        <div class="adcab-kpi">
          <span class="adcab-kpi-lbl">S2S Callbacks</span>
          <span class="adcab-kpi-val">${k.s2sReceivedSession || 0}</span>
          <span class="adcab-kpi-sub">Совпало с сессиями: ${k.s2sMatchedSession || 0}</span>
        </div>
        <div class="adcab-kpi">
          <span class="adcab-kpi-lbl">Активность сейчас</span>
          <span class="adcab-kpi-val">${k.activeSessionsCount || 0}</span>
          <span class="adcab-kpi-sub">Клубов в 24ч цикле: ${k.activeClubsInCycleCount || 0}</span>
        </div>
      </div>

      <div class="adcab-subtabs">
        <button type="button" data-adcab-tab="overview" class="${ADM_ADS_SUBTAB === 'overview' ? 'on' : ''}">📊 Обзор и блоки (${(dash.blocksTable || []).length})</button>
        <button type="button" data-adcab-tab="clubs" class="${ADM_ADS_SUBTAB === 'clubs' ? 'on' : ''}">🏢 Клубы и спонсоры (${(dash.clubsTable || []).length})</button>
        <button type="button" data-adcab-tab="wallets" class="${ADM_ADS_SUBTAB === 'wallets' ? 'on' : ''}">🪙 Игроки и монеты (${(dash.walletsTable || []).length})</button>
        <button type="button" data-adcab-tab="logs" class="${ADM_ADS_SUBTAB === 'logs' ? 'on' : ''}">📜 Журнал и S2S (${(dash.recentEvents || []).length})</button>
        <button type="button" data-adcab-tab="settings" class="${ADM_ADS_SUBTAB === 'settings' ? 'on' : ''}">⚙️ Настройки блоков</button>
      </div>
    `;

    let bodyHtml = '';

    if (ADM_ADS_SUBTAB === 'overview') {
      const renderFmtCard = (title: string, subtitle: string, fObj: any, badgeCls: string) => {
        const conv = fObj?.startedSession > 0 ? Math.round((fObj.completedSession / fObj.startedSession) * 100) + '%' : '—';
        return `
          <div class="panel" style="margin-bottom:0">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
              <b style="font-size:14.5px">${e(title)}</b>
              <span class="adcab-badge ${badgeCls}">${fObj?.configured || 0}/${fObj?.blocks || 0} ID</span>
            </div>
            <div class="small muted" style="margin-bottom:10px">${e(subtitle)}</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;background:var(--soft);padding:8px;border-radius:8px;font-variant-numeric:tabular-nums">
              <div><div class="small muted">Всего</div><b>${fObj?.completed || 0}</b></div>
              <div><div class="small muted">Запуски/Ок</div><b>${fObj?.startedSession || 0}/${fObj?.completedSession || 0}</b></div>
              <div><div class="small muted">Ошибки / %</div><b>${fObj?.errorsSession || 0} · ${conv}</b></div>
            </div>
          </div>`;
      };

      const topErrors: any[] = dash.topErrorReasons || [];
      const sponsorsBr: any[] = dash.sponsorsBreakdown || [];
      const blocksTable: any[] = dash.blocksTable || [];

      bodyHtml = `
        <div class="adcab-fmt-grid">
          ${renderFmtCard('Rewarded (Видео)', 'Числовой Block ID · 15–30с видео с обязательным досмотром', fmt.reward, 'ok')}
          ${renderFmtCard('Interstitial (int-)', 'Префикс int- · Короткие полноэкранные блоки 5–10с', fmt.interstitial, 'info')}
          ${renderFmtCard('Task (task-)', 'Префикс task- · Карточка задания с переходом (макс. 1 на App)', fmt.task, 'warn')}
        </div>

        ${LAST_TEST_RESULT ? `
          <div class="panel" style="border-left:4px solid ${LAST_TEST_RESULT.ok ? '#16a34a' : '#dc2626'};background:${LAST_TEST_RESULT.ok ? '#f0fdf4' : '#fef2f2'};margin-bottom:14px">
            <div class="row sp" style="gap:8px;align-items:center">
              <div>
                <b>Тест блока <code>${e(LAST_TEST_RESULT.blockKey)}</code> (${new Date(LAST_TEST_RESULT.ts).toLocaleTimeString('ru-RU')}):</b>
                <span>${e(LAST_TEST_RESULT.msg)}</span>
              </div>
              <button type="button" class="btn sm alt" id="adcab_close_test">Скрыть</button>
            </div>
          </div>
        ` : ''}

        <div class="panel">
          <h3 style="margin:0 0 10px">Выручка клубов по источникам (за всё время)</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
            ${sponsorsBr.map((sp) => `
              <div style="border:1px solid var(--line);border-top:3px solid ${e(sp.accentColor)};border-radius:10px;padding:11px 13px;background:#fff;font-variant-numeric:tabular-nums">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
                  <b style="font-size:14px">${e(sp.name)}</b>
                  <code class="small">${e(sp.blockId)}</code>
                </div>
                <div style="font:700 18px Unbounded,sans-serif;color:#15803d;margin:4px 0">${fmtEuro(sp.eur)}</div>
                <div class="small muted">Одобрено: <b>${sp.approved}</b>${sp.declined ? ` · Отказ (5%): <b>${sp.declined}</b>` : ''}</div>
                <div class="small muted">Посл.: ${fmtRelTime(sp.lastAt)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        ${topErrors.length ? `
          <div class="panel" style="border-left:4px solid #f59e0b;background:#fffbeb">
            <h3 style="margin:0 0 8px;color:#92400e">Частые причины отказов и ошибок SDK (текущая сессия сервера)</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              ${topErrors.map((er) => `
                <span class="adcab-badge warn" style="white-space:normal;padding:5px 10px">
                  <b>${er.count}×</b> ${e(er.reason)}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${(() => {
          const fly = cfg.flyero || {};
          const mg = cfg.mgram || {};
          const lnk = cfg.linkni || {};
          return `
            <div class="grid g2" style="margin-bottom:14px">
              <div class="panel" style="margin-bottom:0;border-top:3px solid ${fly.configured ? '#16a34a' : '#f59e0b'}">
                <div class="row sp" style="gap:8px;margin-bottom:6px">
                  <h3 style="margin:0">Flyer (при запуске · 1 подписка раз в ${Number.isFinite(Number(fly.intervalHours)) ? Number(fly.intervalHours) : 24}ч)</h3>
                  <span class="adcab-badge ${fly.configured ? 'ok' : 'warn'}">${fly.configured ? '✓ Ключ найден' : '✕ Ключ не задан'}</span>
                </div>
                <div class="small muted" style="line-height:1.45;margin-bottom:10px">
                  Ключ читается из файла <code>secrets</code> / <code>secrets.json</code> (переменная <code>flyeroApiKey</code>) в корне проекта.<br>
                  Webhook URL для Flyer (необязательно): <code style="user-select:all;word-break:break-all">${e(fly.webhookUrl || '/api/ads/flyero/webhook')}</code>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;background:var(--soft);padding:8px;border-radius:8px;margin-bottom:10px;font-variant-numeric:tabular-nums">
                  <div><div class="small muted">Показов</div><b>${fly.shown || 0}</b></div>
                  <div><div class="small muted">Пройдено</div><b>${fly.completed || 0}</b></div>
                  <div><div class="small muted">Активных проп.</div><b>${fly.passedUsersCount || 0}</b></div>
                </div>
                <div class="row" style="gap:8px;flex-wrap:wrap">
                  <button type="button" class="btn alt sm" id="adcab_test_flyero">▶ Проверить Flyer API</button>
                  <button type="button" class="btn alt sm" id="adcab_reset_flyero">🔄 Сбросить перерывы</button>
                  <button type="button" class="btn alt sm" id="adcab_copy_flyero_wh">📋 Копировать Webhook</button>
                </div>
              </div>

              <div class="panel" style="margin-bottom:0;border-top:3px solid ${mg.configured ? '#6d28d9' : '#f59e0b'}">
                <div class="row sp" style="gap:8px;margin-bottom:6px">
                  <h3 style="margin:0">⚡ MGRAM (отдельно от Adsgram · пауза 2с)</h3>
                  <span class="adcab-badge ${mg.configured ? 'ok' : 'warn'}">${mg.configured ? '✓ Токен найден' : '✕ Токен не задан'}</span>
                </div>
                <div class="small muted" style="line-height:1.45;margin-bottom:10px">
                  Токен читается из файла секретов (переменная <code>mgramApiKey</code>). Просмотры MGRAM считаются отдельно и не идут в счёт Adsgram.<br>
                  Webhook URL для MGRAM: <code style="user-select:all;word-break:break-all">${e(mg.webhookUrl || '/api/ads/mgram/webhook')}</code>
                </div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;background:var(--soft);padding:8px;border-radius:8px;margin-bottom:10px;font-variant-numeric:tabular-nums">
                  <div><div class="small muted">Показов</div><b>${mg.shown || 0}</b></div>
                  <div><div class="small muted">Выполнено</div><b>${mg.completed || 0}</b></div>
                  <div><div class="small muted">Выплачено</div><b>${fmtEuro(mg.eur || 0)}</b></div>
                  <div><div class="small muted">Монеты</div><b>${mg.coins || 0}</b></div>
                </div>
                <div class="row" style="gap:8px;flex-wrap:wrap">
                  <button type="button" class="btn alt sm" id="adcab_test_mgram">▶ Проверить MGRAM API</button>
                  <button type="button" class="btn alt sm" id="adcab_copy_mgram_wh">📋 Копировать Webhook</button>
                </div>
              </div>
            </div>
            <div class="panel" style="margin-bottom:14px;border-top:3px solid #2563eb">
              <div class="row sp" style="gap:8px;margin-bottom:6px">
                <h3 style="margin:0">Linkni (Спонсоры и Прогнозы)</h3>
                <span class="adcab-badge ${lnk.enabled !== false ? 'info' : 'muted'}">sell_code: <code>${e(lnk.sellCode || '12t3d')}</code></span>
              </div>
              <div class="small muted" style="line-height:1.45;margin-bottom:8px">
                Webhook URL для настроек Linkni:<br>
                <code style="user-select:all;word-break:break-all">${e(lnk.webhookUrl || '/webhook')}</code>
              </div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;text-align:center;background:var(--soft);padding:8px;border-radius:8px;margin-bottom:10px;font-variant-numeric:tabular-nums">
                <div><div class="small muted">Спонсоры Linkni</div><b>${lnk.sponsorCompleted || 0} (${fmtEuro(lnk.sponsorEur || 0)})</b></div>
                <div><div class="small muted">Прогнозы Linkni</div><b>${lnk.predictionsCompleted || 0} (${lnk.predictionsCoins || 0} мон.)</b></div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <button type="button" class="btn alt sm" id="adcab_test_linkni">▶ Проверить Linkni API</button>
                <button type="button" class="btn alt sm" id="adcab_copy_linkni_wh">📋 Копировать Webhook</button>
              </div>
            </div>
          `;
        })()}

        <div class="panel">
          <div class="row sp" style="margin-bottom:10px;flex-wrap:wrap;gap:8px">
            <div>
              <h3 style="margin:0 0 2px">Все рекламные блоки приложения (${blocksTable.length})</h3>
              <div class="small muted">Нажмите «▶ Тест» внутри Telegram Mini App для проверки выдачи рекламы конкретного блока без начисления баланса.</div>
            </div>
          </div>
          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th class="l">Блок и категория</th>
                  <th class="l">Block ID</th>
                  <th>Формат</th>
                  <th class="l">Награда / Лимит</th>
                  <th>Заверш. всего</th>
                  <th>Запуски / Ош.</th>
                  <th>Выдано</th>
                  <th>Посл.</th>
                  <th>Проверка</th>
                </tr>
              </thead>
              <tbody style="font-variant-numeric:tabular-nums">
                ${blocksTable.map((b) => {
                  const issued = b.eur > 0 ? fmtEuro(b.eur) : b.coins > 0 ? `${b.coins} мон.` : '—';
                  return `
                    <tr>
                      <td class="l" style="min-width:210px">
                        <div style="font-weight:700">${e(b.label)}</div>
                        <div class="small muted">${e(catLabelRu(b.category))} · key: <code>${e(b.key)}</code></div>
                      </td>
                      <td class="l">
                        <code style="font-weight:700">${e(b.blockId)}</code>
                        <div class="small">${b.configured ? '<span style="color:#15803d">✓ Активен</span>' : '<span style="color:#b91c1c">✕ Заглушка</span>'}</div>
                      </td>
                      <td>${formatBadgeHtml(b.sdkType)}</td>
                      <td class="l small">${e(b.rewardLabel)}<div class="muted">лимит: ${b.maxPerCycle > 0 ? `${b.maxPerCycle}/цикл` : 'безлимит'}</div></td>
                      <td><b>${b.completed}</b>${b.declinedCount ? `<div class="small muted">отказ: ${b.declinedCount}</div>` : ''}</td>
                      <td>
                        <div>${b.sessionStarted} / ${b.sessionCompleted}</div>
                        <div class="small ${(b.sessionErrors + b.sessionCancels) > 0 ? 'warn' : 'muted'}" style="padding:0;background:none;border:0">ош:${b.sessionErrors} · отм:${b.sessionCancels}</div>
                      </td>
                      <td><b>${issued}</b></td>
                      <td class="small muted">${fmtRelTime(b.lastAt)}</td>
                      <td>
                        <button type="button" class="btn alt sm" data-adcab-test="${e(b.key)}" data-adcab-lbl="${e(b.label)}">▶ Тест</button>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (ADM_ADS_SUBTAB === 'clubs') {
      const q = ADM_ADS_CLUB_Q.trim().toLowerCase();
      const clubs: any[] = (dash.clubsTable || []).filter((c: any) => {
        if (ADM_ADS_CLUB_COMP !== 'all' && c.comp !== ADM_ADS_CLUB_COMP) return false;
        if (q && !String(c.name || '').toLowerCase().includes(q)) return false;
        return true;
      });
      bodyHtml = `
        <div class="panel">
          <div class="row sp" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <div class="row" style="gap:6px;flex-wrap:wrap">
              ${[['all', 'Все лиги'], ['rpl', 'РПЛ'], ['fnl', 'Первая лига'], ['fnl2', '2-я лига']].map(([cid, cname]) => `
                <button type="button" class="btn sm ${ADM_ADS_CLUB_COMP === cid ? '' : 'alt'}" data-adcab-ccomp="${cid}">${cname}</button>
              `).join('')}
            </div>
            <input id="adcab_club_q" value="${e(ADM_ADS_CLUB_Q)}" placeholder="Поиск клуба…" style="max-width:240px">
          </div>
          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th class="l">Клуб</th>
                  <th>Спонсоры (30)</th>
                  <th>РФС (€1000)</th>
                  <th>Товар.</th>
                  <th>За 24ч</th>
                  <th>Всего с рекл.</th>
                  <th class="l">Статус / Сброс</th>
                </tr>
              </thead>
              <tbody style="font-variant-numeric:tabular-nums">
                ${clubs.map((c) => {
                  const cdTxt = c.activeCooldownMs > 0 ? `КД ${fmtShortCooldown(c.activeCooldownMs)}` : '';
                  const resetTxt = c.cycleActive && c.remainingMs > 0 ? `Сброс ${fmtCountdown(c.remainingMs)}` : 'Цикл свободен';
                  const spViews = Number(c.sponsorViews ?? c.gazpromViews ?? 0);
                  const spDeclined = Number(c.sponsorDeclined ?? c.gazpromDeclined ?? 0);
                  return `
                    <tr>
                      <td class="l">
                        <div class="t-cell">
                          ${c.logo ? `<img class="t-logo" src="${e(c.logo)}" alt="">` : ''}
                          <div>
                            <b>${e(c.name)}</b>
                            <div class="small muted">${e(c.compName)} · Бюджет: ${fmtEuro(c.budget)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <b>${spViews}/30</b>
                        <div class="small muted">Г:${c.gazpromViews || 0} · Т:${c.tbankViews || 0} · А:${c.aeroflotViews || 0}${spDeclined ? ` · отк:${spDeclined}` : ''}</div>
                      </td>
                      <td>
                        <div><b>${c.totalViewsCycle}/30</b></div>
                        <div class="small">${c.rfsClaimed ? `<span style="color:#15803d;font-weight:700">Бонус (${c.rfsExtraViews}/30)</span>` : c.rfsUnlocked ? '<span style="color:#0284c7">Открыт</span>' : '<span class="muted">закрыт</span>'}</div>
                      </td>
                      <td><b>${c.friendlyAdsTotal}</b></td>
                      <td><b>${fmtEuro(c.earnedEurCycle + c.rfsEarnedEurCycle)}</b></td>
                      <td><b style="color:#15803d">${fmtEuro(c.allTimeAdEur)}</b><div class="small muted">${c.allTimeAdTxCount} выпл.</div></td>
                      <td class="l small">
                        <div>${resetTxt}</div>
                        ${cdTxt ? `<div style="color:#b45309;font-weight:600">${cdTxt}</div>` : `<div class="muted">Посл.: ${fmtRelTime(c.lastAdAt)}</div>`}
                      </td>
                    </tr>`;
                }).join('') || '<tr><td colspan="7" class="empty">Клубы не найдены</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (ADM_ADS_SUBTAB === 'wallets') {
      const q = ADM_ADS_WALLET_Q.trim().toLowerCase();
      const wallets: any[] = (dash.walletsTable || []).filter((w: any) => {
        if (!q) return true;
        return `${w.displayName} ${w.tgId} ${w.telegramUsername} ${w.teamName}`.toLowerCase().includes(q);
      });
      bodyHtml = `
        <div class="panel">
          <div class="row sp" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <div>
              <h3 style="margin:0 0 2px">Кошельки болельщиков и владельцев (Лига прогнозов)</h3>
              <div class="small muted">Показывается баланс монет, сколько получено всего и активность по рекламным блокам монет за текущие 24 часа.</div>
            </div>
            <input id="adcab_wallet_q" value="${e(ADM_ADS_WALLET_Q)}" placeholder="Поиск по имени, @username, TG ID…" style="max-width:260px">
          </div>
          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th class="l">Пользователь</th>
                  <th class="l">Telegram</th>
                  <th>Баланс</th>
                  <th>Всего заработано</th>
                  <th>За 24ч (+1 / +2 / +3)</th>
                  <th class="l">Последний просмотр</th>
                </tr>
              </thead>
              <tbody style="font-variant-numeric:tabular-nums">
                ${wallets.map((w) => `
                  <tr>
                    <td class="l">
                      <div class="t-cell">
                        ${w.photoUrl ? `<img src="${e(w.photoUrl)}" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover">` : ''}
                        <div>
                          <b>${e(w.displayName)}</b>
                          <div class="small muted">${w.teamName ? `Клуб: ${e(w.teamName)}` : (w.profileKind === 'admin' ? 'Администратор' : 'Болельщик')}</div>
                        </div>
                      </div>
                    </td>
                    <td class="l small">
                      ${w.tgId ? `<code>${e(w.tgId)}</code>` : '<span class="muted">Браузер</span>'}
                      ${w.telegramUsername ? `<div>@${e(w.telegramUsername)}</div>` : ''}
                    </td>
                    <td><b style="color:#b45309">${fmtCoins(w.coins)} мон.</b></td>
                    <td><b>${fmtCoins(w.totalEarnedCoins)}</b> <span class="small muted">(~${fmtCoins(w.earnedAdEst)} с рекл.)</span></td>
                    <td><b>${w.cycleTotal}</b> <span class="small muted">(${w.cycleShort} / ${w.cycleBanner} / ${w.cycleLong})</span></td>
                    <td class="l small muted">${fmtRelTime(w.lastAdAt)}</td>
                  </tr>`).join('') || '<tr><td colspan="6" class="empty">Кошельки не найдены</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (ADM_ADS_SUBTAB === 'logs') {
      const q = ADM_ADS_LOG_Q.trim().toLowerCase();
      const events: any[] = (dash.recentEvents || []).filter((ev: any) => {
        if (ADM_ADS_LOG_TYPE !== 'all' && ev.type !== ADM_ADS_LOG_TYPE) return false;
        if (q) {
          const hay = `${ev.actorLabel} ${ev.blockKey} ${ev.blockId} ${ev.tgId} ${ev.detail}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      const activeSess: any[] = dash.activeSessions || [];
      const s2sList: any[] = dash.recentS2S || [];

      const evBadge = (tp: string) => {
        if (tp === 'credit') return '<span class="adcab-badge ok">💰 Начислено</span>';
        if (tp === 'complete') return '<span class="adcab-badge ok">✅ Досмотрено</span>';
        if (tp === 'start') return '<span class="adcab-badge info">▶ Запуск</span>';
        if (tp === 's2s') return '<span class="adcab-badge info">🔗 S2S Webhook</span>';
        if (tp === 'cancel') return '<span class="adcab-badge warn">⏭ Отмена/Пропуск</span>';
        return '<span class="adcab-badge err">❌ Ошибка</span>';
      };

      bodyHtml = `
        <div class="grid g2">
          <div class="panel" style="margin-bottom:0">
            <h3 style="margin:0 0 6px">Активные просмотры прямо сейчас (${activeSess.length})</h3>
            <div class="small muted" style="margin-bottom:10px">Сессии в окне последних 15 минут, ещё не использованные для действия.</div>
            ${activeSess.length ? `
              <div class="wrap">
                <table>
                  <thead><tr><th class="l">Кто</th><th class="l">Блок</th><th>Прошло</th><th>Статус</th></tr></thead>
                  <tbody style="font-variant-numeric:tabular-nums">
                    ${activeSess.map((s) => `
                      <tr>
                        <td class="l small"><b>${e(s.actorLabel)}</b>${s.tgId ? ` <span class="muted">#${e(s.tgId)}</span>` : ''}</td>
                        <td class="l small"><code>${e(s.blockId)}</code> <span class="muted">(${e(s.blockKey)})</span></td>
                        <td>${s.elapsedSec}с</td>
                        <td>${s.verified ? '<span class="adcab-badge ok">Подтверждена</span>' : s.s2sConfirmed ? '<span class="adcab-badge info">S2S есть</span>' : '<span class="adcab-badge muted">Смотрит</span>'}</td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            ` : '<div class="small muted">Сейчас нет активных рекламных сессий.</div>'}
          </div>

          <div class="panel" style="margin-bottom:0">
            <h3 style="margin:0 0 6px">S2S Reward URL и входящие отклики (${s2sList.length})</h3>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:var(--soft);padding:8px 10px;border-radius:8px;border:1px solid var(--line);margin-bottom:10px">
              <code id="adcab_s2s_url" style="font-size:12px;word-break:break-all;flex:1">${e(cfg.sdkRewardUrl)}</code>
              <button type="button" class="btn sm alt" id="adcab_copy_s2s">📋 Копировать</button>
            </div>
            ${s2sList.length ? `
              <div class="wrap" style="max-height:220px;overflow-y:auto">
                <table>
                  <thead><tr><th class="l">Время</th><th class="l">TG ID</th><th class="l">Block ID</th><th>Статус</th></tr></thead>
                  <tbody style="font-variant-numeric:tabular-nums">
                    ${s2sList.slice(0, 25).map((r) => `
                      <tr>
                        <td class="l small">${new Date(r.receivedAt).toLocaleTimeString('ru-RU')}</td>
                        <td class="l"><code>${e(r.tgId)}</code></td>
                        <td class="l"><code>${e(r.blockId || '—')}</code></td>
                        <td>${r.used ? '<span class="adcab-badge ok">Засчитан</span>' : '<span class="adcab-badge info">В ожидании</span>'}</td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            ` : '<div class="small muted">S2S callback-запросы от Adsgram ещё не поступали в этой сессии сервера.</div>'}
          </div>
        </div>

        <div class="panel" style="margin-top:14px">
          <div class="row sp" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <div class="row" style="gap:6px;flex-wrap:wrap">
              ${[
                ['all', 'Все'],
                ['credit', 'Начисления'],
                ['complete', 'Досмотрено'],
                ['error', 'Ошибки / Нет рекламы'],
                ['cancel', 'Отмены / Пропуски'],
                ['s2s', 'S2S'],
                ['start', 'Запуски'],
              ].map(([tp, tl]) => `
                <button type="button" class="btn sm ${ADM_ADS_LOG_TYPE === tp ? '' : 'alt'}" data-adcab-logt="${tp}">${tl}</button>
              `).join('')}
            </div>
            <input id="adcab_log_q" value="${e(ADM_ADS_LOG_Q)}" placeholder="Фильтр: клуб, блок, ошибка, TG ID…" style="max-width:260px">
          </div>

          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th class="l">Время</th>
                  <th>Событие</th>
                  <th class="l">Кто / TG ID</th>
                  <th class="l">Блок (ID)</th>
                  <th class="l">Подробности и причина</th>
                </tr>
              </thead>
              <tbody style="font-variant-numeric:tabular-nums">
                ${events.map((ev) => `
                  <tr>
                    <td class="l small muted" style="white-space:nowrap">${new Date(ev.ts).toLocaleTimeString('ru-RU')}</td>
                    <td>${evBadge(ev.type)}</td>
                    <td class="l small"><b>${e(ev.actorLabel)}</b>${ev.tgId ? `<div class="muted">TG: ${e(ev.tgId)}</div>` : ''}</td>
                    <td class="l small"><code>${e(ev.blockId || '—')}</code><div class="muted">${e(ev.blockKey || '')}</div></td>
                    <td class="l small" style="white-space:normal;min-width:240px">
                      ${e(ev.detail)}
                      ${ev.durationMs ? ` <span class="muted">(${(ev.durationMs / 1000).toFixed(1)}с)</span>` : ''}
                    </td>
                  </tr>`).join('') || '<tr><td colspan="5" class="empty">Событий по выбранному фильтру пока нет.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (ADM_ADS_SUBTAB === 'settings') {
      const defs: any[] = cfg.defs || [];
      const blocksMap = cfg.blocks || {};
      const categories = ['sponsors', 'predictions', 'friendly', 'national', 'interview', 'transfers', 'morale', 'logistics', 'community', 'fan_awards'];

      bodyHtml = `
        <div class="panel">
          <h3 style="margin:0 0 6px">Управление Block ID и проверкой Adsgram</h3>
          <p class="small muted" style="margin:0 0 14px">
            Формат ID в Adsgram: число (<code>62768</code>) — длинная Reward-реклама; <code>int-...</code> — короткий Interstitial; <code>task-...</code> — карточка Task (не более 1 уникального Task-блока на приложение!).
          </p>

          ${categories.map((cat) => {
            const items = defs.filter((d) => d.category === cat);
            if (!items.length) return '';
            return `
              <div style="margin-bottom:16px">
                <div style="font-weight:700;font-size:13.5px;color:#0d2f21;margin-bottom:8px;padding-bottom:4px;border-bottom:1px solid var(--line)">${e(catLabelRu(cat))}</div>
                <div class="grid g2">
                  ${items.map((d) => {
                    const val = String(blocksMap[d.key] || d.defaultBlockId);
                    const ok = isRealConfiguredSdkBlockId(val);
                    return `
                      <label class="small" style="display:block">
                        <span style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                          <span>${e(d.label)}</span>
                          <span style="font-weight:700;color:${ok ? '#15803d' : '#b91c1c'}">${ok ? '✓ Валидный ID' : '✕ Неверный формат'}</span>
                        </span>
                        <input id="adcab_blk_${e(d.key)}" value="${e(val)}" style="width:100%;margin-top:4px;font-family:monospace">
                      </label>`;
                  }).join('')}
                </div>
              </div>`;
          }).join('')}

          <div style="margin-top:12px;padding:12px 14px;background:var(--soft);border:1px solid var(--line);border-radius:10px">
            <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">Серверная проверка Mini App SDK (S2S Reward URL)</div>
            <div class="small muted" style="line-height:1.5;margin-bottom:8px">
              Если включаете строгую проверку — обязательно пропишите этот Reward URL во всех Reward-блоках в кабинете Adsgram:<br>
              <code style="user-select:all;word-break:break-all">${e(cfg.sdkRewardUrl)}</code>
            </div>
            <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="adcab_require_s2s" ${cfg.requireAdsgramS2S ? 'checked' : ''} style="width:auto">
              <span>Требовать строгое S2S-подтверждение от сервера Adsgram (Reward URL) для Reward/Task блоков</span>
            </label>
          </div>

          <div style="margin-top:12px;padding:12px 14px;background:var(--soft);border:1px solid var(--line);border-radius:10px">
            <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">Flyer (1 подписка раз в ${Number.isFinite(Number(cfg.flyero?.intervalHours)) ? Number(cfg.flyero.intervalHours) : 24}ч), MGRAM (безлимит 2с) и Linkni</div>
            <div class="grid g2" style="margin-bottom:10px">
              <label class="small" style="display:block">
                <span>Linkni <code>sell_code</code> или ссылка <code>t.me/linknibot/app?startapp=x_...</code></span>
                <input id="adcab_linkni_sell" value="${e(cfg.linkni?.sellCode || '12t3d')}" style="width:100%;margin-top:4px;font-family:monospace">
              </label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <label class="small" style="display:block">
                  <span>Перерыв Flyer (ч.)</span>
                  <input type="number" min="0" max="168" step="0.5" id="adcab_flyero_hours" value="${Number(cfg.flyero?.intervalHours ?? 24)}" style="width:100%;margin-top:4px">
                </label>
                <label class="small" style="display:block">
                  <span>Подписок за 24ч</span>
                  <select id="adcab_flyero_limit" disabled style="width:100%;margin-top:4px">
                    <option value="1" selected>1 подписка (фикс.)</option>
                  </select>
                </label>
              </div>
            </div>
            <div class="grid g2" style="margin-bottom:10px">
              <div>
                <label class="small" style="display:block">
                  <span>API-ключ Flyer (<code>flyeroApiKey</code> в файле секретов)</span>
                  <input id="adcab_flyero_key" type="password" value="" autocomplete="off" placeholder="${cfg.flyero?.configured ? `${e(cfg.flyero?.keyMasked || '••••')} (задан, пусто — не менять)` : 'Вставьте ключ Flyer API'}" style="width:100%;margin-top:4px;font-family:monospace">
                </label>
                ${cfg.flyero?.configured ? `<label class="small" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:4px"><input type="checkbox" id="adcab_flyero_clear_key" style="width:auto"><span>Очистить ключ Flyer</span></label>` : ''}
              </div>
              <div>
                <label class="small" style="display:block">
                  <span>Токен MGRAM (<code>mgramApiKey</code> в файле секретов)</span>
                  <input id="adcab_mgram_key" type="password" value="" autocomplete="off" placeholder="${cfg.mgram?.configured ? `${e(cfg.mgram?.keyMasked || '••••')} (задан, пусто — не менять)` : 'Вставьте токен MGRAM API'}" style="width:100%;margin-top:4px;font-family:monospace">
                </label>
                ${cfg.mgram?.configured ? `<label class="small" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:4px"><input type="checkbox" id="adcab_mgram_clear_key" style="width:auto"><span>Очистить токен MGRAM</span></label>` : ''}
              </div>
            </div>
            <div class="small muted" style="line-height:1.5;margin-bottom:8px">
              <b>Webhook URL для Flyer:</b> <code style="user-select:all;word-break:break-all">${e(cfg.flyero?.webhookUrl || '/api/ads/flyero/webhook')}</code><br>
              <b>Webhook URL для MGRAM:</b> <code style="user-select:all;word-break:break-all">${e(cfg.mgram?.webhookUrl || '/api/ads/mgram/webhook')}</code><br>
              <b>Webhook URL для Linkni:</b> <code style="user-select:all;word-break:break-all">${e(cfg.linkni?.webhookUrl || '/webhook')}</code><br>
              <b>Ключ Flyer:</b> ${cfg.flyero?.configured ? '<span style="color:#15803d;font-weight:700">✓ Обнаружен (' + e(cfg.flyero?.keyMasked || 'задан') + ')</span>' : '<span style="color:#b45309;font-weight:700">✕ Не задан</span>'} ·
              <b>Токен MGRAM:</b> ${cfg.mgram?.configured ? '<span style="color:#15803d;font-weight:700">✓ Обнаружен (' + e(cfg.mgram?.keyMasked || 'задан') + ')</span>' : '<span style="color:#b45309;font-weight:700">✕ Не задан</span>'}
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" id="adcab_flyero_enabled" ${cfg.flyero?.enabled !== false ? 'checked' : ''} style="width:auto">
                <span>Включить обязательную стартовую рекламу Flyer при запуске</span>
              </label>
              <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" id="adcab_flyero_outside_tg" ${cfg.flyero?.requireOutsideTg ? 'checked' : ''} style="width:auto">
                <span>Требовать Flyer даже при открытии вне Telegram Mini App</span>
              </label>
              <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" id="adcab_mgram_enabled" ${cfg.mgram?.enabled !== false ? 'checked' : ''} style="width:auto">
                <span>Включить рекламу ⚡ MGRAM рядом со всеми кнопками Adsgram (безлимит, пауза 2с)</span>
              </label>
              <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" id="adcab_linkni_enabled" ${cfg.linkni?.enabled !== false ? 'checked' : ''} style="width:auto">
                <span>Включить партнёрскую рекламу Linkni в разделах «Спонсоры» и «Прогноз на тур»</span>
              </label>
            </div>
          </div>

          <div class="row sp" style="margin-top:14px;flex-wrap:wrap;gap:10px">
            <div class="row" style="gap:8px;flex-wrap:wrap">
              <button type="button" class="btn" id="adcab_save_cfg">💾 Сохранить настройки рекламы</button>
              <button type="button" class="btn alt sm" id="adcab_reset_blocks">🔄 Сбросить Block ID по умолчанию</button>
            </div>
            <button type="button" class="btn alt sm" id="adcab_award_pred">🏆 Выдать призы Топ-3 Лиги прогнозов за сезон</button>
          </div>
        </div>
      `;
    }

    ab.innerHTML = heroHtml + bodyHtml;

    // Wire actions
    const refreshBtn = document.getElementById('adcab_refresh');
    if (refreshBtn) refreshBtn.onclick = () => renderAdminAdsTab(ab, ov, _reloadAdmin);

    const clearBtn = document.getElementById('adcab_clear_logs');
    if (clearBtn) {
      clearBtn.onclick = async () => {
        if (!confirm('Очистить журнал рекламных событий и счётчики текущей сессии сервера? (Выплаты в базе не затронутся)')) return;
        await act(() => api('/admin/ads/clear-logs', {}), 'Журнал рекламы очищен');
        renderAdminAdsTab(ab, ov, _reloadAdmin);
      };
    }

    const closeTestBtn = document.getElementById('adcab_close_test');
    if (closeTestBtn) {
      closeTestBtn.onclick = () => {
        LAST_TEST_RESULT = null;
        paint();
      };
    }

    ab.querySelectorAll('[data-adcab-tab]').forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        ADM_ADS_SUBTAB = (b as HTMLElement).dataset.adcabTab as any;
        paint();
      };
    });

    ab.querySelectorAll('[data-adcab-test]').forEach((b) => {
      (b as HTMLButtonElement).onclick = async () => {
        const btn = b as HTMLButtonElement;
        if (btn.disabled) return;
        btn.disabled = true;
        const bk = btn.dataset.adcabTest!;
        const lbl = btn.dataset.adcabLbl || bk;
        try {
          const adRes = await runAdsgramBlock(bk, `Тест блока: ${lbl}`, 'Проверка выдачи Adsgram без начисления наград', { isAdminTest: true });
          LAST_TEST_RESULT = adRes
            ? { blockKey: bk, ok: true, msg: 'Блок отработал успешно, получено подтверждение от сервера!', ts: Date.now() }
            : { blockKey: bk, ok: false, msg: 'Показ не завершён или реклама не выдана (см. детали в «Журнал и S2S»).', ts: Date.now() };
          renderAdminAdsTab(ab, ov, _reloadAdmin);
        } catch (err: any) {
          LAST_TEST_RESULT = { blockKey: bk, ok: false, msg: err?.message || 'Ошибка теста', ts: Date.now() };
          renderAdminAdsTab(ab, ov, _reloadAdmin);
        }
      };
    });

    ab.querySelectorAll('[data-adcab-ccomp]').forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        ADM_ADS_CLUB_COMP = (b as HTMLElement).dataset.adcabCcomp || 'all';
        paint();
      };
    });

    const clubQ = document.getElementById('adcab_club_q') as HTMLInputElement | null;
    if (clubQ) {
      clubQ.oninput = () => {
        ADM_ADS_CLUB_Q = clubQ.value;
        const pos = clubQ.selectionStart ?? ADM_ADS_CLUB_Q.length;
        paint();
        const next = document.getElementById('adcab_club_q') as HTMLInputElement | null;
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch {}
        }
      };
    }

    const walletQ = document.getElementById('adcab_wallet_q') as HTMLInputElement | null;
    if (walletQ) {
      walletQ.oninput = () => {
        ADM_ADS_WALLET_Q = walletQ.value;
        const pos = walletQ.selectionStart ?? ADM_ADS_WALLET_Q.length;
        paint();
        const next = document.getElementById('adcab_wallet_q') as HTMLInputElement | null;
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch {}
        }
      };
    }

    ab.querySelectorAll('[data-adcab-logt]').forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        ADM_ADS_LOG_TYPE = (b as HTMLElement).dataset.adcabLogt || 'all';
        paint();
      };
    });

    const logQ = document.getElementById('adcab_log_q') as HTMLInputElement | null;
    if (logQ) {
      logQ.oninput = () => {
        ADM_ADS_LOG_Q = logQ.value;
        const pos = logQ.selectionStart ?? ADM_ADS_LOG_Q.length;
        paint();
        const next = document.getElementById('adcab_log_q') as HTMLInputElement | null;
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch {}
        }
      };
    }

    const copyS2sBtn = document.getElementById('adcab_copy_s2s');
    if (copyS2sBtn) {
      copyS2sBtn.onclick = () => {
        const u = document.getElementById('adcab_s2s_url')?.textContent || cfg.sdkRewardUrl || '';
        navigator.clipboard?.writeText(u).then(() => toast('Reward URL скопирован')).catch(() => toast('Не удалось скопировать', true));
      };
    }

    const testFlyeroBtn = document.getElementById('adcab_test_flyero') as HTMLButtonElement | null;
    if (testFlyeroBtn) {
      testFlyeroBtn.onclick = async () => {
        testFlyeroBtn.disabled = true;
        try {
          const r = await api('/admin/ads/flyero/test', {
            tgInitData: window.Telegram?.WebApp?.initData || '',
            tgUser: window.Telegram?.WebApp?.initDataUnsafe?.user || null,
          });
          toast(r.message || 'Flyero API работает!');
        } catch (err: any) {
          toast(err?.message || 'Ошибка проверки Flyero API', true);
        } finally {
          if (document.body.contains(testFlyeroBtn)) testFlyeroBtn.disabled = false;
        }
      };
    }

    const resetFlyeroBtn = document.getElementById('adcab_reset_flyero') as HTMLButtonElement | null;
    if (resetFlyeroBtn) {
      resetFlyeroBtn.onclick = async () => {
        resetFlyeroBtn.disabled = true;
        try {
          const r = await api('/admin/ads/flyero/reset-passes', {});
          toast(r.message || 'Перерывы Flyer сброшены');
          renderAdminAdsTab(ab, ov, _reloadAdmin);
        } catch (err: any) {
          toast(err?.message || 'Ошибка сброса перерывов Flyer', true);
        } finally {
          if (document.body.contains(resetFlyeroBtn)) resetFlyeroBtn.disabled = false;
        }
      };
    }

    const copyFlyeroWhBtn = document.getElementById('adcab_copy_flyero_wh');
    if (copyFlyeroWhBtn) {
      copyFlyeroWhBtn.onclick = () => {
        const u = cfg.flyero?.webhookUrl || `${location.origin}/api/ads/flyero/webhook`;
        navigator.clipboard?.writeText(u).then(() => toast('Webhook URL Flyer скопирован')).catch(() => toast('Не удалось скопировать', true));
      };
    }

    const testMgramBtn = document.getElementById('adcab_test_mgram') as HTMLButtonElement | null;
    if (testMgramBtn) {
      testMgramBtn.onclick = async () => {
        testMgramBtn.disabled = true;
        try {
          const r = await api('/admin/ads/mgram/test', {});
          toast(r.message || 'MGRAM API подключён!');
        } catch (err: any) {
          toast(err?.message || 'Ошибка проверки MGRAM API', true);
        } finally {
          if (document.body.contains(testMgramBtn)) testMgramBtn.disabled = false;
        }
      };
    }

    const copyMgramWhBtn = document.getElementById('adcab_copy_mgram_wh');
    if (copyMgramWhBtn) {
      copyMgramWhBtn.onclick = () => {
        const u = cfg.mgram?.webhookUrl || `${location.origin}/api/ads/mgram/webhook`;
        navigator.clipboard?.writeText(u).then(() => toast('Webhook URL MGRAM скопирован')).catch(() => toast('Не удалось скопировать', true));
      };
    }

    const testLinkniBtn = document.getElementById('adcab_test_linkni') as HTMLButtonElement | null;
    if (testLinkniBtn) {
      testLinkniBtn.onclick = async () => {
        testLinkniBtn.disabled = true;
        try {
          const r = await api('/admin/ads/linkni/test', {});
          toast(r.message || 'Linkni API работает!');
        } catch (err: any) {
          toast(err?.message || 'Ошибка проверки Linkni API', true);
        } finally {
          if (document.body.contains(testLinkniBtn)) testLinkniBtn.disabled = false;
        }
      };
    }

    const copyLinkniWhBtn = document.getElementById('adcab_copy_linkni_wh');
    if (copyLinkniWhBtn) {
      copyLinkniWhBtn.onclick = () => {
        const u = cfg.linkni?.webhookUrl || `${location.origin}/webhook`;
        navigator.clipboard?.writeText(u).then(() => toast('Webhook URL Linkni скопирован')).catch(() => toast('Не удалось скопировать', true));
      };
    }

    const saveCfgBtn = document.getElementById('adcab_save_cfg');
    if (saveCfgBtn) {
      saveCfgBtn.onclick = async () => {
        const adsgramBlocks: Record<string, string> = {};
        for (const d of cfg.defs || []) {
          const inp = document.getElementById('ads_blk_' + d.key) as HTMLInputElement | null;
          const inp2 = document.getElementById('adcab_blk_' + d.key) as HTMLInputElement | null;
          const elInp = inp2 || inp;
          if (elInp && elInp.value.trim()) adsgramBlocks[d.key] = elInp.value.trim();
        }
        const requireAdsgramS2S = !!(document.getElementById('adcab_require_s2s') as HTMLInputElement | null)?.checked;
        const linkniSellCode = (document.getElementById('adcab_linkni_sell') as HTMLInputElement | null)?.value?.trim();
        const flyeroIntervalHours = Number((document.getElementById('adcab_flyero_hours') as HTMLInputElement | null)?.value ?? 24);
        const flyeroTasksLimit = Number((document.getElementById('adcab_flyero_limit') as HTMLSelectElement | null)?.value ?? 1);
        const flyeroEnabled = !!(document.getElementById('adcab_flyero_enabled') as HTMLInputElement | null)?.checked;
        const requireFlyeroOutsideTg = !!(document.getElementById('adcab_flyero_outside_tg') as HTMLInputElement | null)?.checked;
        const flyeroApiKey = (document.getElementById('adcab_flyero_key') as HTMLInputElement | null)?.value?.trim() || '';
        const clearFlyeroApiKey = !!(document.getElementById('adcab_flyero_clear_key') as HTMLInputElement | null)?.checked;
        const mgramEnabled = !!(document.getElementById('adcab_mgram_enabled') as HTMLInputElement | null)?.checked;
        const mgramApiKey = (document.getElementById('adcab_mgram_key') as HTMLInputElement | null)?.value?.trim() || '';
        const clearMgramApiKey = !!(document.getElementById('adcab_mgram_clear_key') as HTMLInputElement | null)?.checked;
        const linkniEnabled = !!(document.getElementById('adcab_linkni_enabled') as HTMLInputElement | null)?.checked;
        await act(
          () =>
            api('/admin/ads/settings', {
              adsgramBlocks,
              requireAdsgramS2S,
              ...(linkniSellCode ? { linkniSellCode } : {}),
              flyeroIntervalHours,
              flyeroTasksLimit,
              flyeroEnabled,
              requireFlyeroOutsideTg,
              ...(flyeroApiKey ? { flyeroApiKey } : {}),
              ...(clearFlyeroApiKey ? { clearFlyeroApiKey: true } : {}),
              mgramEnabled,
              ...(mgramApiKey ? { mgramApiKey } : {}),
              ...(clearMgramApiKey ? { clearMgramApiKey: true } : {}),
              linkniEnabled,
            }),
          'Настройки рекламы сохранены'
        );
        renderAdminAdsTab(ab, ov, _reloadAdmin);
      };
    }

    const resetBlocksBtn = document.getElementById('adcab_reset_blocks');
    if (resetBlocksBtn) {
      resetBlocksBtn.onclick = async () => {
        if (!confirm('Сбросить все Adsgram Block ID к значениям по умолчанию из server_ads_predictions.ts?')) return;
        await act(
          () => api('/admin/ads/settings', { resetAdsgramBlocks: true }),
          'Block ID сброшены к значениям по умолчанию'
        );
        renderAdminAdsTab(ab, ov, _reloadAdmin);
      };
    }

    const awardPredBtn = document.getElementById('adcab_award_pred');
    if (awardPredBtn) {
      awardPredBtn.onclick = async () => {
        await act(() => api('/admin/predictions/award-season', {}), 'Призы Лиги прогнозов выданы Топ-3');
      };
    }
  };

  paint();
}

// ─── Admin Tab: Ad Errors ("Ошибка рекламы") ──────────────────────────────────
let ADM_ADERR_CAT = 'all';
let ADM_ADERR_BLK = 'all';
let ADM_ADERR_Q = '';

function adErrCatBadgeCls(cat: string): string {
  switch (cat) {
    case 'no_click':
    case 'too_fast':
    case 's2s_fail':
    case 'sdk_blocked':
    case 'config_block':
      return 'err';
    case 'skip_cancel':
    case 'cooldown':
    case 'limit':
    case 'outside_telegram':
    case 'session_proof':
      return 'warn';
    case 'no_ad':
      return 'info';
    default:
      return 'muted';
  }
}

export async function renderAdminAdErrorsTab(ab: HTMLElement, _ov: any, reloadAdmin: () => void) {
  ensureExtStyles();
  const { api, act, e } = B();

  ab.innerHTML = '<div class="panel">Загрузка журнала ошибок рекламы…</div>';

  let data: any;
  try {
    data = await api('/admin/ads/errors');
  } catch (err: any) {
    ab.innerHTML = `<div class="panel warn">Не удалось загрузить журнал ошибок рекламы: ${e(err?.message || 'Ошибка сервера')}</div>`;
    return;
  }

  const paint = () => {
    const allErrors: any[] = Array.isArray(data.errors) ? data.errors : [];
    const categoryCounts: Record<string, number> = data.categoryCounts || {};
    const categoryLabels: Record<string, string> = data.categoryLabels || {};
    const topMistakes: any[] = Array.isArray(data.topMistakes) ? data.topMistakes : [];
    const blocks: any[] = Array.isArray(data.blocks) ? data.blocks : [];

    const orderedCats = [
      'skip_cancel',
      'no_click',
      'too_fast',
      'cooldown',
      'limit',
      'outside_telegram',
      's2s_fail',
      'no_ad',
      'sdk_blocked',
      'session_proof',
      'config_block',
      'other',
    ].filter((c) => Number(categoryCounts[c] || 0) > 0 || ADM_ADERR_CAT === c);

    const q = ADM_ADERR_Q.trim().toLowerCase();
    const filtered = allErrors.filter((item) => {
      if (ADM_ADERR_CAT !== 'all' && item.category !== ADM_ADERR_CAT) return false;
      if (ADM_ADERR_BLK !== 'all' && item.blockKey !== ADM_ADERR_BLK) return false;
      if (!q) return true;
      const hay = [
        item.actorLabel,
        item.teamName,
        item.tgId,
        item.tgUsername ? '@' + item.tgUsername : '',
        item.blockLabel,
        item.blockId,
        item.blockKey,
        item.categoryLabel,
        item.userMistake,
        item.howToFix,
        item.detail,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    const catButtonsHtml = [
      `<button type="button" data-aderr-cat="all" class="${ADM_ADERR_CAT === 'all' ? 'on' : ''}">Все ошибки (${allErrors.length})</button>`,
      ...orderedCats.map(
        (cat) =>
          `<button type="button" data-aderr-cat="${e(cat)}" class="${ADM_ADERR_CAT === cat ? 'on' : ''}">${e(
            categoryLabels[cat] || cat
          )} (${Number(categoryCounts[cat] || 0)})</button>`
      ),
    ].join('');

    const topHtml = topMistakes.length
      ? `<div class="aderr-topgrid">
          ${topMistakes
            .slice(0, 4)
            .map(
              (m) => `
              <div class="aderr-topcard" data-aderr-top="${e(m.category)}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <span class="adcab-badge err">${e(m.category)}</span>
                  <b style="font-size:15px;color:#991b1b">${Number(m.count || 0)}×</b>
                </div>
                <div class="small" style="margin-top:6px;color:#1e293b;font-weight:600;line-height:1.35">${e(m.label)}</div>
              </div>`
            )
            .join('')}
        </div>`
      : '';

    const rowsHtml = filtered.length
      ? filtered
          .map((item) => {
            const dt = new Date(item.ts || Date.now());
            const timeStr = dt.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const dateStr = dt.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
            const secStr =
              item.durationMs !== undefined && item.durationMs !== null
                ? `${(Number(item.durationMs) / 1000).toFixed(1)} сек`
                : '';
            const clickStr = item.requiresClick
              ? item.clicked
                ? ' · Клик: да'
                : ' · Клик: НЕТ'
              : '';
            const badgeCls = adErrCatBadgeCls(item.category);

            return `
              <tr>
                <td style="white-space:nowrap;vertical-align:top">
                  <div style="font-weight:700">${e(timeStr)}</div>
                  <div class="small muted">${e(dateStr)} · ${e(fmtRelTime(item.ts))}</div>
                </td>
                <td style="vertical-align:top;min-width:170px">
                  <div style="font-weight:700;color:#0f172a">${e(item.actorLabel || 'Пользователь')}</div>
                  ${item.teamName ? `<div class="small" style="color:#166534;font-weight:600">Клуб: ${e(item.teamName)}</div>` : ''}
                  <div class="small muted">
                    ${item.tgId ? `TG ID: <code>${e(item.tgId)}</code>` : 'Браузер (без TG ID)'}
                    ${item.tgUsername ? ` · @${e(item.tgUsername)}` : ''}
                  </div>
                </td>
                <td style="vertical-align:top;min-width:190px">
                  <div style="font-weight:600">${e(item.blockLabel || item.blockKey || '—')}</div>
                  <div class="small muted" style="margin-top:2px">
                    ID: <code>${e(item.blockId || '—')}</code>
                    ${item.blockKey ? ` · <code>${e(item.blockKey)}</code>` : ''}
                  </div>
                  <div style="margin-top:4px"><span class="adcab-badge muted">${e(item.stageLabel || item.stage)}</span></div>
                </td>
                <td style="vertical-align:top;min-width:320px">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="adcab-badge ${badgeCls}">${e(item.categoryLabel || item.category)}</span>
                    ${secStr ? `<span class="small muted">Длительность: <b>${e(secStr)}</b>${e(clickStr)}</span>` : ''}
                  </div>
                  <div class="aderr-mistake">${e(item.userMistake)}</div>
                  ${item.howToFix ? `<div class="aderr-fix"><b>Что нужно:</b> ${e(item.howToFix)}</div>` : ''}
                  ${item.detail && item.detail !== item.userMistake ? `<div class="aderr-tech">Техническая причина: ${e(item.detail)}</div>` : ''}
                </td>
              </tr>`;
          })
          .join('')
      : `<tr><td colspan="4" class="small muted" style="text-align:center;padding:24px">
          ${
            allErrors.length
              ? 'По выбранным фильтрам ошибочных запросов не найдено.'
              : 'Ошибочных запросов пока нет — все недавние показы рекламы прошли без отказов.'
          }
        </td></tr>`;

    ab.innerHTML = `
      <div class="aderr-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <h2>Ошибка рекламы</h2>
            <span class="adcab-badge err">Ошибок: ${Number(data.totalErrors || 0)}</span>
          </div>
          <div class="aderr-hero-sub">
            Показываются только ошибочные запросы, при которых награда за рекламу не была зачислена: что именно пользователь сделал не так (пропустил, не кликнул, не выдержал перерыв, открыл вне Telegram, включил AdBlock) или почему сервер отклонил показ.
          </div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn sm" id="aderr_refresh" style="background:#f0c419;color:#0d2f21;font-weight:700">🔄 Обновить</button>
          <button type="button" class="btn sm alt" id="aderr_clear">🧹 Очистить ошибки</button>
        </div>
      </div>

      ${topHtml}

      <div class="adcab-subtabs">${catButtonsHtml}</div>

      <div class="panel">
        <div class="row sp" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <div class="row" style="gap:8px;flex-wrap:wrap;flex:1">
            <select id="aderr_blk" style="min-width:240px;max-width:340px">
              <option value="all">Все рекламные блоки</option>
              ${blocks
                .map(
                  (b) =>
                    `<option value="${e(b.key)}" ${ADM_ADERR_BLK === b.key ? 'selected' : ''}>${e(b.label)} (${e(b.blockId)})</option>`
                )
                .join('')}
            </select>
            <input type="text" id="aderr_q" value="${e(ADM_ADERR_Q)}" placeholder="Поиск: имя, @username, TG ID, клуб, Block ID, причина…" style="min-width:260px;flex:1" />
          </div>
          <div class="small muted">Показано: <b>${filtered.length}</b> из <b>${allErrors.length}</b></div>
        </div>

        <div style="overflow-x:auto">
          <table class="tbl" style="width:100%">
            <thead>
              <tr>
                <th>Время</th>
                <th>Пользователь / Клуб</th>
                <th>Блок и этап</th>
                <th>Что сделал не так и почему не зачислилось</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;

    const refreshBtn = document.getElementById('aderr_refresh');
    if (refreshBtn) {
      refreshBtn.onclick = () => renderAdminAdErrorsTab(ab, _ov, reloadAdmin);
    }

    const clearBtn = document.getElementById('aderr_clear');
    if (clearBtn) {
      clearBtn.onclick = async () => {
        await act(() => api('/admin/ads/errors/clear', {}), 'Журнал ошибок рекламы очищен');
        ADM_ADERR_CAT = 'all';
        ADM_ADERR_BLK = 'all';
        ADM_ADERR_Q = '';
        reloadAdmin();
      };
    }

    ab.querySelectorAll('[data-aderr-cat]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        ADM_ADERR_CAT = (btn as HTMLElement).dataset.aderrCat || 'all';
        paint();
      };
    });

    ab.querySelectorAll('[data-aderr-top]').forEach((card) => {
      (card as HTMLElement).onclick = () => {
        const label = (card as HTMLElement).dataset.aderrTop || '';
        const matchedCat = Object.keys(categoryLabels).find((k) => categoryLabels[k] === label);
        if (matchedCat) {
          ADM_ADERR_CAT = ADM_ADERR_CAT === matchedCat ? 'all' : matchedCat;
          paint();
        }
      };
    });

    const blkSel = document.getElementById('aderr_blk') as HTMLSelectElement | null;
    if (blkSel) {
      blkSel.onchange = () => {
        ADM_ADERR_BLK = blkSel.value || 'all';
        paint();
      };
    }

    const qInp = document.getElementById('aderr_q') as HTMLInputElement | null;
    if (qInp) {
      qInp.oninput = () => {
        ADM_ADERR_Q = qInp.value || '';
        const pos = qInp.selectionStart ?? ADM_ADERR_Q.length;
        paint();
        const nextInp = document.getElementById('aderr_q') as HTMLInputElement | null;
        if (nextInp) {
          nextInp.focus();
          try {
            nextInp.setSelectionRange(pos, pos);
          } catch {}
        }
      };
    }
  };

  paint();
}

window.__RPL_EXT__ = {
  getClientHeaders,
  syncTelegramAuth,
  runAdsgramBlock,
  runMgramBlock,
  startMgramCooldownTick,
  ensureFlyeroStartupGate,
  runLinkniFlow,
  renderClubSponsorsTab,
  renderPredictionsPage,
  renderNationalProposalsSection,
  renderAdminAdsSettingsHtml,
  collectAdminAdsBlocks,
  collectAdminAdsRequireS2S,
  renderAdminAdsTab,
  renderAdminAdErrorsTab,
};

if (typeof window !== 'undefined' && (window.Telegram?.WebApp?.initData || window.Telegram?.WebApp?.initDataUnsafe?.user?.id)) {
  syncTelegramAuth().catch(() => {});
}
