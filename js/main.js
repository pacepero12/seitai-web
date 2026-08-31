// ===== Header scroll state + mobile nav + scroll-reveal + FAQ accordion =====
const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  document.querySelectorAll('.nav-link, .nav-phone, nav .btn, .brand').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('open'));
  });

  const revealTargets = document.querySelectorAll('.section-head, .service-row, .testi, .gallery-strip figure');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  revealTargets.forEach(t => io.observe(t));

  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  const phone = "34684794164";
  const msg = encodeURIComponent("Hola, me gustaría reservar una sesión de seitai.");
  document.getElementById('whatsappBtn').href = `https://wa.me/${phone}?text=${msg}`;

// ===== Cal.com booking widget loader =====
function smLoadCalCom(onReady){
    if (window.__calComLoaded) { if (onReady) onReady(); return; }
    window.__calComLoaded = true;
    (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    Cal("init", "15min", {origin:"https://app.cal.com"});
    Cal.config = Cal.config || {};
    Cal.config.forwardQueryParams = true;
    Cal.ns["15min"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
    Cal("init", "30min", {origin:"https://app.cal.com"});
    Cal.ns["30min"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
    var s = document.head.querySelector('script[src="https://app.cal.com/embed/embed.js"]');
    if (s && onReady) s.addEventListener('load', onReady);
    else if (onReady) setTimeout(onReady, 900);
  }

// ===== Booking location modal =====
(function(){
    const overlay = document.getElementById('bookingOverlay');
    const closeBtn = document.getElementById('bookingClose');
    const triggers = document.querySelectorAll('.js-open-booking');

    function openModal(e){
      if(e) e.preventDefault();
      overlay.classList.add('open');
      requestAnimationFrame(() => overlay.classList.add('show'));
      document.body.style.overflow = 'hidden';
    }
    function closeModal(){
      overlay.classList.remove('show');
      document.body.style.overflow = '';
      setTimeout(() => overlay.classList.remove('open'), 250);
    }

    triggers.forEach(el => el.addEventListener('click', openModal));
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function(e){ if(e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

    // Al elegir Málaga o Granada, cerramos este modal para que el pop-up
    // de Cal.com sea el único que quede abierto en pantalla.
    overlay.querySelectorAll('[data-cal-link]').forEach(function(btn){
      btn.addEventListener('click', closeModal);
    });
  })();

// ===== Legal pages overlay + cookie consent banner =====
(function(){
    // --- Páginas legales ---
    const legalLinks = document.querySelectorAll('.js-legal-link');
    let currentLegalOverlay = null;

    function openLegal(id){
      const el = document.getElementById('overlay-' + id);
      if (!el) return;
      currentLegalOverlay = el;
      el.classList.add('open');
      requestAnimationFrame(() => el.classList.add('show'));
      document.body.style.overflow = 'hidden';
      el.scrollTop = 0;
    }
    function closeLegal(){
      if (!currentLegalOverlay) return;
      currentLegalOverlay.classList.remove('show');
      document.body.style.overflow = '';
      setTimeout(() => { currentLegalOverlay && currentLegalOverlay.classList.remove('open'); currentLegalOverlay = null; }, 200);
    }

    legalLinks.forEach(function(link){
      link.addEventListener('click', function(e){
        e.preventDefault();
        openLegal(link.getAttribute('data-legal'));
      });
    });
    document.querySelectorAll('.legal-overlay [data-close]').forEach(function(btn){
      btn.addEventListener('click', function(e){ e.preventDefault(); closeLegal(); });
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && currentLegalOverlay) closeLegal();
    });

    const hashMap = { '#aviso-legal':'aviso-legal', '#politica-privacidad':'politica-privacidad', '#politica-cookies':'politica-cookies' };
    if (hashMap[window.location.hash]) openLegal(hashMap[window.location.hash]);

    // --- Consentimiento de cookies ---
    const CONSENT_KEY = 'sm_cookie_consent';
    function getConsent(){
      try { return JSON.parse(localStorage.getItem(CONSENT_KEY)); } catch(e){ return null; }
    }
    function setConsent(c){
      try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch(e){}
    }

    const banner = document.getElementById('cookieBanner');
    const panel = document.getElementById('cookiePanel');
    const reservasToggle = document.getElementById('cookieToggleReservas');
    const btnAccept = document.getElementById('cookieAcceptAll');
    const btnReject = document.getElementById('cookieRejectAll');
    const btnConfigure = document.getElementById('cookieConfigure');
    const btnSave = document.getElementById('cookieSavePrefs');
    const btnReopen = document.getElementById('cookiePrefsLink');

    function applyConsent(c){
      if (c && c.reservas) smLoadCalCom();
    }
    function hideBanner(){ banner.classList.remove('open'); panel.classList.remove('open'); }
    function showBanner(){ banner.classList.add('open'); }

    const existing = getConsent();
    if (existing && existing.decided) {
      applyConsent(existing);
      if (reservasToggle) reservasToggle.checked = !!existing.reservas;
    } else {
      showBanner();
    }

    btnAccept && btnAccept.addEventListener('click', function(){
      const c = {decided:true, reservas:true};
      setConsent(c); applyConsent(c); hideBanner();
    });
    btnReject && btnReject.addEventListener('click', function(){
      setConsent({decided:true, reservas:false}); hideBanner();
    });
    btnConfigure && btnConfigure.addEventListener('click', function(){
      panel.classList.add('open');
    });
    btnSave && btnSave.addEventListener('click', function(){
      const c = {decided:true, reservas: reservasToggle ? reservasToggle.checked : false};
      setConsent(c); applyConsent(c); hideBanner();
    });
    btnReopen && btnReopen.addEventListener('click', function(e){
      e.preventDefault();
      const c = getConsent() || {};
      if (reservasToggle) reservasToggle.checked = !!c.reservas;
      showBanner(); panel.classList.add('open');
    });

    // Si alguien pulsa "Málaga" o "Granada" sin haber aceptado las cookies de reservas,
    // activamos esa categoría automáticamente y completamos su reserva.
    document.querySelectorAll('.booking-option').forEach(function(btn){
      btn.addEventListener('click', function(e){
        if (!window.__calComLoaded) {
          e.preventDefault(); e.stopImmediatePropagation();
          const target = btn;
          setConsent({decided:true, reservas:true});
          if (reservasToggle) reservasToggle.checked = true;
          hideBanner();
          smLoadCalCom(function(){ target.click(); });
        }
      }, true);
    });
  })();

