document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const siteHeader = document.getElementById('siteHeader');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
      }
    });
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });

  const openLegal = document.getElementById('openLegal');
  const openPrivacy = document.getElementById('openPrivacy');
  const modalLegal = document.getElementById('modalLegal');
  const modalPrivacy = document.getElementById('modalPrivacy');
  const closeButtons = document.querySelectorAll('.modal-close');

  openLegal.addEventListener('click', (e) => {
    e.preventDefault();
    modalLegal.classList.add('active');
  });

  openPrivacy.addEventListener('click', (e) => {
    e.preventDefault();
    modalPrivacy.classList.add('active');
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close');
      document.getElementById(targetId).classList.remove('active');
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === modalLegal) {
      modalLegal.classList.remove('active');
    }
    if (e.target === modalPrivacy) {
      modalPrivacy.classList.remove('active');
    }
  });
});