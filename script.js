/* ============================================================
   PROJECTS — edit this list. cat must match a filter button:
   'short' | 'promo' | 'saas' | 'talking-head'
   t: 'wide' (16:9) or 'tall' (9:16)
   embed: YouTube/Vimeo/Drive /preview URL, or '' for a still-only tile
   src:   short mp4 for hover preview (optional)
   poster: thumbnail path
   ============================================================ */
const PROJECTS = [
  {
    client: 'Promo Videos',
    cat: 'promo',
    tags: 'Promo film · 45 sec',
    result: 'Result: +20% conversion increase',
    desc: 'Goal: increase the conversion rate.',
    media: [
      { t: 'wide', embed: 'https://drive.google.com/file/d/17RS0PQ4AaLdO9iXw6fDghxJZ-zr5eJeB/preview', src: '', poster: 'Thumbnails/promos/Promo1.png' },
      { t: 'wide', embed: 'https://drive.google.com/file/d/1CsbkM7oEHQDM09GejtLqFoWG1597rm_U/preview', src: '', poster: 'Thumbnails/promos/promo2.png' }
    ]
  },
  {
    client: 'Shorts / Reels',
    cat: 'short',
    tags: 'Short-form videos',
    result: 'Result: 6 million views',
    desc: 'Goal: hold viewer retention and increase watchtime.',
    media: [
      { t: 'tall', embed: 'https://drive.google.com/file/d/1oj_z_9tuxoDs6bdVjx-oPf7PzJuWtjaH/preview', src: '', poster: 'Thumbnails/shorts/liquid-death.jpg' },
      { t: 'tall', embed: 'https://drive.google.com/file/d/1CEGlFNVAq270VTBvFX8u_Jnk9gA3siCB/preview', src: '', poster: 'Thumbnails/shorts/10m-mobile-app.jpg' },
      { t: 'tall', embed: 'https://drive.google.com/file/d/1lOV41DuDn1Lc3dBz29hUoGXYzPmXuREW/preview', src: '', poster: 'Thumbnails/shorts/fractional.png' }
    ]
  },
  {
    client: 'SaaS Animations',
    cat: 'saas',
    tags: 'SaaS animation',
    result: 'Result: 27% brand perception increase',
    desc: 'Goal: easy-to-understand walkthrough; increase conversions with heavy motion graphics.',
    media: [
      { t: 'wide', embed: 'https://drive.google.com/file/d/1zHMzq___iYDW_J3-ty7mb-f7iQtf0KAC/preview', src: '', poster: 'Thumbnails/Saas/saas2.png' },
      { t: 'tall', embed: 'https://drive.google.com/file/d/1H2G4e-Z4Iwahy2YIB7ARoSsHUDez7xUL/preview', src: '', poster: 'Thumbnails/Saas/zoro-saas.png' }
    ]
  },
  {
    client: 'Talking Head',
    cat: 'talking-head',
    tags: 'Talking-head · YouTube',
    result: 'Result: 39% watch time',
    desc: 'Goal: hook viewers within 3 seconds.',
    media: [
      { t: 'wide', embed: 'https://drive.google.com/file/d/1tcWPpgYPsbBOmIbjXp4T_jgcaUXtPdfo/preview', src: '', poster: 'Thumbnails/talking-head/th3.png' },
      { t: 'tall', embed: 'https://drive.google.com/file/d/1D3PsgBO0hO5umLKeeX621b1juQF5LbEX/preview', src: '', poster: 'Thumbnails/talking-head/th1.png' },
      { t: 'tall', embed: 'https://drive.google.com/file/d/1LSuSshUiWhuHOQXwBm-dpfsiQ2bkQCMy/preview', src: '', poster: 'Thumbnails/talking-head/th2.png' }
    ]
  }
];

/* ============================================================
   SETUP
   ============================================================ */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGSAP  = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
const hasLenis = typeof window.Lenis !== 'undefined';
let lenis = null;

if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

/* ============================================================
   RENDER PROJECTS (before any GSAP work)
   ============================================================ */
function colsFor(media) {
  const n = media.length;
  if (n === 1) return '1fr';
  if (n === 2) {
    if (media[0].t === 'wide' && media[1].t === 'wide') return '1fr 1fr';
    if (media[0].t === 'wide') return '2fr 1fr';
    if (media[1].t === 'wide') return '1fr 2fr';
    return '1fr 1fr';
  }
  return media[0].t === 'wide' ? '2fr 1fr 1fr' : '1fr 1fr 1fr';
}

const workList = $('#workList');
if (workList) {
  workList.innerHTML = PROJECTS.map(p => {
    const media = (p.media || []).filter(m => m && (m.embed || m.src || m.poster));
    if (!media.length) return '';
    const tiles = media.map(m => {
      const bg = m.poster ? `style="background-image:url('${m.poster}')"` : '';
      return `<button type="button" class="m ${m.t}" data-embed="${m.embed || ''}" data-src="${m.src || ''}" aria-label="Play ${p.client} video" ${bg}><span class="play" aria-hidden="true"></span></button>`;
    }).join('');
    return `
      <article class="card" data-cat="${p.cat}">
        <header>
          <div><h3>${p.client}</h3><p>${p.desc}</p></div>
          <span class="meta">${p.tags}<b>${p.result}</b></span>
        </header>
        <div class="gallery" style="--cols:${colsFor(media)}">${tiles}</div>
      </article>`;
  }).join('');
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
if (hasLenis && !reduce) {
  try {
    lenis = new Lenis({ duration: 1.2 });
    lenis.on('scroll', () => hasGSAP && ScrollTrigger.update());
    if (hasGSAP) {
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  } catch (err) {
    console.warn('Lenis failed:', err);
    lenis = null;
  }
}

/* Anchor links — skip bare "#" so nothing jumps to top */
$$('a[href^="#"]:not([href="#"])').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const t = id.length > 1 && $(id);
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t);
    else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
});

