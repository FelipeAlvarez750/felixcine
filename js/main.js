/* ============================================================
   FELIXCINE — main.js
   Librerías: Swiper.js, AOS e iconos Lucide
   ============================================================ */

'use strict';

/* ─── DATOS ─── */

const movies = [
  { title: 'Mortal Kombat 2',         year: 2026, rating: 8.9, genre: 'Accion',      icon: 'zap',         grad: '135deg,#1a1a2e,#4a0404' },
  { title: 'Michael',       year: 2026, rating: 8.5, genre: 'Dance',     icon: 'sun',         grad: '135deg,#1a0a00,#4a3200' },
  { title: 'Super Girl',  year: 2026, rating: 7.9, genre: 'Fantasia',      icon: 'leaf',        grad: '135deg,#0f2027,#203a43' },
  { title: 'Mario Bros 2',            year: 2026, rating: 7.1, genre: 'Comedia',   icon: 'home',        grad: '135deg,#0f0c29,#302b63' },
  { title: 'Toy Story 5',          year: 2026, rating: 7.9, genre: 'Comedia',    icon: 'heart',       grad: '135deg,#11998e,#0f3460' },
  { title: 'Los Vengadores',         year: 2023, rating: 8.0, genre: 'Fantasía',   icon: 'flask-conical', grad: '135deg,#4a1942,#c74b50' },
    { title: 'Demon Slayer El Castillo Inifinito',    year: 2025, rating: 10, genre: 'Anime',    icon: 'book-open',   grad: '135deg,#1f1c2c,#928dab' },

  { title: 'Rapidos y Furiosos 10',             year: 2024, rating: 7.3, genre: 'Accion', icon: 'music',       grad: '135deg,#0a0a0a,#2d2d2d' },
  { title: 'El gato con botas 2',    year: 2023, rating: 7.3, genre: 'Comedia',    icon: 'book-open',   grad: '135deg,#1f1c2c,#928dab' },
  { title: 'Sonic 3',    year: 2025, rating: 8.5, genre: 'Comedia',    icon: 'book-open',   grad: '135deg,#1f1c2c,#928dab' },

];

const series = [
  { title: 'El Oso',        season: 'S03', rating: 9.1, genre: 'Drama',      icon: 'utensils',     grad: '135deg,#232526,#414345' },
  { title: 'Fallout',         season: 'S01', rating: 8.5, genre: 'Sci-Fi',     icon: 'radiation',    grad: '135deg,#1c1c1c,#4e4e4e' },
  { title: 'La casa del Dragon', season: 'S02', rating: 8.0, genre: 'Fantasía',   icon: 'shield',       grad: '135deg,#1a0000,#4a0000' },
  { title: 'True Detective',  season: 'S04', rating: 8.3, genre: 'Thriller',   icon: 'search',       grad: '135deg,#0f2027,#203a43' },
  { title: 'Shogun',          season: 'S01', rating: 8.7, genre: 'Histórico',  icon: 'swords',       grad: '135deg,#1a0f00,#3d2b1f' },
  { title: '3 Problemas',  season: 'S01', rating: 7.5, genre: 'Sci-Fi',     icon: 'orbit',        grad: '135deg,#0d0d1a,#1a1a3e' },
];

/* ─── TARJETAS DE PELÍCULA DE RENDERIZADO ─── */

const mediaAssets = window.mediaAssets || {};

function getImage(collection, title) {
  return mediaAssets[collection]?.[title] || '';
}

function getCardBackground(grad, image) {
  if (!image) return `background:linear-gradient(${grad})`;

  return [
    `background-image:linear-gradient(180deg, rgba(5,5,10,0.05), rgba(5,5,10,0.58)), url('${image}')`,
    'background-size:cover',
    'background-position:center',
  ].join(';');
}

function applyHeroImages() {
  const heroImages = mediaAssets.hero || [];

  document.querySelectorAll('.poster-card .poster-bg').forEach((poster, index) => {
    const image = heroImages[index];
    if (!image) return;

    poster.style.backgroundImage = `linear-gradient(180deg, rgba(5,5,10,0.02), rgba(5,5,10,0.62)), url('${image}')`;
    poster.style.backgroundSize = 'cover';
    poster.style.backgroundPosition = 'center';
    poster.classList.add('has-image');
  });

  const featuredImage = getImage('featured', 'Oppenheimer');
  const featuredPoster = document.querySelector('.featured-poster-img');

  if (featuredImage && featuredPoster) {
    featuredPoster.style.backgroundImage = `linear-gradient(180deg, rgba(5,5,10,0.04), rgba(5,5,10,0.55)), url('${featuredImage}')`;
    featuredPoster.style.backgroundSize = 'cover';
    featuredPoster.style.backgroundPosition = 'center';
    featuredPoster.classList.add('has-image');
  }
}

