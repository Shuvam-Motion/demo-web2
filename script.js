/* EDIT YOUR PROJECTS HERE. cat: short | promo | talking
   t: 'wide' (16:9) or 'tall' (9:16). embed: YouTube/Vimeo embed URL. src: short mp4 for hover preview. poster: thumbnail image. */
const PROJECTS = [
  { client: 'Promo Videos', cat: 'promo', tags: 'Promo film, 45 sec', result: 'Result: +20% Conversation Increase', desc: 'The goal is increase the conversation rate',
    media: [{ t: 'wide', embed: 'https://drive.google.com/file/d/17RS0PQ4AaLdO9iXw6fDghxJZ-zr5eJeB/preview', src: '', poster: 'Thumbnails/Promo1.png' }, { t: 'tall', embed: 'https://drive.google.com/file/d/1LuhWr5tr9kmsRHaKwZyvg0qj2ITRBOQR/preview', src: '', poster: 'img/nathan-williams.jpeg' }, { t: 'tall', embed: '', src: '', poster: '' }] },
  { client: 'Client name', cat: 'short', tags: 'Short-form series', result: 'Result: X million views', desc: 'One line on the goal and what you did.',
    media: [{ t: 'tall', embed: '', src: '', poster: '' }, { t: 'tall', embed: '', src: '', poster: '' }, { t: 'tall', embed: '', src: '', poster: '' }] },
  { client: 'Client name', cat: 'talking', tags: 'Talking head, YouTube', result: 'Result: X% watch time', desc: 'One line on the goal and what you did.',
    media: [{ t: 'wide', embed: '', src: '', poster: '' }, { t: 'tall', embed: '', src: '', poster: '' }, { t: 'tall', embed: '', src: '', poster: '' }] },
  { client: 'Client name', cat: 'ads', tags: 'Ads, YouTube', result: 'Result: X% watch time', desc: 'One line on the goal and what you did.',
    media: [{ t: 'wide', embed: '', src: '', poster: '' }, { t: 'tall', embed: '', src: '', poster: '' }, { t: 'tall', embed: '', src: '', poster: '' }] }
  
];

const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

$('#workList').innerHTML = PROJECTS.map(p => `
<article class="card" data-cat="${p.cat}">
  <header><div><h3>${p.client}</h3><p>${p.desc}</p></div><span class="meta">${p.tags}<b>${p.result}</b></span></header>
  <div class="gallery" style="--cols:${p.media[0].t === 'wide' ? '2fr 1fr 1fr' : '1fr 1fr 1fr'}">
    ${p.media.map(m => `<button class="m ${m.t}" data-embed="${m.embed}" data-src="${m.src}" aria-label="Play ${p.client} video" ${m.poster ? `style="background-image:url(${m.poster})"` : ''}><span class="play"></span></button>`).join('')}
  </div>
</article>`).join('');

/* Smooth scroll synced with ScrollTrigger */
const lenis = reduce ? null : new Lenis({ duration: 1.2 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'), t = id.length > 1 && $(id);
  if (!t) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(t) : t.scrollIntoView({ behavior: 'smooth' });
}));

/* The one orchestrated moment: hero intro */
if (!reduce) {
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero h1', { y: 80, opacity: 0, duration: 1 })
    .from('.hero p', { y: 30, opacity: 0, duration: .8 }, '-=.6')
    .from('.reel', { y: 60, scale: .94, opacity: 0, duration: 1.1 }, '-=.6')
    .from('.hero .row', { y: 20, opacity: 0, duration: .7 }, '-=.5')
    .from('.nav', { y: -40, opacity: 0, duration: .8 }, '-=1');
}

/* Timecode on the showreel */
const tc = $('#tc'), t0 = performance.now(), pad = n => String(n).padStart(2, '0');
(function tick(now) {
  const f = Math.floor((now - t0) / (1000 / 24));
  tc.textContent = `00:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
  requestAnimationFrame(tick);
})(t0);

/* Stacking project cards (desktop) */
let stackCtx, rt;
function stack() {
  stackCtx && stackCtx.revert();
  if (innerWidth <= 820 || reduce) return;
  const cs = $$('.card').filter(c => !c.hidden);
  stackCtx = gsap.context(() => cs.forEach((c, i) => i < cs.length - 1 && gsap.to(c, {
    scale: .95, opacity: .5, ease: 'none',
    scrollTrigger: { trigger: cs[i + 1], start: 'top bottom', end: 'top 110px', scrub: true }
  })));
  ScrollTrigger.refresh();
}
addEventListener('load', stack);
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(stack, 250); });

/* Filters */
$$('.f').forEach(b => b.addEventListener('click', () => {
  $$('.f').forEach(x => x.classList.toggle('on', x === b));
  $$('.card').forEach(c => c.hidden = b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f);
  stack();
}));

/* Hover previews */
$$('.m').forEach(m => {
  if (!m.dataset.src) return;
  const v = document.createElement('video');
  Object.assign(v, { src: m.dataset.src, muted: true, loop: true, playsInline: true, preload: 'none' });
  m.prepend(v);
  m.addEventListener('mouseenter', () => v.play());
  m.addEventListener('mouseleave', () => { v.pause(); v.currentTime = 0; });
});

/* Video modal */
const modal = $('#modal'), frame = $('#frame');
function closeModal() { modal.hidden = true; frame.src = ''; lenis && lenis.start(); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-embed]');
  if (b && b.dataset.embed) {
    frame.src = b.dataset.embed + (b.dataset.embed.includes('?') ? '&' : '?') + 'autoplay=1';
    modal.classList.toggle('tall', b.classList.contains('tall'));
    modal.hidden = false;
    lenis && lenis.stop();
  } else if (e.target.closest('[data-close]') || e.target === modal) closeModal();
});
addEventListener('keydown', e => e.key === 'Escape' && !modal.hidden && closeModal());

/* Contact form (Formspree) */
const form = $('#form'), status = $('#status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.textContent = 'Sending…';
  try {
    const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error();
    form.reset();
    status.textContent = 'Message sent. I’ll reply within 24 hours.';
  } catch {
    status.textContent = 'Couldn’t send your message. Email me directly instead.';
  }
});
