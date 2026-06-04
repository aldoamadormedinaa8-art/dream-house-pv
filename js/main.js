/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
});

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const overlay = document.querySelector('.nav-overlay') || (() => {
    const el = document.createElement('div');
    el.className = 'nav-overlay';
    document.body.appendChild(el);
    el.addEventListener('click', closeNav);
    return el;
  })();
  overlay.classList.toggle('active', navMenu.classList.contains('open'));
});

function closeNav() {
  navMenu.classList.remove('open');
  document.querySelector('.nav-overlay')?.classList.remove('active');
}

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeNav);
});

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (!link) return;
    const top = sec.offsetTop, bottom = top + sec.offsetHeight;
    link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
  });
}

/* ===== SCROLL ANIMATIONS ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll('.property-card, .service-card, .value-item, .zona-card, .testimonio-card, .section-header')
  .forEach(el => { el.classList.add('fade-in'); observer.observe(el); });

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ===== PROPERTY FILTERS ===== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.property-card').forEach(card => {
      const tags = card.dataset.filter || '';
      card.classList.toggle('hidden', filter !== 'todos' && !tags.includes(filter));
    });
  });
});

/* ===== SEARCH TABS ===== */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ===== FAV BUTTONS ===== */
document.querySelectorAll('.fav-btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    this.classList.toggle('active');
    const icon = this.querySelector('i');
    icon.className = this.classList.contains('active') ? 'fas fa-heart' : 'far fa-heart';
    showToast(this.classList.contains('active') ? '❤️ Guardado en favoritos' : 'Eliminado de favoritos');
  });
});

/* ===== TESTIMONIOS SLIDER ===== */
const track = document.getElementById('testimoniosTrack');
const cards = document.querySelectorAll('.testimonio-card');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let slidesPerView = window.innerWidth < 768 ? 1 : 2;
let totalSlides = Math.ceil(cards.length / slidesPerView);

function buildDots() {
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === currentSlide ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(index) {
  currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
  const cardWidth = track.querySelector('.testimonio-card').offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * slidesPerView * cardWidth}px)`;
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentSlide + 1));
buildDots();

window.addEventListener('resize', () => {
  slidesPerView = window.innerWidth < 768 ? 1 : 2;
  totalSlides = Math.ceil(cards.length / slidesPerView);
  currentSlide = 0;
  goToSlide(0);
  buildDots();
});

let autoSlide = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
track.addEventListener('mouseenter', () => clearInterval(autoSlide));
track.addEventListener('mouseleave', () => { autoSlide = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000); });

/* ===== CONTACT FORM ===== */
document.getElementById('contactoForm').addEventListener('submit', function (e) {
  e.preventDefault();
  showToast('✅ Mensaje enviado. ¡Pronto nos pondremos en contacto!');
  this.reset();
});

/* ===== TOAST ===== */
function showToast(msg, duration = 3200) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}
window.showToast = showToast;
