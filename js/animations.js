// animations.js — scroll reveal, split text, parallax, magnetic, count-up

(function () {
  'use strict';
  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // helper: split text into words for kinetic effect
  function splitText(el) {
    if (el.dataset.splitDone) return;
    const text = el.textContent;
    el.textContent = '';
    const words = text.split(' ');
    words.forEach((w, i) => {
      const wrap = document.createElement('span');
      wrap.className = 'xw-split-word';
      const inner = document.createElement('span');
      inner.textContent = w === ' ' ? '\u00A0' : w;
      wrap.appendChild(inner);
      el.appendChild(wrap);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.splitDone = '1';
  }

  function splitTextAll(root = document) {
    root.querySelectorAll('[data-split]').forEach(splitText);
  }

  // IntersectionObserver-based reveal
  function initReveal() {
    const els = document.querySelectorAll('.xw-fade-up, .xw-reveal, .xw-reveal-clip, [data-split]');
    if (!('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  // parallax: data-parallax="0.3" → 0.3 of scrollY range
  function initParallax() {
    if (REDUCE_MOTION) return;
    const els = document.querySelectorAll('[data-parallax]');
    if (!els.length) return;
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        els.forEach(el => {
          const r = el.getBoundingClientRect();
          const vh = window.innerHeight;
          const center = r.top + r.height / 2 - vh / 2;
          const factor = parseFloat(el.dataset.parallax) || 0.2;
          el.style.transform = `translate3d(0, ${-center * factor}px, 0)`;
        });
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // magnetic CTA — follows cursor within radius
  function initMagnetic() {
    if (REDUCE_MOTION) return;
    const els = document.querySelectorAll('[data-magnetic]');
    if (!els.length || !window.matchMedia('(hover: hover)').matches) return;
    els.forEach(el => {
      const inner = el.querySelector('.btn__inner') || el;
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        const max = 24;
        const dx = Math.max(-max, Math.min(max, x * 0.3));
        const dy = Math.max(-max, Math.min(max, y * 0.3));
        inner.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener('mouseleave', () => {
        inner.style.transform = '';
      });
    });
  }

  // count-up
  function initCountUp() {
    const els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.count);
        const dur = parseInt(el.dataset.duration || '1600', 10);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        function tick(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = target * eased;
          el.textContent = (target >= 100 ? Math.floor(val) : val.toFixed(1)) + suffix;
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = target + suffix;
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(e => io.observe(e));
  }

  // card tilt (3d, subtle)
  function initTilt() {
    if (REDUCE_MOTION) return;
    const els = document.querySelectorAll('.xw-tilt');
    if (!els.length || !window.matchMedia('(hover: hover)').matches) return;
    els.forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5);
        const y = ((e.clientY - r.top) / r.height - 0.5);
        el.style.transform = `perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  // cookie bar
  function initCookieBar() {
    const bar = document.getElementById('cookie-bar');
    if (!bar) return;
    const consent = localStorage.getItem('xw-cookie');
    if (!consent) {
      setTimeout(() => bar.classList.add('is-visible'), 800);
    }
    bar.addEventListener('click', e => {
      const t = e.target.closest('[data-cookie]');
      if (!t) return;
      localStorage.setItem('xw-cookie', t.dataset.cookie);
      bar.classList.remove('is-visible');
    });
  }

  // header scrolled state
  function initHeader() {
    const h = document.getElementById('site-header');
    if (!h) return;
    const onScroll = () => {
      if (window.scrollY > 16) h.classList.add('is-scrolled');
      else h.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    splitTextAll();
    initReveal();
    initParallax();
    initMagnetic();
    initCountUp();
    initTilt();
    initCookieBar();
    initHeader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // partials.js may have just mounted the header; defer to next frame.
    requestAnimationFrame(init);
  }
})();
