// 1) Étoiles du décor
const stars = document.querySelector('.stars');
if (stars) {
  for (let i = 0; i < 160; i++) {
    const star = document.createElement('i');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 50 + '%';
    star.style.animationDelay = -Math.random() * 3 + 's';
    stars.append(star);
  }
}

// 2) Menu burger (mobile)
const navbar = document.querySelector('.navbar');
const burger = document.querySelector('.burger');
if (navbar && burger) {
  burger.addEventListener('click', () => navbar.classList.toggle('open'));
  navbar.querySelectorAll('nav a').forEach(link =>
    link.addEventListener('click', () => navbar.classList.remove('open'))
  );
}

// 3) Lien actif dans le menu (page courante)
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navbar nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (!href.includes('#') && href === currentPage) link.classList.add('active');
});

// 4) Apparition progressive des projets, cubes et blocs au scroll
const items = document.querySelectorAll('.project, .card, .block');
items.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
items.forEach(el => observer.observe(el));
