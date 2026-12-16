const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const iconHamburger = document.getElementById('icon-hamburger');
const iconClose = document.getElementById('icon-close');
const desktopNavLinks = document.querySelectorAll('header ul.md\\:flex a[href^="#"]');
const allHeaderLinks = document.querySelectorAll('header a[href^="#"]');
const sections = document.querySelectorAll('section[id]');
const el = document.getElementById('rotating-text');
  const list = ['FRONTEND DEVELOPER', 'TAILWIND DEVELOPER', 'UI/UX LEARNING', 'SMK TR STUDENT'];
  let i = 0;

const lenis = new Lenis({
  duration: 1.4,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

function closeMobileMenu() {
  menuToggle?.setAttribute('aria-expanded', 'false');
  mobileMenu?.classList.add('hidden');
  iconHamburger?.classList.remove('hidden');
  iconClose?.classList.add('hidden');
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.classList.toggle('hidden');
    iconHamburger?.classList.toggle('hidden');
    iconClose?.classList.toggle('hidden');
  });
}

desktopNavLinks.forEach((link) => {
  link.classList.add('px-3', 'py-1.5', 'rounded-full', 'transition');
});

function setActiveNav(id) {
  desktopNavLinks.forEach((link) => {
    const isMatch = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('text-white', isMatch);
    link.classList.toggle('bg-white/15', isMatch);
    link.classList.toggle('text-white/70', !isMatch);
  });
}

allHeaderLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetSelector = link.getAttribute('href');
    if (!targetSelector || targetSelector === '#') return;

    const targetEl = document.querySelector(targetSelector);
    if (targetEl) {
      e.preventDefault();
      closeMobileMenu();
      setActiveNav(targetSelector.slice(1));
      lenis.scrollTo(targetEl);
    }
  });
});

if (sections.length && desktopNavLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-30% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}
  setInterval(() => {
    el.style.opacity = 0;
    setTimeout(() => {
      el.textContent = list[++i % list.length];
      el.style.opacity = 1;
    }, 300);
  }, 3000);