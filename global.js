/* ═══════════════════════════════
   RESET & BASE
═══════════════════════════════ */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:var(--ff-b);background:var(--cream);color:var(--ink);overflow-x:hidden;line-height:1.6;}
img{max-width:100%;display:block;}
a{text-decoration:none;color:inherit;}
button{font-family:var(--ff-b);cursor:pointer;border:none;outline:none;}
input,textarea,select{font-family:var(--ff-b);outline:none;}
ul{list-style:none;}

/* ═══════════════════════════════
   TYPOGRAPHY SCALE
═══════════════════════════════ */
.h1{font-family:var(--ff-d);font-size:clamp(2.6rem,5vw,4.2rem);font-weight:700;line-height:1.1;color:var(--ink);}
.h2{font-family:var(--ff-d);font-size:clamp(1.9rem,3.5vw,3rem);font-weight:700;line-height:1.15;color:var(--ink);}
.h3{font-family:var(--ff-d);font-size:1.4rem;font-weight:700;line-height:1.25;color:var(--ink);}
.lead{font-size:1.05rem;font-weight:300;line-height:1.8;color:var(--ink-2);}
.em{color:var(--r);font-style:italic;}
.gold{color:var(--g);}
.muted{color:var(--ink-3);}
.center{text-align:center;}

/* ═══════════════════════════════
   LAYOUT
═══════════════════════════════ */
.section{padding:96px 5%;}
.section-sm{padding:64px 5%;}
.container{max-width:1160px;margin:0 auto;}
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:24px;}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
.flex-center{display:flex;align-items:center;justify-content:center;}
.flex-between{display:flex;align-items:center;justify-content:space-between;}
.stack{display:flex;flex-direction:column;gap:16px;}

/* ═══════════════════════════════
   BUTTONS
═══════════════════════════════ */
.btn-primary{
  display:inline-flex;align-items:center;gap:8px;
  background:var(--r);color:#fff;
  font-size:.9rem;font-weight:600;
  padding:13px 32px;border-radius:var(--r-pill);
  box-shadow:0 8px 28px rgba(200,68,90,.32);
  transition:var(--tr);border:none;cursor:pointer;
  font-family:var(--ff-b);
}
.btn-primary:hover{background:var(--r-d);transform:translateY(-2px);box-shadow:0 12px 36px rgba(200,68,90,.42);}
.btn-outline{
  display:inline-flex;align-items:center;gap:8px;
  background:transparent;color:var(--ink-2);
  font-size:.9rem;font-weight:500;
  padding:12px 28px;border-radius:var(--r-pill);
  border:1.5px solid var(--b-med);transition:var(--tr);
  cursor:pointer;font-family:var(--ff-b);
}
.btn-outline:hover{border-color:var(--r);color:var(--r);background:var(--r-p);}
.btn-ghost-light{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(255,255,255,.1);color:#fff;
  font-size:.9rem;font-weight:500;
  padding:12px 28px;border-radius:var(--r-pill);
  border:1.5px solid rgba(255,255,255,.3);transition:var(--tr);
  cursor:pointer;font-family:var(--ff-b);
}
.btn-ghost-light:hover{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.6);}
.btn-white{
  background:#fff;color:var(--r-d);
  font-size:.9rem;font-weight:700;
  padding:13px 36px;border-radius:var(--r-pill);border:none;
  cursor:pointer;transition:var(--tr);
  box-shadow:0 6px 24px rgba(0,0,0,.18);
  font-family:var(--ff-b);
}
.btn-white:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(0,0,0,.25);}

/* ═══════════════════════════════
   CARDS
═══════════════════════════════ */
.card{
  background:var(--white);border-radius:var(--r-lg);
  border:1px solid var(--b-soft);padding:28px;
  transition:var(--tr);
}
.card:hover{box-shadow:var(--sh-s);transform:translateY(-3px);}
.card-dark{
  background:var(--dark-3);border:1px solid var(--dark-bd);
  border-radius:var(--r-lg);padding:28px;transition:var(--tr);
}
.card-dark:hover{background:rgba(200,68,90,.08);border-color:rgba(200,68,90,.2);}

