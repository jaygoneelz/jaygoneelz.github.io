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

  const intro = document.querySelector('.hero-grid > div');
  const name = intro.querySelector('.hero-name');
  const rest = [...intro.children].filter(el => el !== name && el.offsetParent);
  const credits = document.querySelector('.credits');

  gsap.set(intro.children, { opacity: 1 });
  reveal();
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from(name.children, { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.12 })
    .from(rest, { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
    .from(credits, { opacity: 0, duration: 0.6 }, '-=0.4');

  const items = gsap.utils.toArray('.section-head, .feature, .card, .resume-item, .resume-skill-row');
  gsap.set(items.filter(el => el.getBoundingClientRect().top > innerHeight * 0.9), { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.06, overwrite: true }),
  });

  // content can grow after load (full work history, track reordering), so keep trigger positions fresh
  new ResizeObserver(() => ScrollTrigger.refresh()).observe(document.getElementById('main'));
})();
