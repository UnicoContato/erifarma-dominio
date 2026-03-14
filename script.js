document.getElementById('year').textContent = new Date().getFullYear();

const header = document.getElementById('header');
let lastScroll = 0;
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const current = window.scrollY;
      if (current > 80) {
        if (current > lastScroll + 4) {
          header.classList.add('hidden-header');
        } else if (current < lastScroll - 4) {
          header.classList.remove('hidden-header');
        }
      } else {
        header.classList.remove('hidden-header');
      }
      lastScroll = current;
      ticking = false;
    });
    ticking = true;
  }
});

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuBtn.classList.toggle('active');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.classList.remove('active');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => observer.observe(el));

const particles = document.getElementById('particles');
if (particles) {
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 30}%;
      --dur: ${3 + Math.random() * 5}s;
      --delay: ${Math.random() * 6}s;
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
      opacity: 0;
    `;
    particles.appendChild(p);
  }
}

const privacyBtn = document.getElementById('privacyBtn');
const modal = document.getElementById('privacyModal');
const closeModal = document.getElementById('closeModal');
const modalBackdrop = document.getElementById('modalBackdrop');

privacyBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
});

function closePrivacyModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

closeModal.addEventListener('click', closePrivacyModal);
modalBackdrop.addEventListener('click', closePrivacyModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePrivacyModal();
});