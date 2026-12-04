{
  const fmt = new Intl.NumberFormat('ar-SA');

  // Mobile navigation
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  // Nav background on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Spotlight that follows the pointer on service tiles
  document.querySelectorAll('.tile').forEach(tile => {
    tile.addEventListener('pointermove', e => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
      tile.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Count-up numbers
  const countUp = el => {
    const to = Number(el.dataset.to), start = performance.now(), dur = 1400;
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = fmt.format(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveal on scroll (staggered within each parent)
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
        e.target.style.transitionDelay = `${Math.max(0, sibs.indexOf(e.target)) * 80}ms`;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-to]').forEach(countUp);
        revealer.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    items.forEach(el => revealer.observe(el));
  } else {
    items.forEach(el => el.classList.add('in'));
    document.querySelectorAll('[data-to]').forEach(el => (el.textContent = fmt.format(el.dataset.to)));
  }

  // Contact form (front-end only: connect to an email or CRM service later)
  const form = document.getElementById('contact-form');
  const msg = form.querySelector('.form-msg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.replace(/\s/g, '');
    msg.className = 'form-msg';
    if (!name || !/^0?5\d{8}$/.test(phone)) {
      msg.textContent = 'فضلاً أدخل الاسم ورقم جوال صحيح يبدأ بـ 05.';
      msg.classList.add('err');
      return;
    }
    msg.textContent = `شكراً ${name}! استلمنا طلبك وسنتواصل معك قريباً.`;
    msg.classList.add('ok');
    form.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
}