function renderMovies() {
  const grid = document.getElementById('movieGrid');
  if (!grid) return;

  movies.forEach((m, i) => {
    const image = getImage('movies', m.title);
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String((i % 4) * 80));

    card.innerHTML = `
      <div class="movie-card-placeholder ${image ? 'has-image' : ''}" style="${getCardBackground(m.grad, image)}">
        <i data-lucide="${m.icon}"></i>
      </div>
      <div class="play-overlay">
        <button class="play-btn-overlay" aria-label="Reproducir ${m.title}">
          <i data-lucide="play"></i>
        </button>
      </div>
      <div class="movie-card-info">
        <div class="movie-card-title">${m.title}</div>
        <div class="movie-card-meta">
          <span>
            <i data-lucide="star" class="star-inline" style="width:12px;height:12px;color:#FACC15;fill:#FACC15;vertical-align:middle"></i>
            ${m.rating}
          </span>
          <span class="genre-tag">${m.genre}</span>
        </div>
        <div class="movie-card-year">${m.year}</div>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ─── RENDERIZADO DEL CARRUSEL DE SERIES ─── */

function renderSeries() {
  const wrapper = document.getElementById('swiperWrapper');
  if (!wrapper) return;

  series.forEach(s => {
    const image = getImage('series', s.title);
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';

    slide.innerHTML = `
      <div class="movie-card glow-card">
        <div class="movie-card-placeholder ${image ? 'has-image' : ''}" style="${getCardBackground(s.grad, image)};aspect-ratio:16/10;border-radius:12px 12px 0 0">
          <i data-lucide="${s.icon}"></i>
        </div>
        <div class="play-overlay">
          <button class="play-btn-overlay" aria-label="Reproducir ${s.title}">
            <i data-lucide="play"></i>
          </button>
        </div>
        <div class="movie-card-info">
          <div style="font-size:0.7rem;color:#A78BFA;font-weight:600;margin-bottom:2px">
            ${s.season} · NUEVO EPISODIO
          </div>
          <div class="movie-card-title">${s.title}</div>
          <div class="movie-card-meta">
            <span>
              <i data-lucide="star" style="width:12px;height:12px;color:#FACC15;fill:#FACC15;vertical-align:middle"></i>
              ${s.rating}
            </span>
            <span class="genre-tag">${s.genre}</span>
          </div>
        </div>
      </div>
    `;

    wrapper.appendChild(slide);
  });
}

/* ─── INICIALIZACION DE SWIPER ─── */

function initSwiper() {
  new Swiper('.mySwiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    freeMode: true,
    grabCursor: true,
  });
}

/* ─── INICIALIZACION DE AOS ─── */

function initAOS() {
  AOS.init({
    duration: 700,
    once: true,
    easing: 'ease-out-cubic',
  });
}

/* ─── BARRA DE CARGA ─── */

function hideLoader() {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    animateCounters();
  }, 1600);
}

/* ─── ANIMACIÓN DE CONTRARRESTO ─── */

function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = Number(el.dataset.target);
    let current = 0;
    const step = target / 60;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString('es');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString('es');
      }
    }, 20);
  });
}

/* ─── DESPLAZAMIENTO DE LA BARRA DE NAVEGACIÓN Y ENLACES ACTIVOS ─── */

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ─── MENU HAMBURGUESA ─── */

function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');
  if (!hamburger || !navbar) return;

  hamburger.addEventListener('click', () => {
    navbar.classList.toggle('menu-open');
  });

  document.querySelectorAll('#navLinks a').forEach(a => {
    a.addEventListener('click', () => navbar.classList.remove('menu-open'));
  });
}

/* ─── NAV ACTIVO EN DESPLAZAMIENTO ─── */

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

/* ─── SISTEMA DE PARTICULAS ─── */

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const colors = [
    'rgba(167,139,250,',
    'rgba(244,114,182,',
    'rgba(251,146,60,',
    'rgba(250,204,21,',
  ];

  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 70; i++) {
    particles.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 2 + 0.3,
      dx:    (Math.random() - 0.5) * 0.4,
      dy:    (Math.random() - 0.5) * 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ─── INCLINACIÓN 3D EN PILA DE CARTELES ─── */

function initPosterTilt() {
  const stack = document.querySelector('.poster-stack');
  if (!stack) return;

  stack.style.transition = 'transform 0.4s ease';
  stack.style.transformStyle = 'preserve-3d';

  stack.addEventListener('mousemove', e => {
    const rect = stack.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    stack.style.transform = `rotateY(${x * 15}deg) rotateX(${-y * 10}deg)`;
  });

  stack.addEventListener('mouseleave', () => {
    stack.style.transform = 'rotateY(0) rotateX(0)';
  });
}

/* ─── ARRANQUE DE LA APLICACION ─── */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Renderizar contenido dinámico
  applyHeroImages();
  renderMovies();
  renderSeries();

  // 2. Inicializar iconos de Lucide (volver a ejecutar después del contenido dinámico)
  lucide.createIcons();

  // 3. Bibliotecas de inicialización
  initSwiper();
  initAOS();

  // 4. Inicializar comportamientos de la interfaz de usuario
  initNavbar();
  initHamburger();
  initActiveNav();
  initParticles();
  initPosterTilt();
});

// Ocultar el indicador de carga una vez que la página se haya cargado por completo.
window.addEventListener('load', hideLoader);
