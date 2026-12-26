(() => {
  const root = document.documentElement;
  const reveal = () => root.classList.remove('motion-pending');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.Lenis) {
    reveal();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    autoRaf: false,
    anchors: true,
    prevent: node => !!node.closest?.('.modal-bg'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // the project dialog scrolls on its own, so pause page scrolling while it is open
  new MutationObserver(() => {
    document.body.classList.contains('modal-open') ? lenis.stop() : lenis.start();
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // hero: the name rises letter by letter from behind a mask
  const intro = document.querySelector('.hero-grid > div');
  const name = intro.querySelector('.hero-name');
  name.setAttribute('aria-label', name.textContent.replace(/\s+/g, ' ').trim());
  const letters = [];
  [...name.children].forEach(word => {
    const text = word.textContent;
    word.textContent = '';
    word.classList.add('word');
    word.setAttribute('aria-hidden', 'true');
    for (const c of text) {
      const ch = document.createElement('span');
      ch.className = 'ch';
      ch.textContent = c;
      word.append(ch);
      letters.push(ch);
    }
  });
  const rest = [...intro.children].filter(el => el !== name && el.offsetParent);

  gsap.set(intro.children, { opacity: 1 });
  reveal();
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from(letters, { yPercent: 115, duration: 1, stagger: 0.025 })
    .from(rest, { y: 18, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '-=0.6')
    .from('.credits', { opacity: 0, y: 12, duration: 0.7, ease: 'power3.out' }, '-=0.5')
    .from('.credits tbody tr', { opacity: 0, x: -12, duration: 0.45, stagger: 0.07, ease: 'power2.out' }, '-=0.45');

  // games heading stretches out to full width as it arrives, software heading wipes in from the left
  const gamesHead = document.querySelector('#games .section-head h2');
  if (gamesHead) {
    gsap.fromTo(gamesHead, { '--wdth': 62 }, {
      '--wdth': 125, ease: 'none',
      scrollTrigger: { trigger: gamesHead, start: 'top 95%', end: 'top 45%', scrub: 0.6 },
    });
  }
  const softHead = document.querySelector('#software .section-head h2');
  if (softHead) {
    gsap.from(softHead, {
      clipPath: 'inset(0 100% 0 0)', x: -24, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: softHead, start: 'top 85%', once: true },
    });
  }

  // metrics count up to their real value; the label keeps the final figure for screen readers
  const numberPart = /^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/;
  document.querySelectorAll('.metrics b').forEach(el => {
    const final = el.textContent;
    const m = final.match(numberPart);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ''));
    const decimals = (num.split('.')[1] || '').length;
    const grouped = num.includes(',');
    const format = v => pre + (grouped
      ? v.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : v.toFixed(decimals)) + post;
    el.setAttribute('aria-label', final);
    el.style.minWidth = el.offsetWidth + 'px';
    const counter = { v: 0 };
    el.textContent = format(0);
    gsap.to(counter, {
      v: target, duration: 1.4, ease: 'power2.out',
      onUpdate: () => { el.textContent = format(counter.v); },
      onComplete: () => { el.textContent = final; },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // project images drift a little against the scroll
  document.querySelectorAll('.feature-media .media').forEach(frame => {
    const art = frame.querySelector('img, svg');
    if (!art) return;
    gsap.fromTo(art, { yPercent: -4, scale: 1.08 }, {
      yPercent: 4, ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  const items = gsap.utils.toArray('.section-head p, .feature, .card, .resume-item, .resume-skill-row');
  gsap.set(items.filter(el => el.getBoundingClientRect().top > innerHeight * 0.9), { opacity: 0, y: 28 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });

  // content can grow after load (full work history, track reordering), so keep trigger positions fresh
  new ResizeObserver(() => ScrollTrigger.refresh()).observe(document.getElementById('main'));
})();
