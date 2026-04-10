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

  // ── Gallery: Auto-detect & Load Images ──
  const galleryGrid = document.getElementById('galleryGrid');
  const imageExtensions = ['webp', 'jpg', 'jpeg', 'png'];
  const maxImages = 15;
  let loadedCount = 0;

  const altTexts = [
    'Mini 2 Max gym member working out on cable machine',
    'Modern plate-loaded gym equipment at Mini 2 Max',
    'Member running on treadmill with entertainment screen',
    'Professional stair climber machine at Mini 2 Max',
    'Row of premium BOLTS treadmills at Mini 2 Max',
    'Dumbbell rack with blue LED ambient lighting',
    'Wide view of Mini 2 Max gym floor with members training',
    'Gym equipment and training area',
    'Fitness training session at Mini 2 Max',
    'Mini 2 Max Fitness Zone interior'
  ];

  function createGalleryItem(src, alt) {
    const item = document.createElement('a');
    item.href = src;
    item.className = 'gallery-item glightbox';
    item.setAttribute('data-gallery', 'gym');

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';
    overlay.innerHTML = '<i class="fas fa-expand"></i>';

    item.appendChild(img);
    item.appendChild(overlay);
    return item;
  }

  function tryLoadImage(index) {
    if (index > maxImages) {
      initLightbox();
      return;
    }

    const basePath = 'Images/image-' + index;
    let tried = 0;

    imageExtensions.forEach(ext => {
      const src = basePath + '.' + ext;
      const tester = new Image();

      tester.onload = () => {
        // Prevent duplicate if multiple extensions match
        if (document.querySelector('.gallery-item img[src="' + src + '"]')) return;
        const alt = altTexts[index - 1] || 'Mini 2 Max Fitness Zone gym photo';
        const item = createGalleryItem(src, alt);
        item.setAttribute('data-aos', 'fade-up');
        item.setAttribute('data-aos-delay', String(loadedCount * 50));
        galleryGrid.appendChild(item);
        loadedCount++;
        AOS.refresh();
      };

      tester.onerror = () => {
        tried++;
        if (tried === imageExtensions.length) {
          // No image found for this index — stop probing further
          if (index <= 7) tryLoadImage(index + 1);
          else initLightbox();
        }
      };

      tester.src = src;
    });

    // Always try next index regardless
    tryLoadImage(index + 1);
  }

  function initLightbox() {
    // Small delay to let all images render
    setTimeout(() => {
      GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        closeOnOutsideClick: true
      });
    }, 300);
  }

  // Start loading from image-1
  tryLoadImage(1);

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
