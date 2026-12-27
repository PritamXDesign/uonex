// UONEX. interactive polish: scroll reveal, search modal, mobile navigation, glass navbar contrast

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.mobile-menu-toggle');
  if (menuBtn && header) {
    menuBtn.addEventListener('click', () => {
      const isOpen = header.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    header.querySelectorAll('.main-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Search overlay modal
  const searchTrigger = document.getElementById('search-trigger');
  const searchModal = document.getElementById('search-modal');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');

  const closeSearch = () => {
    if (!searchModal) return;
    searchModal.hidden = true;
  };

  if (searchTrigger && searchModal) {
    searchTrigger.addEventListener('click', () => {
      searchModal.hidden = false;
      requestAnimationFrame(() => searchInput && searchInput.focus());
    });

    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });

    searchModal.querySelectorAll('.search-chip').forEach((chip) => {
      chip.addEventListener('click', closeSearch);
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', closeSearch);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
  });

  // 3. Scroll reveal animation
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Keep transparent glass navbar readable over cream sections
  if (header) {
    const bands = Array.from(document.querySelectorAll('main section, footer'));
    const updateNavbarTheme = () => {
      const probeY = Math.round(header.getBoundingClientRect().height * 0.5);
      const current = bands.find((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });
      header.classList.toggle('on-light', Boolean(current && current.classList.contains('section-cream')));
    };

    updateNavbarTheme();
    window.addEventListener('scroll', updateNavbarTheme, { passive: true });
    window.addEventListener('resize', updateNavbarTheme, { passive: true });
  }
});
