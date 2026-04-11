/* ========================================
   Mini 2 Max Fitness Zone — Scripts
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── AOS Init ──
  AOS.init({
    duration: 700,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic'
  });

  // ── Navbar Scroll Effect ──
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile Hamburger Menu ──
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ── Active Nav Link on Scroll ──
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = navLinks.querySelectorAll('a[href^="#"]');

  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  // ── Gallery Lightbox ──
  GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    closeOnOutsideClick: true
  });

  // ── Animated Stats Counter ──
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  let statsCounted = false;

  const countStats = () => {
    if (statsCounted) return;
    const statsBar = document.querySelector('.stats-bar');
    if (!statsBar) return;

    const rect = statsBar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      statsCounted = true;
      statNumbers.forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const increment = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + '+';
        }, 30);
      });
    }
  };

  window.addEventListener('scroll', countStats, { passive: true });
  countStats();

  // ── Contact Form Handler ──
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // In production, this would send data to a backend
    contactForm.style.display = 'none';
    formSuccess.classList.add('show');

    // Reset after 4 seconds
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.display = 'flex';
      formSuccess.classList.remove('show');
    }, 4000);
  });

});
