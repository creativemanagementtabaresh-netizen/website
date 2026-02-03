const body = document.body;
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const dropdownToggle = document.querySelector('.nav-dropdown-toggle');
const dropdownMenu = document.querySelector('.nav-dropdown-menu');
const langToggle = document.getElementById('lang-toggle');
const langMenu = document.getElementById('lang-menu');
const themeToggle = document.getElementById('theme-toggle');
const yearEl = document.getElementById('year');
const revealItems = document.querySelectorAll('.reveal');

const galleryTabs = document.querySelectorAll('.gallery-tabs .tab');
const galleryGroups = document.querySelectorAll('.gallery-group');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxCounter = document.querySelector('.lightbox-counter');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const lightboxZoomIn = document.querySelector('.lightbox-zoom-in');
const lightboxZoomOut = document.querySelector('.lightbox-zoom-out');
const lightboxReset = document.querySelector('.lightbox-reset');
const galleryItems = Array.from(document.querySelectorAll('[data-lightbox]'));

const clientsTrack = document.querySelector('.clients-track');
const clientsPrev = document.querySelector('.clients-btn-prev');
const clientsNext = document.querySelector('.clients-btn-next');

const mapWrapper = document.getElementById('map-3d-wrapper');
const mapRotateLeft = document.getElementById('map-rotate-left');
const mapRotateRight = document.getElementById('map-rotate-right');
const mapZoomIn = document.getElementById('map-zoom-in');
const mapZoomOut = document.getElementById('map-zoom-out');
const mapReset = document.getElementById('map-reset');

let lightboxIndex = 0;
let lightboxScale = 1;
let mapRotation = -10;
let mapScale = 1;

const setYear = () => {
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
};

const toggleMenu = () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
};

const toggleDropdown = () => {
  const isOpen = dropdownMenu.classList.toggle('open');
  dropdownToggle.setAttribute('aria-expanded', isOpen);
  dropdownMenu.setAttribute('aria-hidden', !isOpen);
};

const toggleLangMenu = () => {
  const isOpen = langMenu.classList.toggle('open');
  langToggle.setAttribute('aria-expanded', isOpen);
  langMenu.setAttribute('aria-hidden', !isOpen);
};

const setTheme = (theme) => {
  body.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-pressed', theme === 'dark');
  localStorage.setItem('theme', theme);
};

const toggleTheme = () => {
  const nextTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
};

const revealOnScroll = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));
};

const handleTabClick = (event) => {
  const target = event.currentTarget.getAttribute('data-target');
  galleryTabs.forEach((tab) => {
    tab.classList.toggle('active', tab === event.currentTarget);
    tab.setAttribute('aria-selected', tab === event.currentTarget);
  });

  galleryGroups.forEach((group) => {
    const isActive = `#${group.id}` === target;
    group.classList.toggle('active', isActive);
    group.toggleAttribute('hidden', !isActive);
  });
};

const openLightbox = (index) => {
  lightboxIndex = index;
  const item = galleryItems[lightboxIndex];
  const img = item.querySelector('img');
  if (!img) return;
  lightboxImage.src = img.src;
  lightboxTitle.textContent = img.alt;
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${galleryItems.length}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  lightboxScale = 1;
  lightboxImage.style.transform = `scale(${lightboxScale})`;
};

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};

const showLightboxItem = (direction) => {
  lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
  openLightbox(lightboxIndex);
};

const updateLightboxZoom = (delta) => {
  lightboxScale = Math.min(Math.max(lightboxScale + delta, 0.6), 2.4);
  lightboxImage.style.transform = `scale(${lightboxScale})`;
};

const resetLightboxZoom = () => {
  lightboxScale = 1;
  lightboxImage.style.transform = 'scale(1)';
};

const scrollClients = (direction) => {
  const scrollAmount = 220 * direction;
  clientsTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
};

const updateMapTransform = () => {
  mapWrapper.style.transform = `rotateX(12deg) rotateZ(${mapRotation}deg) scale(${mapScale})`;
};

const rotateMap = (delta) => {
  mapRotation += delta;
  updateMapTransform();
};

const zoomMap = (delta) => {
  mapScale = Math.min(Math.max(mapScale + delta, 0.6), 1.6);
  updateMapTransform();
};

const resetMap = () => {
  mapRotation = -10;
  mapScale = 1;
  updateMapTransform();
};

navToggle?.addEventListener('click', toggleMenu);
dropdownToggle?.addEventListener('click', toggleDropdown);
langToggle?.addEventListener('click', toggleLangMenu);

document.addEventListener('click', (event) => {
  if (!event.target.closest('.lang-switcher-wrapper')) {
    langMenu?.classList.remove('open');
    langToggle?.setAttribute('aria-expanded', 'false');
  }

  if (!event.target.closest('.nav-dropdown')) {
    dropdownMenu?.classList.remove('open');
    dropdownToggle?.setAttribute('aria-expanded', 'false');
  }
});

themeToggle?.addEventListener('click', toggleTheme);

galleryTabs.forEach((tab) => tab.addEventListener('click', handleTabClick));

galleryItems.forEach((item, index) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    openLightbox(index);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => showLightboxItem(-1));
lightboxNext?.addEventListener('click', () => showLightboxItem(1));
lightboxZoomIn?.addEventListener('click', () => updateLightboxZoom(0.2));
lightboxZoomOut?.addEventListener('click', () => updateLightboxZoom(-0.2));
lightboxReset?.addEventListener('click', resetLightboxZoom);

clientsPrev?.addEventListener('click', () => scrollClients(-1));
clientsNext?.addEventListener('click', () => scrollClients(1));

mapRotateLeft?.addEventListener('click', () => rotateMap(-8));
mapRotateRight?.addEventListener('click', () => rotateMap(8));
mapZoomIn?.addEventListener('click', () => zoomMap(0.1));
mapZoomOut?.addEventListener('click', () => zoomMap(-0.1));
mapReset?.addEventListener('click', resetMap);

setYear();
revealOnScroll();

const storedTheme = localStorage.getItem('theme');
if (storedTheme) {
  setTheme(storedTheme);
}