/* ═══════════════════════════════
   TAGS / CHIPS / BADGES
═══════════════════════════════ */
.chip{
  display:inline-block;
  font-size:.72rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;
  color:var(--r);background:var(--r-p);border:1px solid var(--r-l);
  border-radius:var(--r-pill);padding:4px 14px;margin-bottom:16px;
}
.chip-dark{background:rgba(200,68,90,.15);color:var(--r-l);border-color:rgba(200,68,90,.3);}
.chip-gold{background:var(--g-p);color:var(--g);border-color:var(--g-l);}
.tag{display:inline-block;font-size:.72rem;font-weight:500;padding:3px 10px;border-radius:var(--r-pill);background:var(--r-p);color:var(--r);border:1px solid var(--r-l);}
.tag-gold{background:var(--g-p);color:var(--g);border-color:var(--g-l);}
.tag-green{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;}
.badge{font-size:.68rem;font-weight:600;padding:2px 9px;border-radius:var(--r-pill);display:inline-block;}
.badge-rose{background:var(--r-p);color:var(--r);border:1px solid var(--r-l);}
.badge-gold{background:var(--g-p);color:var(--g);border:1px solid var(--g-l);}
.badge-green{background:#ecfdf5;color:#047857;}

/* ═══════════════════════════════
   FORM ELEMENTS
═══════════════════════════════ */
.inp{
  width:100%;background:var(--white);
  border:1.5px solid var(--b-med);border-radius:var(--r-sm);
  padding:11px 16px;font-size:.9rem;color:var(--ink);
  transition:var(--tr);
}
.inp:focus{border-color:var(--r);box-shadow:0 0 0 3px rgba(200,68,90,.1);}
.inp-dark{
  background:rgba(255,255,255,.06);
  border:1.5px solid rgba(255,255,255,.12);
  color:#fff;border-radius:var(--r-sm);
  padding:11px 16px;font-size:.9rem;width:100%;
  transition:var(--tr);font-family:var(--ff-b);
}
.inp-dark::placeholder{color:rgba(255,255,255,.3);}
.inp-dark:focus{border-color:var(--r);background:rgba(255,255,255,.09);}
.form-group{margin-bottom:14px;}
.form-group label{font-size:.8rem;font-weight:600;color:var(--ink);margin-bottom:6px;display:block;}
.form-group textarea{resize:vertical;min-height:100px;}
.form-group select{cursor:pointer;background:var(--white);}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;}

/* ═══════════════════════════════
   SECTION HEADING
═══════════════════════════════ */
.sh{margin-bottom:56px;}
.sh.center{text-align:center;}
.sh .h2{margin-bottom:12px;}
.sh .lead{max-width:540px;}
.sh.center .lead{margin:0 auto;}

/* ═══════════════════════════════
   MISC UTILITIES
═══════════════════════════════ */
.divider{height:1px;background:var(--b-soft);margin:24px 0;}
.divider-dark{height:1px;background:var(--dark-bd);margin:20px 0;}
.avatar{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;color:#fff;flex-shrink:0;}
.av-sm{width:34px;height:34px;font-size:.75rem;}
.av-md{width:44px;height:44px;font-size:.9rem;}
.av-lg{width:56px;height:56px;font-size:1.1rem;}
.progress-track{height:7px;background:var(--r-p);border-radius:var(--r-pill);overflow:hidden;}
.progress-fill{height:100%;border-radius:var(--r-pill);background:linear-gradient(90deg,var(--r),var(--g));transition:width 1.2s cubic-bezier(.16,1,.3,1);}
.stars{color:var(--g);letter-spacing:2px;font-size:.88rem;}
.toggle-wrap{position:relative;width:44px;height:24px;display:inline-block;}
.toggle-inp{position:absolute;opacity:0;width:100%;height:100%;cursor:pointer;margin:0;z-index:2;}
.toggle-track{display:block;width:44px;height:24px;background:rgba(255,255,255,.15);border-radius:12px;transition:var(--tr);}
.toggle-inp:checked+.toggle-track{background:var(--r);}
.toggle-thumb{position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#fff;transition:var(--tr);pointer-events:none;}
.toggle-inp:checked~.toggle-thumb{transform:translateX(20px);}

/* ═══════════════════════════════
   ANIMATIONS
═══════════════════════════════ */
@keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes pulse{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.5);opacity:.4;}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
@keyframes typing{0%,60%,100%{transform:translateY(0);opacity:.5;}30%{transform:translateY(-5px);opacity:1;}}
.anim-1{animation:fadeUp .8s ease both;}
.anim-2{animation:fadeUp .8s .1s ease both;}
.anim-3{animation:fadeUp .8s .2s ease both;}
.anim-4{animation:fadeUp .8s .3s ease both;}
.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease;}
.reveal.visible{opacity:1;transform:none;}
.float{animation:float 4s ease-in-out infinite;}
.pulse-dot{width:7px;height:7px;border-radius:50%;background:var(--r);animation:pulse 2s ease infinite;display:inline-block;}
.td{width:5px;height:5px;border-radius:50%;background:currentColor;animation:typing 1.2s ease infinite;}
.td:nth-child(2){animation-delay:.2s;}.td:nth-child(3){animation-delay:.4s;}

