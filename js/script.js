document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // === КУРСОР ===
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  document.addEventListener('mousemove', (e) => {
    gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
    gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.3, ease: 'power2.out' });
  });
  document.querySelectorAll('a, .stone, .raw-card, .footer__big, .about__image').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });

  // === ПРОГРЕСС-БАР ===
  const progressBar = document.querySelector('.scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = ((scrollTop / docHeight) * 100) + '%';
  });

  // === СЧЁТЧИК СЕКЦИЙ (только для основных: 01, 02, 03, 04) ===
  const counterCurrent = document.querySelector('.section-counter__current');
  const mainSections = document.querySelectorAll('[data-section-id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.dataset.sectionId;
        counterCurrent.textContent = id;
        counterCurrent.style.transform = 'scale(1.3)';
        setTimeout(() => { counterCurrent.style.transform = 'scale(1)'; }, 300);
      }
    });
  }, { threshold: 0.5 });
  mainSections.forEach(s => sectionObserver.observe(s));

  // === АКТИВНАЯ ССЫЛКА В НАВИГАЦИИ ===
  const navLinks = document.querySelectorAll('.side-nav__link');
  navLinks.forEach(link => {
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      const linkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
          }
        });
      }, { threshold: 0.3 });
      linkObserver.observe(targetSection);
    }
  });

  // === HERO АНИМАЦИЯ ===
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('.hero__logo', { opacity: 1, y: 0, duration: 1, delay: 0.2 })
    .to('.hero__eyebrow', { opacity: 1, y: 0, duration: 1 }, '-=0.6')
    .to('.mask > span', { y: '0%', duration: 1.2, stagger: 0.15 }, '-=0.6')
    .to('.hero__desc', { opacity: 1, y: 0, duration: 1 }, '-=0.8')
    .to('.hero__cta', { opacity: 1, y: 0, duration: 1 }, '-=0.7');
    
  // === REVEAL ===
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // === TIMELINE ===
  const timelineLine = document.querySelector('.timeline__line-fill');
  ScrollTrigger.create({
    trigger: '.timeline', start: 'top 80%', end: 'bottom 20%', scrub: true,
    onUpdate: (self) => { timelineLine.style.height = (self.progress * 100) + '%'; }
  });
  const timelineItems = document.querySelectorAll('.timeline__item');
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
          const numEl = entry.target.querySelector('.timeline__num');
          const target = parseInt(numEl.dataset.count);
          const duration = 1500, start = performance.now();
          const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            numEl.textContent = String(Math.round(eased * target)).padStart(2, '0');
            if (progress < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
        }, index * 200);
      }
    });
  }, { threshold: 0.3 });
  timelineItems.forEach(item => timelineObserver.observe(item));

  // === ПАРАЛЛАКС О НАС ===
  const aboutImg = document.querySelector('.about__image');
  if (aboutImg && window.matchMedia('(min-width: 900px)').matches) {
    gsap.to(aboutImg, { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  // === ВИДЕО В ВОРОТАХ + 3D НАКЛОН ===
  document.querySelectorAll('.stone').forEach(stone => {
    const video = stone.querySelector('.stone__video');
    if (video) {
      stone.addEventListener('mouseenter', () => video.play().catch(() => {}));
      stone.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
    }
    stone.addEventListener('mousemove', (e) => {
      const rect = stone.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const cx = rect.width / 2, cy = rect.height / 2;
      gsap.to(stone, { rotateX: ((y - cy) / cy) * -8, rotateY: ((x - cx) / cx) * 8, duration: 0.4, ease: 'power2.out', transformPerspective: 1000 });
    });
    stone.addEventListener('mouseleave', () => gsap.to(stone, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' }));
  });

  // === МАГНИТНЫЙ ЭФФЕКТ ===
  document.querySelectorAll('.magnetic').forEach(elem => {
    elem.addEventListener('mousemove', (e) => {
      const rect = elem.getBoundingClientRect();
      gsap.to(elem, { x: (e.clientX - rect.left - rect.width / 2) * 0.4, y: (e.clientY - rect.top - rect.height / 2) * 0.4, duration: 0.3, ease: 'power2.out' });
    });
    elem.addEventListener('mouseleave', () => gsap.to(elem, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' }));
  });

  // === ПАРАЛЛАКС HERO ВИДЕО ===
  const heroVideo = document.querySelector('.hero__video video');
  if (heroVideo && window.matchMedia('(min-width: 900px)').matches) {
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      gsap.to(heroVideo, { x: (e.clientX / window.innerWidth - 0.5) * 30, y: (e.clientY / window.innerHeight - 0.5) * 30, duration: 1, ease: 'power2.out' });
    });
  }
});
