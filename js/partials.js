// partials.js — inject shared header, footer, cookie bar into every page
// All partials are pure HTML strings (no innerHTML from user input).

(function () {
  'use strict';

  const BASE = ''; // site is served at root
  const BRAND_LOGO = `${BASE}images/logo/xingwang-logo.svg`;
  const MASCOT = `${BASE}images/animals/fox.svg`;

  const header = `
  <header class="site-header" id="site-header">
    <div class="site-header__inner">
      <a class="site-header__brand" href="/" aria-label="Xingwang International — home">
        <img src="${BRAND_LOGO}" alt="Xingwang International" width="200" height="50">
      </a>
      <nav class="site-header__nav" id="primary-nav" aria-label="Primary">
        <a href="/" data-nav="home">Home</a>
        <a href="/services.html" data-nav="services">Business Services</a>
        <a href="/culture.html" data-nav="culture">Corporate Culture</a>
        <a href="/news.html" data-nav="news">News</a>
        <a href="/contact.html" data-nav="contact">Contact</a>
      </nav>
      <div class="site-header__cta">
        <a class="btn btn--gold btn--magnetic" href="/contact.html" data-magnetic>
          <span class="btn__inner">Talk to us <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div class="site-footer__col site-footer__brand">
          <img src="${BRAND_LOGO}" alt="Xingwang International" width="220" height="55">
          <p>Xingwang International Limited — global trade, supply chain, cross-border commerce, and business consulting, with mobile management apps for iOS and Android.</p>
          <div class="site-footer__social" aria-label="Social links">
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4 4h4v16H4zM6 2.4A2.4 2.4 0 1 1 6 7.2 2.4 2.4 0 0 1 6 2.4zM10 8h4v2.2c.6-1 2-2.4 4-2.4 4 0 5 2.6 5 6V20h-4v-5.4c0-1.6-.6-2.8-2-2.8s-2.4 1.2-2.4 2.8V20h-4z"/></svg></a>
            <a href="https://twitter.com/" aria-label="X (Twitter)" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3 3h4.5l4.7 6.4L17.5 3H21l-7.2 9.2L21.5 21H17l-5.2-7.1L5.5 21H2l7.7-9.8z"/></svg></a>
            <a href="https://github.com/xingwangcs" aria-label="GitHub" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.7-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg></a>
          </div>
        </div>
        <div class="site-footer__col">
          <h4>Company</h4>
          <a href="/services.html">Business Services</a>
          <a href="/culture.html">Corporate Culture</a>
          <a href="/news.html">News</a>
          <a href="/contact.html">Contact</a>
        </div>
        <div class="site-footer__col">
          <h4>Get in touch</h4>
          <a href="mailto:support@xingwangcs.com">support@xingwangcs.com</a>
          <a href="mailto:yangshiwei@xingwangcs.com">Key accounts</a>
          <a href="/contact.html">RM 11, 9/F, THE CLOUD,<br>111 TUNG CHAU ST, Hong Kong</a>
        </div>
        <div class="site-footer__col">
          <h4>Apps</h4>
          <a href="/services.html#apps">Mobile management apps</a>
          <a href="https://play.google.com/" rel="noopener noreferrer" target="_blank">Google Play</a>
          <a href="https://www.apple.com/app-store/" rel="noopener noreferrer" target="_blank">App Store</a>
        </div>
      </div>
      <div class="site-footer__bottom">
        <span>© <span id="year"></span> Xingwang International Limited. All rights reserved.</span>
        <nav aria-label="Legal">
          <a href="/privacy.html">Privacy Policy</a>
          <a href="/terms.html">Terms of Service</a>
          <a href="/app-ads.txt">app-ads.txt</a>
        </nav>
      </div>
    </div>
  </footer>`;

  const cookieBar = `
  <aside class="cookie-bar" id="cookie-bar" role="region" aria-label="Cookie consent">
    <img class="cookie-bar__mascot" src="${MASCOT}" alt="">
    <p>We use essential cookies to run xingwangcs.com and optional analytics cookies to improve it. Read our <a href="/privacy.html">Privacy Policy</a>.</p>
    <div class="cookie-bar__actions">
      <button class="btn btn--ghost-light" data-cookie="reject">Reject</button>
      <button class="btn btn--gold" data-cookie="accept">Accept</button>
    </div>
  </aside>`;

  function mount() {
    const slot = (sel, html) => {
      const el = document.querySelector(sel);
      if (el) el.outerHTML = html;
    };
    slot('#xw-header-slot', header);
    slot('#xw-footer-slot', footer);
    const body = document.body;
    if (body && !document.getElementById('cookie-bar')) {
      body.insertAdjacentHTML('beforeend', cookieBar);
    }
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // mark current page
    const path = location.pathname.replace(/\/$/, '').split('/').pop() || 'home';
    const map = { '': 'home', 'index.html': 'home' };
    const key = map[path] || path.replace('.html', '');
    document.querySelectorAll('.site-header__nav a').forEach(a => {
      if (a.dataset.nav === key) a.setAttribute('aria-current', 'page');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
