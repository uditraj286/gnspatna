/* ===== MAIN.JS — Gyan Niketan School (Premium) ===== */

document.addEventListener('DOMContentLoaded', () => {

  /* -------- Preloader -------- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hidden'), 1200);
    });
    /* Fallback hide after 3s */
    setTimeout(() => preloader.classList.add('hidden'), 3000);
  }

  /* -------- Scroll Progress Bar -------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = percent + '%';
  }

  /* -------- Navbar Scroll -------- */
  const navbar = document.getElementById('navbar');
  const hero = document.getElementById('hero');

  /* -------- Back to Top -------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    /* Navbar */
    const heroBottom = hero ? hero.offsetHeight * 0.3 : 200;
    navbar.classList.toggle('scrolled', window.scrollY > heroBottom);

    /* Progress */
    updateScrollProgress();

    /* Back to Top */
    if (backToTop) {
      backToTop.classList.toggle('show', window.scrollY > 600);
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -------- Mobile Menu -------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function toggleMenu() {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    mobileOverlay.classList.toggle('show');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  }
  hamburger.addEventListener('click', toggleMenu);
  mobileOverlay.addEventListener('click', toggleMenu);
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) toggleMenu();
    });
  });

  /* -------- Scroll Reveal -------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* -------- Stats Counter Animation -------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsCounted = false;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      /* Ease out cubic */
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsCounted) {
          statsCounted = true;
          statNumbers.forEach(el => animateCounter(el));
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  /* -------- Education Journey Tabs -------- */
  const journeyTabs = document.querySelectorAll('.journey-tab');
  const journeyContents = document.querySelectorAll('.journey-content');

  journeyTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      journeyTabs.forEach(t => t.classList.remove('active'));
      journeyContents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  /* -------- FAQ -------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* -------- AI Search -------- */
  const searchData = [
    { title: 'Admissions Open 2026-27', category: 'Admissions', section: '#hero' },
    { title: 'Fee Structure & Payment', category: 'Fees', section: '#quick-links' },
    { title: 'Parent Portal Login', category: 'Portal', section: '#quick-links' },
    { title: 'Academic Calendar', category: 'Calendar', section: '#calendar' },
    { title: 'Kindergarten Program', category: 'Academics', section: '#education-journey' },
    { title: 'Primary School Curriculum', category: 'Academics', section: '#education-journey' },
    { title: 'Middle School Program', category: 'Academics', section: '#education-journey' },
    { title: 'Senior Secondary Streams', category: 'Academics', section: '#education-journey' },
    { title: 'Smart Classrooms', category: 'Facilities', section: '#why-learn' },
    { title: 'Sports Complex', category: 'Facilities', section: '#gallery' },
    { title: 'Science & Robotics Lab', category: 'Facilities', section: '#why-learn' },
    { title: 'Library & Media Center', category: 'Facilities', section: '#gallery' },
    { title: 'Annual Day Events', category: 'Events', section: '#calendar' },
    { title: 'Contact Us', category: 'Contact', section: '#footer' },
    { title: 'Careers at Gyan Niketan', category: 'Careers', section: '#footer' },
    { title: 'School Transport', category: 'Facilities', section: '#faq' },
    { title: 'Holistic Education', category: 'Academics', section: '#why-learn' },
    { title: 'Testimonials & Reviews', category: 'Community', section: '#testimonials' },
    { title: 'Principal\'s Message', category: 'About', section: '#principal' },
    { title: 'Campus Gallery', category: 'Campus', section: '#gallery' },
    { title: 'School Statistics', category: 'About', section: '#stats' },
  ];

  const searchInput = document.getElementById('ai-search');
  const searchResults = document.getElementById('searchResults');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      if (query.length < 2) { searchResults.classList.remove('show'); return; }

      const matches = searchData.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );

      if (matches.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item"><h5>No results found</h5></div>';
      } else {
        searchResults.innerHTML = matches.map(m =>
          `<div class="search-result-item" data-section="${m.section}">
            <h5>${m.title}</h5>
            <span>${m.category}</span>
          </div>`
        ).join('');
      }
      searchResults.classList.add('show');

      searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          const section = item.dataset.section;
          if (section) {
            document.querySelector(section)?.scrollIntoView({ behavior: 'smooth' });
          }
          searchResults.classList.remove('show');
          searchInput.value = '';
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrapper')) searchResults.classList.remove('show');
    });
  }

  /* -------- Smooth Scroll for Anchor Links -------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* -------- Lazy Loading Images -------- */
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });
  lazyImages.forEach(img => imgObserver.observe(img));

  /* -------- Active Nav Highlight on Scroll -------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links li a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active-link');
      }
    });
  });

  /* -------- Parallax Hero on Scroll -------- */
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.1)`;
      }
    });
  }

  /* -------- Live Visitor Counter -------- */
  const visitorNum = document.getElementById('visitorNum');
  if (visitorNum) {
    let count = 200 + Math.floor(Math.random() * 100);
    visitorNum.textContent = count;
    setInterval(() => {
      count += Math.floor(Math.random() * 7) - 3;
      count = Math.max(150, Math.min(400, count));
      visitorNum.textContent = count;
    }, 4000);
  }

  /* -------- Typing Effect -------- */
  const typingEl = document.getElementById('typingText');
  if (typingEl) {
    const phrases = [
      'Inspiring Excellence. Building Future Leaders.',
      'Where every child discovers their unique potential.',
      'CBSE curriculum with 21st century skills.',
      'Nurturing minds since 1986 in Patna, Bihar.',
      'Admissions open for session 2026-27!',
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    function typeEffect() {
      const current = phrases[phraseIdx];
      if (!isDeleting) {
        typingEl.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          isDeleting = true;
          setTimeout(typeEffect, 2000);
          return;
        }
        setTimeout(typeEffect, 50);
      } else {
        typingEl.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(typeEffect, 400);
          return;
        }
        setTimeout(typeEffect, 25);
      }
    }
    typeEffect();
  }

  /* -------- Admission Countdown -------- */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  if (cdDays) {
    /* Deadline: April 30, 2026 */
    const deadline = new Date('2026-04-30T23:59:59').getTime();

    function updateCountdown() {
      const now = Date.now();
      const diff = deadline - now;
      if (diff <= 0) {
        cdDays.textContent = '00';
        cdHours.textContent = '00';
        cdMins.textContent = '00';
        cdSecs.textContent = '00';
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      cdDays.textContent = String(d).padStart(2, '0');
      cdHours.textContent = String(h).padStart(2, '0');
      cdMins.textContent = String(m).padStart(2, '0');
      cdSecs.textContent = String(s).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }


  /* -------- Notification Popup -------- */
  const notifPopup = document.getElementById('notifPopup');
  const notifClose = document.getElementById('notifClose');
  const notifTitle = document.getElementById('notifTitle');
  const notifMsg = document.getElementById('notifMsg');

  if (notifPopup) {
    const notifications = [
      { title: '🎓 Admissions Open!', msg: 'Session 2026-27 admissions are now open. Limited seats available. Apply now!' },
      { title: '🏆 98% Board Result!', msg: 'Congratulations to our Class XII students for achieving outstanding results!' },
      { title: '📅 Annual Day - March 20', msg: 'Annual Day celebrations are coming. All parents are cordially invited.' },
      { title: '🤖 New Robotics Lab', msg: 'State-of-the-art Robotics & AI Lab inaugurated for future-ready learning.' },
      { title: '⚽ Sports Day Champions', msg: 'Inter-House Championship results are out. Congratulations to all winners!' },
    ];
    let notifIdx = 0;

    function showNotification() {
      const n = notifications[notifIdx];
      notifTitle.textContent = n.title;
      notifMsg.textContent = n.msg;
      notifPopup.classList.add('show');
      setTimeout(() => {
        notifPopup.classList.remove('show');
        notifIdx = (notifIdx + 1) % notifications.length;
      }, 6000);
    }

    /* Show first notification after 5s, then every 20s */
    setTimeout(showNotification, 5000);
    setInterval(showNotification, 20000);

    notifClose.addEventListener('click', () => {
      notifPopup.classList.remove('show');
    });
  }
});
