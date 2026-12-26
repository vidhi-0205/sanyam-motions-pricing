// All the movement on the page. It is switched off for visitors who ask for less motion.
if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.lagSmoothing(0); // keep time on slow devices, so prices always finish on the right number
  const all = s => gsap.utils.toArray(s), one = s => document.querySelector(s);
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Red line under the menu shows how far down the page you are
  gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

  // Headline: words rise into place
  const h1 = one('h1'), text = h1.textContent;
  h1.setAttribute('aria-label', text);
  h1.innerHTML = text.split(' ').map(w => `<span class="wd" aria-hidden="true"><span>${w}</span></span>`).join(' ');
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('h1 .wd>span', { yPercent: 115, rotation: 5, duration: .9, stagger: .06 })
    .from('.hero p:not(#say), .hero .go', { y: 24, autoAlpha: 0, duration: .7, stagger: .1 }, .35)
    .from('.stage .disc', { scale: 0, duration: 1, ease: 'back.out(1.5)' }, .15);

  // The word stage. Each word does what it says.
  const act = one('#act'), [a, b] = act.children, say = one('#say');
  const put = w => () => { a.textContent = b.textContent = w; say.textContent = `You say “${w}”`; };
  const reset = { x: 0, y: 0, scale: 1, rotation: 0, rotationX: 0, autoAlpha: 1 };
  const words = {
    grow: t => t.fromTo(act, { scale: .15 }, { scale: 1.22, duration: 1.3, ease: 'elastic.out(1,.55)' }),
    drop: t => t.fromTo(act, { y: () => -one('#stage').offsetHeight * .85 }, { y: 0, duration: 1.1, ease: 'bounce.out' })
      .fromTo('.stage .disc', { scaleY: 1, scaleX: 1 }, { scaleY: .93, scaleX: 1.04, duration: .1, yoyo: true, repeat: 1 }, '<.4'),
    cut: t => t.fromTo(act, { scale: .8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .3 })
      .to(a, { x: -34, y: -7, rotation: -3, duration: .35, ease: 'power4.out' }, '+=.3')
      .to(b, { x: 34, y: 7, rotation: -3, duration: .35, ease: 'power4.out' }, '<'),
    loud: t => t.fromTo(act, { scale: .7 }, { scale: 1.12, duration: .2 })
      .to(act, { x: 'random(-12,12)', y: 'random(-9,9)', rotation: 'random(-4,4)', duration: .05, repeat: 18, repeatRefresh: true })
      .to(act, { x: 0, y: 0, rotation: 0, duration: .1 }),
    flip: t => t.fromTo(act, { rotationX: -180, transformPerspective: 700 }, { rotationX: 360, duration: 1.2, ease: 'power3.out' })
  };
  const show = gsap.timeline({ repeat: -1, delay: .5 });
  for (const w in words) {
    const t = gsap.timeline();
    t.call(put(w)).set([act, a, b], reset);
    words[w](t);
    t.to(act, { autoAlpha: 0, scale: .9, duration: .2 }, '+=1');
    show.add(t);
  }
  ScrollTrigger.create({ trigger: '#stage', onToggle: s => s.isActive ? show.play() : show.pause() });

  // Work: the disc opens, the word slides behind the phone, the phone straightens up
  all('.grp').forEach((g, i) => {
    const q = gsap.utils.selector(g), side = i % 2 ? -1 : 1;
    gsap.timeline({ scrollTrigger: { trigger: q('.st'), start: 'top 95%', end: 'top 40%', scrub: .5 } })
      .from(q('.disc'), { scale: .45, ease: 'none' }, 0)
      .from(q('.bw'), { xPercent: 45 * side, ease: 'none' }, 0)
      .from(q('figure'), { y: 70, rotation: 9 * side, ease: 'none' }, 0);
    if (mouse) {
      const ph = q('.ph')[0], st = q('.st')[0];
      const rx = gsap.quickTo(ph, 'rotationX', { duration: .5 }), ry = gsap.quickTo(ph, 'rotationY', { duration: .5 });
      st.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 18); rx((.5 - (e.clientY - r.top) / r.height) * 12); });
      st.addEventListener('pointerleave', () => { rx(0); ry(0); });
    }
  });

  // Videos preview silently while on screen. One tap restarts them with sound.
  const videos = all('video');
  videos.forEach(v => {
    const btn = v.parentElement.querySelector('.snd'); let loud = false;
    v.controls = false; v.muted = true; v.loop = true; btn.hidden = false;
    new IntersectionObserver(([e]) => e.isIntersecting ? (loud || v.play().catch(() => {})) : v.pause(), { threshold: .35 }).observe(v);
    btn.onclick = () => {
      videos.forEach(o => o !== v && o.pause());
      loud = true; btn.hidden = true; v.loop = false; v.muted = false; v.controls = true; v.currentTime = 0; v.play().catch(() => {}); v.focus();
    };
  });

  // Carousel slides deal out like cards
  gsap.from('.ca img', { x: i => -i * 150, rotation: i => 8 - i * 3, y: 60, duration: 1.1, ease: 'power3.out', stagger: .04, clearProps: 'transform', scrollTrigger: { trigger: '.ca', start: 'top 82%', once: true } });

  // Prices: cards rise and each price drops from the normal price to the offer price
  all('#prices .c').forEach((c, i) => {
    const price = c.querySelector('strong'), old = c.querySelector('s'), last = price.textContent;
    const t = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 90%', once: true }, delay: i < 4 ? i * .09 : 0 });
    t.from(c, { y: 60, autoAlpha: 0, duration: .7, ease: 'power3.out', clearProps: 'transform' });
    if (old) {
      const n = { v: parseFloat(old.textContent.slice(1)) };
      price.textContent = old.textContent;
      t.to(n, { v: parseFloat(last.slice(1)), duration: .7, ease: "power2.inOut", onUpdate: () => price.textContent = '$' + Math.round(n.v), onComplete: () => price.textContent = last }, .35);
    }
  });

  // Section titles and the steps line
  all('section:not(.grp) h2').forEach(h => gsap.from(h, { y: 50, autoAlpha: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } }));
  gsap.from('#ln', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 85%', end: 'top 40%', scrub: .5 } });
  gsap.from('.steps>div', { y: 40, autoAlpha: 0, duration: .6, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true } });

  // The message pops in, and pops again when a visitor picks a price
  gsap.from('#msg', { scale: .7, rotation: -4, autoAlpha: 0, transformOrigin: '0 100%', duration: .8, ease: 'back.out(1.8)', scrollTrigger: { trigger: '#msg', start: 'top 90%', once: true } });
  one('#prices').addEventListener('click', e => e.target.closest('[data-i]') && gsap.fromTo('#msg', { scale: .92 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: .7, delay: .5, ease: 'elastic.out(1,.5)', overwrite: true }));

  // Buttons lean towards the mouse
  if (mouse) all('.go .b').forEach(el => {
    const x = gsap.quickTo(el, 'x', { duration: .4 }), y = gsap.quickTo(el, 'y', { duration: .4 });
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .22); y((e.clientY - r.top - r.height / 2) * .35); });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
}
