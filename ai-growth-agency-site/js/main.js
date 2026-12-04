// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Header border on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Arabic-Indic number formatting
const fmt = new Intl.NumberFormat('ar-SA');

// Count-up numbers in the hero dashboard
document.querySelectorAll('[data-count]').forEach(el => {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const dur = 1600;
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.card, .steps li, .plan, .faq details, .stat');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Contact form (front-end only: connect to your email/CRM service later)
const form = document.getElementById('contact-form');
const msg = form.querySelector('.form-msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  msg.className = 'form-msg';
  if (!name || !/^0?5\d{8}$/.test(phone.replace(/\s/g, ''))) {
    msg.textContent = 'فضلاً أدخل الاسم ورقم جوال صحيح يبدأ بـ 05.';
    msg.classList.add('err');
    return;
  }
  msg.textContent = `شكراً ${name}! استلمنا طلبك وسنتواصل معك قريباً.`;
  msg.classList.add('ok');
  form.reset();
});

document.getElementById('year').textContent = fmt.format(new Date().getFullYear()).replace(/٬/g, '');