/* ============================================================
   MOBILE MENU
   ============================================================ */
(() => {
  const nav = $('.nav');
  const btn = $('.menu-toggle');
  if (!nav || !btn) return;
  const close = () => {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  };
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('.nav .links a').forEach(a => a.addEventListener('click', close));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) close();
  });
  addEventListener('resize', () => {
    if (innerWidth > 820 && nav.classList.contains('open')) close();
  });
})();

/* ============================================================
   HERO INTRO
   ============================================================ */
if (hasGSAP && !reduce) {
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero h1', { y: 80, opacity: 0, duration: 1 })
    .from('.hero p',  { y: 30, opacity: 0, duration: .8 }, '-=.6')
    .from('.reel',    { y: 60, scale: .94, opacity: 0, duration: 1.1 }, '-=.6')
    .from('.hero .row', { y: 20, opacity: 0, duration: .7 }, '-=.5')
    .from('.nav', { y: -40, opacity: 0, duration: .8 }, '-=1');
}

/* ============================================================
   TIMECODE (paused when hero is offscreen)
   ============================================================ */
(() => {
  const tc = $('#tc');
  if (!tc || reduce) return;
  const t0 = performance.now();
  const pad = n => String(n).padStart(2, '0');
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(tc);
  (function tick(now) {
    if (visible) {
      const f = Math.floor((now - t0) / (1000 / 24));
      tc.textContent = `00:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
    }
    requestAnimationFrame(tick);
  })(t0);
})();

/* ============================================================
   STACKING CARD ANIMATION
   ============================================================ */
let stackCtx, stackTimer;
function stack() {
  stackCtx && stackCtx.revert();
  stackCtx = null;
  if (!hasGSAP || innerWidth <= 820 || reduce) return;
  const cards = $$('.card').filter(c => !c.hidden);
  if (cards.length < 2) return;
  stackCtx = gsap.context(() => {
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c, {
        scale: .95, opacity: .5, ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 110px', scrub: true }
      });
    });
  });
  ScrollTrigger.refresh();
}
stack();

addEventListener('resize', () => {
  clearTimeout(stackTimer);
  stackTimer = setTimeout(stack, 250);
});

/* ============================================================
   FILTERS
   ============================================================ */
$$('.f').forEach(b => b.addEventListener('click', () => {
  $$('.f').forEach(x => {
    const on = x === b;
    x.classList.toggle('on', on);
    x.setAttribute('aria-pressed', String(on));
  });
  const f = b.dataset.f;
  $$('.card').forEach(c => {
    c.hidden = f !== 'all' && c.dataset.cat !== f;
  });
  stack();
}));

/* ============================================================
   HOVER PREVIEWS (only for tiles that actually have src)
   ============================================================ */
$$('.m').forEach(m => {
  const src = m.dataset.src;
  if (!src) return;
  const v = document.createElement('video');
  Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: 'none' });
  m.prepend(v);
  m.addEventListener('mouseenter', () => v.play().catch(() => {}));
  m.addEventListener('mouseleave', () => { v.pause(); v.currentTime = 0; });
});

/* ============================================================
   VIDEO MODAL
   ============================================================ */
const modal = $('#modal');
const frame = $('#frame');
let lastFocused = null;

function openModal(embed, isTall) {
  if (!modal || !frame || !embed) return;
  lastFocused = document.activeElement;
  frame.src = embed + (embed.includes('?') ? '&' : '?') + 'autoplay=1';
  modal.classList.toggle('tall', isTall);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  lenis?.stop();
  modal.querySelector('.x')?.focus();
}

function closeModal() {
  if (!modal || !frame) return;
  modal.hidden = true;
  frame.removeAttribute('src');
  document.body.style.overflow = '';
  lenis?.start();
  lastFocused?.focus();
  lastFocused = null;
}

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-embed]');
  if (trigger && trigger.dataset.embed) {
    e.preventDefault();
    openModal(trigger.dataset.embed, trigger.classList.contains('tall'));
    return;
  }
  if (e.target.closest('[data-close]') || e.target === modal) {
    closeModal();
  }
});

addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
});

/* ============================================================
   MARQUEE — duplicate testimonials for a seamless loop
   ============================================================ */
(() => {
  const marq = $('.tg');
  if (!marq || reduce) return;
  marq.innerHTML += marq.innerHTML;
})();

/* ============================================================
   AVATAR FALLBACK (replaces inline onerror)
   ============================================================ */
$$('[data-avatar]').forEach(img => {
  img.addEventListener('error', () => {
    const parent = img.parentElement;
    const initials = (img.alt || '')
      .split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
    const span = document.createElement('span');
    span.className = 'av';
    span.textContent = initials;
    span.setAttribute('aria-hidden', 'true');
    img.replaceWith(span);
  });
});

/* ============================================================
   CONTACT FORM
   ============================================================ */
(() => {
  const form = $('#form');
  const status = $('#status');
  if (!form || !status) return;
  const btn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (btn?.disabled) return;
    status.textContent = 'Sending…';
    if (btn) btn.disabled = true;
    try {
      const r = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!r.ok) throw new Error();
      form.reset();
      status.textContent = "Message sent. I'll reply within 24 hours.";
    } catch {
      status.textContent = "Couldn't send your message. Please email me directly at showmiksaha04@gmail.com.";
    } finally {
      if (btn) btn.disabled = false;
    }
  });
})();
