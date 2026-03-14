// تمرير سلس للروابط الداخلية
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.pageYOffset - 80;

    window.scrollTo({
      top: offset,
      behavior: 'smooth',
    });

    const navLinks = document.getElementById('navLinks');
    if (navLinks && navLinks.classList.contains('nav__links--open')) {
      navLinks.classList.remove('nav__links--open');
    }
  });
});

// قائمة الموبايل
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('nav__links--open');
  });
}

// شريط تقدم التمرير
const progressBar = document.getElementById('scrollProgressBar');

function updateScrollProgress() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
}

window.addEventListener('scroll', updateScrollProgress);
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

// عدادات قسم الإنجازات
const counterElements = document.querySelectorAll('[data-counter]');
let countersInitialized = false;

function animateCounters() {
  if (countersInitialized) return;

  const triggerPoint = window.innerHeight * 0.85;
  counterElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      const duration = 1100;
      const startTimestamp = performance.now();

      const step = (currentTime) => {
        const elapsed = currentTime - startTimestamp;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const currentValue = Math.floor(target * easedProgress);
        el.textContent = `${currentValue}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}+`;
        }
      };

      requestAnimationFrame(step);
    }
  });

  const allTriggered = Array.from(counterElements).every((el) => {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight;
  });

  if (allTriggered) {
    countersInitialized = true;
    window.removeEventListener('scroll', handleScrollForCounters);
  }
}

function handleScrollForCounters() {
  animateCounters();
}

if (counterElements.length > 0) {
  window.addEventListener('scroll', handleScrollForCounters);
  window.addEventListener('load', animateCounters);
}

// تفعيل شريط المهارات بعد التحميل
window.addEventListener('load', () => {
  document.querySelectorAll('.skill-card__fill').forEach((bar) => {
    void bar.offsetWidth;
    bar.style.transform = 'scaleX(1)';
  });
});

// أنيميشن الظهور عند التمرير (للبطاقات مثل المشاريع والهيرو)
const revealElements = document.querySelectorAll('.reveal-on-scroll');

if ('IntersectionObserver' in window && revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-reveal-delay') || '0';
          entry.target.style.transitionDelay = `${parseInt(delay, 10)}ms`;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