/* ═══════════════════════════════
   NAV
═══════════════════════════════ */
#main-nav{
  position:fixed;top:0;left:0;right:0;z-index:9000;
  height:68px;background:rgba(250,247,242,.9);
  backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
  border-bottom:1px solid var(--b-soft);
  display:flex;align-items:center;padding:0 5%;gap:24px;
  transition:var(--tr);
}
#main-nav.scrolled{background:rgba(250,247,242,.98);box-shadow:var(--sh-s);}
.nav-logo{
  font-family:var(--ff-d);font-size:1.55rem;font-weight:700;
  color:var(--r-d);letter-spacing:.01em;
  display:flex;align-items:center;gap:4px;white-space:nowrap;
  text-decoration:none;
}
.nav-logo b{color:var(--g);}
.nav-links{display:flex;align-items:center;gap:4px;margin-left:auto;}
.nav-links a{
  font-size:.84rem;font-weight:500;color:var(--ink-2);
  padding:7px 14px;border-radius:var(--r-sm);
  transition:var(--tr);display:block;
}
.nav-links a:hover,.nav-links a.active{background:var(--r-p);color:var(--r);}
.nav-actions{display:flex;align-items:center;gap:10px;}
.btn-nav-login{
  background:none;border:1.5px solid var(--b-med);
  color:var(--ink-2);font-size:.84rem;font-weight:500;
  padding:7px 18px;border-radius:var(--r-pill);
  transition:var(--tr);cursor:pointer;
}
.btn-nav-login:hover{border-color:var(--r);color:var(--r);}
.btn-nav-cta{
  background:var(--r);color:#fff;
  font-size:.84rem;font-weight:600;
  padding:8px 22px;border-radius:var(--r-pill);
  transition:var(--tr);box-shadow:0 4px 16px rgba(200,68,90,.3);
  cursor:pointer;
}
.btn-nav-cta:hover{background:var(--r-d);transform:translateY(-1px);}
.hamburger{display:none;background:none;border:none;flex-direction:column;gap:5px;padding:4px;cursor:pointer;}
.hamburger span{display:block;width:22px;height:2px;background:var(--ink);border-radius:2px;transition:var(--tr);}
.mobile-nav{
  display:none;position:fixed;top:68px;left:0;right:0;
  background:var(--white);border-bottom:1px solid var(--b-soft);
  padding:20px 5%;z-index:8999;flex-direction:column;gap:6px;
  box-shadow:var(--sh-s);
}
.mobile-nav.open{display:flex;}
.mobile-nav a{
  background:none;border:none;text-align:left;
  font-size:.9rem;font-weight:500;color:var(--ink-2);
  padding:10px 14px;border-radius:var(--r-sm);
  transition:var(--tr);display:block;
}
.mobile-nav a:hover{background:var(--r-p);color:var(--r);}

