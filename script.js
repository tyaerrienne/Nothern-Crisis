// script.js - full interactions: theme transition, page overlay, reveal on scroll, parallax, ripple, mobile menu, simulated form

document.addEventListener('DOMContentLoaded', function () {
  // Page fade-in
  document.body.style.opacity = 0;
  document.body.style.transition = 'opacity 260ms ease';
  requestAnimationFrame(() => document.body.style.opacity = 1);

  // Ambient element exists in HTML (.theme-ambient)

  // Theme toggle with animated transition
  function setTheme(theme, animate = true) {
    const root = document.documentElement;
    if (animate) {
      root.classList.add('theme-transition');
      setTimeout(() => root.classList.remove('theme-transition'), 600);
    }
    root.setAttribute('data-theme', theme);
    localStorage.setItem('ledger_theme', theme);
  }
  const savedTheme = localStorage.getItem('ledger_theme') || 'light';
  setTheme(savedTheme, false);

  document.querySelectorAll('#dark-toggle, #dark-toggle-2, #dark-toggle-3, #dark-toggle-4, #dark-toggle-5, #dark-toggle-6').forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(current === 'dark' ? 'light' : 'dark', true);
      const ambient = document.querySelector('.theme-ambient');
      if (ambient) ambient.animate([{opacity:0.6, filter:'blur(0px)'},{opacity:1, filter:'blur(6px)'},{opacity:0.9, filter:'blur(0px)'}], {duration:520, easing:'ease-out'});
    });
  });

  /* ===========================
   BACK TO TOP BUTTON
   =========================== */

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

  // Page overlay for transitions
  const overlay = document.createElement('div');
  overlay.className = 'page-overlay';
  document.body.appendChild(overlay);

  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http')) return;
      if (href === window.location.pathname.split('/').pop()) return;
      e.preventDefault();
      overlay.classList.add('active');
      overlay.style.transform = 'scale(1.02)';
      overlay.style.opacity = '1';
      setTimeout(() => { window.location = href; }, 320);
    });
  });

  // Mobile menu toggle
  const hamburgerIds = ['hamburger','hamburger-2','hamburger-3','hamburger-4','hamburger-5','hamburger-6'];
  hamburgerIds.forEach(id => {
    const hamburger = document.getElementById(id);
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const open = mobileMenu.getAttribute('aria-hidden') === 'false';
        mobileMenu.setAttribute('aria-hidden', open ? 'true' : 'false');
        mobileMenu.style.opacity = open ? '0' : '1';
      });
    }
  });
  if (document.getElementById('mobile-menu')) {
    document.getElementById('mobile-menu').addEventListener('click', (e) => {
      if (e.target === document.getElementById('mobile-menu')) document.getElementById('mobile-menu').setAttribute('aria-hidden','true');
    });
  }

  // Reveal on scroll (IntersectionObserver)
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  document.querySelectorAll('.reveal, .news-card, .lead-content, .card-body, .article-body').forEach(el => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
    revealObserver.observe(el);
  });

  // Parallax for hero images (light)
  const parallaxContainers = document.querySelectorAll('[data-parallax="true"], .lead-media');
  function updateParallax() {
    const scrolled = window.scrollY;
    parallaxContainers.forEach(c => {
      const rect = c.getBoundingClientRect();
      const speed = 0.12;
      const offset = (rect.top + scrolled) * speed;
      const translate = Math.max(-18, Math.min(18, -offset / 20));
      const img = c.querySelector('img');
      if (img) img.style.transform = `translateY(${translate}px)`;
    });
  }
  window.addEventListener('scroll', throttle(updateParallax, 16), { passive: true });
  updateParallax();

  // Button ripple (improved)
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('pointerdown', function (e) {
      const rect = btn.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 1.2;
      circle.style.position = 'absolute';
      circle.style.left = (e.clientX - rect.left - size/2) + 'px';
      circle.style.top = (e.clientY - rect.top - size/2) + 'px';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.borderRadius = '50%';
      circle.style.background = 'rgba(255,255,255,0.12)';
      circle.style.transform = 'scale(0)';
      circle.style.transition = 'transform 520ms cubic-bezier(.2,.9,.3,1), opacity 520ms ease';
      circle.style.pointerEvents = 'none';
      btn.appendChild(circle);
      requestAnimationFrame(() => circle.style.transform = 'scale(1)');
      setTimeout(() => { circle.style.opacity = '0'; }, 420);
      setTimeout(() => { circle.remove(); }, 900);
    });
  });

  // Image placeholder hint: mark images with IMAGE_URL_HERE
  document.querySelectorAll('img').forEach(img => {
    if (img.src && img.src.includes('IMAGE_URL_HERE')) {
      img.style.outline = '2px dashed rgba(11,90,138,0.12)';
      img.title = 'Replace IMAGE_URL_HERE in the HTML with your image URL';
    }
  });

  // Simulated subscribe form handling (subscribe.html)
  const realisticForm = document.getElementById('realistic-subscribe');
  if (realisticForm) {
    realisticForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = document.getElementById('fake-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      submitBtn.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 700, easing: 'cubic-bezier(.2,.9,.3,1)' });
      setTimeout(() => {
        realisticForm.style.display = 'none';
        const result = document.getElementById('subscribe-result');
        if (result) result.setAttribute('aria-hidden', 'false');
        const name = document.getElementById('full-name').value.trim();
        const email = document.getElementById('email-address').value.trim();
        const list = JSON.parse(localStorage.getItem('ledger_subs') || '[]');
        list.push({ name: name || null, email: email, date: new Date().toISOString() });
        localStorage.setItem('ledger_subs', JSON.stringify(list));
      }, 900);
    });
  }

  // "Send via email" button
  const sendMail = document.getElementById('send-mail');
  if (sendMail) {
    sendMail.addEventListener('click', function () {
      const name = document.getElementById('full-name').value.trim();
      const email = document.getElementById('email-address').value.trim();
      const to = 'timothee.rodrigues12@gmail.com';
      const subject = encodeURIComponent('Subscription request — The Ledger');
      const bodyLines = [
        `Name: ${name || '—'}`,
        `Email: ${email || '—'}`,
        '',
        'Please add me to The Ledger classroom updates and newsletter.'
      ];
      const body = encodeURIComponent(bodyLines.join('\n'));
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  // Utility throttle
  function throttle(fn, wait) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= wait) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  // Prevent flash on back/forward
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) document.body.style.opacity = 1;
  });
});