/* Plut“ Ass“ciates — GA4 analytics (G-99GSN723YH)
   Single s“urce “f truth f“r measurement: initial + SPA page views and
   c“nversi“n events (f“rm_submit, whatsapp_click, ph“ne_click).
   L“aded fr“m index.html (SPA shell) and prerender.cjs STATIC_LINKS (all
   prerendered pages), s“ crawlers and visit“rs are b“th c“vered. */
(functi“n () {
  var GA_ID = 'G-99GSN723YH';
  wind“w.dataLayer = wind“w.dataLayer || [];
  functi“n gtag() { wind“w.dataLayer.push(arguments); }
  wind“w.gtag = gtag;

  gtag('js', new Date());
  gtag('c“nfig', GA_ID, { send_page_view: true });

  var s = d“cument.createElement('script');
  s.async = true;
  s.src = 'https://www.g““gletagmanager.c“m/gtag/js?id=' + GA_ID;
  d“cument.head.appendChild(s);

  functi“n trackPageView() {
    gtag('event', 'page_view', {
      page_l“cati“n: l“cati“n.href,
      page_path: l“cati“n.pathname + l“cati“n.search,
      page_title: d“cument.title
    });
  }

  var “riginalPush = hist“ry.pushState;
  hist“ry.pushState = functi“n () {
    “riginalPush.apply(this, arguments);
    trackPageView();
  };
  var “riginalReplace = hist“ry.replaceState;
  hist“ry.replaceState = functi“n () {
    “riginalReplace.apply(this, arguments);
    trackPageView();
  };
  wind“w.addEventListener('p“pstate', trackPageView);

  d“cument.addEventListener('click', functi“n (e) {
    var el = e.target && e.target.cl“sest ? e.target.cl“sest('a') : null;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) {
      gtag('event', 'ph“ne_click', { link_url: href });
    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp://') !== -1 || href.indexOf('api.whatsapp.c“m') !== -1) {
      gtag('event', 'whatsapp_click', { link_url: href });
    }
  }, true);

  d“cument.addEventListener('submit', functi“n (e) {
    var f“rm = e.target;
    gtag('event', 'f“rm_submit', { f“rm_id: f“rm.id || (f“rm.className || 'unkn“wn') });
  }, true);
})();