/* ═══════════════════════════════
   CTA BANNER
═══════════════════════════════ */
.cta-banner{
  background:linear-gradient(135deg,var(--r-d),var(--r) 50%,#d4567a);
  text-align:center;padding:96px 5%;position:relative;overflow:hidden;
}
.cta-banner::before{
  content:'';position:absolute;inset:0;
  background:url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='1.5' fill='%23ffffff' fill-opacity='0.08'/%3E%3C/svg%3E") repeat;
}
.cta-banner h2{font-family:var(--ff-d);font-size:clamp(2rem,4vw,3.4rem);font-weight:700;color:#fff;margin-bottom:16px;line-height:1.2;position:relative;}
.cta-banner p{font-size:1.05rem;color:rgba(255,255,255,.75);margin-bottom:36px;position:relative;}
.cta-btns{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;position:relative;}

/* ═══════════════════════════════
   FOOTER
═══════════════════════════════ */
.site-footer{background:var(--dark);padding:64px 5% 36px;}
.footer-top{display:grid;grid-template-columns:2.2fr 1fr 1fr 1fr;gap:48px;margin-bottom:48px;}
.footer-brand .nav-logo{display:block;margin-bottom:14px;}
.footer-tagline{font-size:.85rem;color:rgba(255,255,255,.3);line-height:1.75;max-width:260px;margin-bottom:22px;}
.footer-socials{display:flex;gap:10px;}
.fs-btn{
  width:36px;height:36px;border-radius:50%;
  background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);
  display:flex;align-items:center;justify-content:center;
  color:rgba(255,255,255,.45);font-size:.85rem;cursor:pointer;
  transition:var(--tr);text-decoration:none;
}
.fs-btn:hover{background:var(--r);color:#fff;border-color:var(--r);}
.footer-col-lbl{font-size:.72rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.28);margin-bottom:16px;}
.footer-links{display:flex;flex-direction:column;gap:9px;}
.footer-links a{font-size:.85rem;color:rgba(255,255,255,.42);transition:color .2s;}
.footer-links a:hover{color:var(--r-l);}
.footer-bottom{border-top:1px solid rgba(255,255,255,.06);padding-top:26px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;}
.footer-copy{font-size:.78rem;color:rgba(255,255,255,.22);}
.footer-legal{display:flex;gap:20px;}
.footer-legal a{font-size:.78rem;color:rgba(255,255,255,.28);transition:color .2s;}
.footer-legal a:hover{color:var(--r-l);}

/* ═══════════════════════════════
   TOAST
═══════════════════════════════ */
.toast{
  position:fixed;bottom:24px;right:24px;z-index:99999;
  background:var(--dark);color:#fff;
  border:1px solid rgba(200,68,90,.3);border-radius:var(--r-sm);
  padding:14px 20px;font-size:.875rem;
  display:flex;align-items:center;gap:10px;
  box-shadow:var(--sh-d);
  transform:translateY(80px);opacity:0;
  transition:all .35s cubic-bezier(.16,1,.3,1);
  max-width:320px;
}
.toast.show{transform:translateY(0);opacity:1;}
.toast-icon{font-size:1.1rem;flex-shrink:0;}

/* ═══════════════════════════════
   STATS STRIP
═══════════════════════════════ */
.stats-strip{background:var(--dark);display:grid;grid-template-columns:repeat(4,1fr);}
.stat-cell{padding:36px 40px;border-right:1px solid rgba(255,255,255,.07);}
.stat-cell:last-child{border-right:none;}
.stat-n{font-family:var(--ff-d);font-size:2.8rem;font-weight:700;color:#fff;line-height:1;display:flex;align-items:baseline;gap:4px;}
.stat-suf{font-size:1.6rem;color:var(--g);}
.stat-lbl{font-size:.78rem;color:rgba(255,255,255,.38);margin-top:5px;}

/* ═══════════════════════════════
   RESPONSIVE
═══════════════════════════════ */
@media(max-width:1100px){
  .footer-top{grid-template-columns:1fr 1fr;}
}
@media(max-width:900px){
  .stats-strip{grid-template-columns:repeat(2,1fr);}
  .grid-3{grid-template-columns:1fr 1fr;}
}
@media(max-width:640px){
  .nav-links{display:none;}
  .hamburger{display:flex;}
  .section{padding:72px 5%;}
  .grid-2,.grid-3,.grid-4{grid-template-columns:1fr;}
  .form-row{grid-template-columns:1fr;}
  .footer-top{grid-template-columns:1fr 1fr;}
  .stats-strip{grid-template-columns:1fr 1fr;}
}
