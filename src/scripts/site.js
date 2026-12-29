// Menu, in-page navigation and photo carousel. No dependencies.
const nav = document.getElementById('nav');
const btn = document.getElementById('menu');

if (nav && btn) {
  function menu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }
  btn.onclick = () => menu(!nav.classList.contains('open'));
  nav.onclick = () => menu(false);

  function show() {
    const id = location.hash.slice(1) || 'beranda';
    const target = id !== 'beranda' ? document.getElementById(id) : null;
    nav.querySelectorAll('a').forEach((a) =>
      a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')
    );
    menu(false);
    target ? target.scrollIntoView() : scrollTo(0, 0);
  }
  // Clicking the link of the current hash should still scroll.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash) show();
  });
  addEventListener('hashchange', show);
  show();
}

// Carousel (only if the gallery exists)
const track = document.getElementById('track');
if (track) {
  const dots = [...document.querySelectorAll('#dots .dot')];
  const cur = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (i) => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  const prev = () => go(Math.max(0, cur() - 1));
  const next = () => go(Math.min(dots.length - 1, cur() + 1));
  document.getElementById('prev').onclick = prev;
  document.getElementById('next').onclick = next;
  dots.forEach((d, i) => (d.onclick = () => go(i)));
  track.addEventListener('scroll', () => dots.forEach((d, i) => d.classList.toggle('on', i === cur())));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
  dots[0]?.classList.add('on');
}
