/* ============================================
   PORTFOLIO JS v2 — Full Animation Suite
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // ENHANCED PRELOADER with PERCENTAGE
  // ============================================
  const loader = document.querySelector('.loader');
  if (loader) {
    const percentEl = loader.querySelector('.loader__percent');
    const barFill = loader.querySelector('.loader__bar-fill');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 14;
      if (progress >= 100) progress = 100;
      if (percentEl) percentEl.textContent = Math.floor(progress) + '%';
      if (barFill) barFill.style.width = progress + '%';
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => loader.classList.add('hidden'), 400);
      }
    }, 80);
  }

  // ============================================
  // PARTICLE NETWORK (Neural Network style)
  // ============================================
  const canvas = document.getElementById('particle-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    let animationId;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }

    function initParticles() {
      const count = Math.min(Math.floor(window.innerWidth / 25), 60);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(14, 165, 233, ' + (p.opacity * 0.6) + ')';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(14, 165, 233, ' + alpha + ')';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150 && dist > 0.1) {
            const alpha = (1 - dist / 150) * 0.3;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = 'rgba(14, 165, 233, ' + alpha + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
            p.x += dx / dist * 0.3;
            p.y += dy / dist * 0.3;
          }
        }
      }
      animationId = requestAnimationFrame(drawParticles);
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    resizeCanvas();
    drawParticles();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else {
        drawParticles();
      }
    });
  }

  // ============================================
  // CUSTOM CURSOR (dot + ring with lerp)
  // ============================================
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover)').matches) {
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dotX = mouseX;
      dotY = mouseY;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      cursorDot.style.transform = 'translate(' + dotX + 'px, ' + dotY + 'px) translate(-50%, -50%)';
      cursorRing.style.transform = 'translate(' + ringX + 'px, ' + ringY + 'px) translate(-50%, -50%)';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .project-card, .blog-card, .stat-card, .filter-btn, input, textarea, select').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });

    document.addEventListener('mousedown', () => cursorRing.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursorRing.classList.remove('clicking'));
  }

  // ============================================
  // SCROLL PROGRESS BAR
  // ============================================
  const scrollProgress = document.querySelector('.scroll-progress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = progress + '%';
    }, { passive: true });
  }

  // ============================================
  // NAVIGATION
  // ============================================
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  const navLinks = document.querySelector('.nav__links');

  window.addEventListener('scroll', () => {
    if (nav) {
      if (window.scrollY > 20) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ============================================
  // SCROLL REVEAL
  // ============================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal, .slide-left, .slide-right, .stagger-item').forEach(el => revealObserver.observe(el));

  // ============================================
  // TEXT SCRAMBLE on section titles
  // ============================================
  const scrambleChars = '!<>-_\\/[]{}—=+*^?#';
  function scrambleText(el) {
    const original = el.dataset.text || el.textContent;
    el.dataset.text = original;
    let frame = 0;
    const totalFrames = original.length * 3;

    function update() {
      let output = '';
      for (let i = 0; i < original.length; i++) {
        if (i < frame / 3) {
          output += original[i];
        } else if (original[i] !== ' ') {
          output += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        } else {
          output += ' ';
        }
      }
      el.textContent = output;
      frame++;
      if (frame < totalFrames) {
        requestAnimationFrame(update);
      } else {
        el.textContent = original;
      }
    }
    update();
  }

  const scrambleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        scrambleText(entry.target);
        scrambleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });
  document.querySelectorAll('[data-scramble]').forEach(el => scrambleObserver.observe(el));

  // ============================================
  // COUNTER ANIMATION
  // ============================================
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.counter);
    const duration = 1800;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(tick);
  }

  // ============================================
  // SKILL BAR ANIMATION
  // ============================================
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const level = fill.dataset.level || '100';
        setTimeout(() => {
          fill.style.width = level + '%';
        }, 150);
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.skill-bar__fill').forEach(el => skillObserver.observe(el));

  // ============================================
  // TYPEWRITER EFFECT (Hero)
  // ============================================
  const typedEl = document.querySelector('#typed-text');
  if (typedEl) {
    const phrases = [
      'Building AI & ML solutions',
      'Crafting RAG & Local LLM systems',
      'Power BI & Data Analytics',
      'Developing Full-Stack Web Apps',
      'Solving DSA in C++ & Python'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
      const current = phrases[phraseIndex];
      if (isDeleting) {
        typedEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === current.length) {
        delay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
      }

      setTimeout(typeWriter, delay);
    }
    setTimeout(typeWriter, 1000);
  }

  // ============================================
  // PROJECT FILTERING
  // ============================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            if (card.style.opacity === '0') card.style.display = 'none';
          }, 350);
        }
      });
    });
  });

  // ============================================
  // MAGNETIC BUTTONS
  // ============================================
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn, .nav__cta').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.25) + 'px)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ============================================
  // RIPPLE EFFECT on button click
  // ============================================
  document.querySelectorAll('.btn, .filter-btn, .nav__cta').forEach(el => {
    el.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // ============================================
  // CONTACT FORM VALIDATION
  // ============================================
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      contactForm.querySelectorAll('.form-error').forEach(err => err.classList.remove('show'));

      const name = contactForm.querySelector('#name');
      if (name && name.value.trim().length < 2) {
        showError(name, 'Name must be at least 2 characters');
        isValid = false;
      }

      const email = contactForm.querySelector('#email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && !emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      }

      const subject = contactForm.querySelector('#subject');
      if (subject && subject.value.trim().length < 3) {
        showError(subject, 'Subject must be at least 3 characters');
        isValid = false;
      }

      const message = contactForm.querySelector('#message');
      if (message && message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
      }

      if (isValid) {
        const successMsg = contactForm.querySelector('.form-success');
        if (successMsg) {
          successMsg.classList.add('show');
          contactForm.reset();
          setTimeout(() => successMsg.classList.remove('show'), 5000);
        }
      }
    });

    function showError(input, message) {
      const errorEl = input.parentElement.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('show');
      }
      input.style.borderColor = 'var(--danger)';
      input.addEventListener('input', () => {
        input.style.borderColor = '';
        if (errorEl) errorEl.classList.remove('show');
      }, { once: true });
    }
  }

  // ============================================
  // BACK TO TOP
  // ============================================
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    }, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // 3D TILT on cards
  // ============================================
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project-card, .stat-card, .blog-card, .cert-card, .tech-badge').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;
        card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-6px)';
        card.style.transition = 'transform 0.1s ease-out';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
    });
  }

  // ============================================
  // SMOOTH PAGE TRANSITIONS
  // ============================================
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function(e) {
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && this.target !== '_blank') {
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
          window.location.href = this.getAttribute('href');
        }, 300);
      }
    });
  });

  // ============================================
  // PARALLAX on hero elements
  // ============================================
  const heroSection = document.querySelector('.hero');
  if (heroSection && window.matchMedia('(hover: hover)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      const card = heroSection.querySelector('.hero__card');
      const social = heroSection.querySelector('.hero__social');
      if (card) {
        card.style.transform = 'translate(' + (x * -8) + 'px, ' + (y * -8) + 'px)';
        card.style.transition = 'transform 0.3s ease-out';
      }
      if (social) {
        social.style.transform = 'translate(' + (x * 4) + 'px, ' + (y * 4) + 'px)';
      }
    });
  }

  // ============================================
  // HERO CARD STATS STAGGER
  // ============================================
  const heroCardStats = document.querySelectorAll('.hero__card-stat');
  heroCardStats.forEach((stat, i) => {
    stat.style.opacity = '0';
    stat.style.transform = 'translateY(20px)';
    setTimeout(() => {
      stat.style.transition = 'opacity 0.6s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      stat.style.opacity = '1';
      stat.style.transform = 'translateY(0)';
    }, 800 + i * 150);
  });

  // ============================================
  // LETTER-BY-LETTER TITLE REVEAL
  // ============================================
  document.querySelectorAll('[data-letter-reveal]').forEach(el => {
    const text = el.textContent;
    el.innerHTML = '';
    [...text].forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'char-reveal';
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.animationDelay = (i * 0.03) + 's';
      el.appendChild(span);
    });
  });

});

// Fade in on arrival
window.addEventListener('pageshow', () => {
  document.body.style.opacity = '1';
});

/* ============================================
   CERTIFICATE VIEWER + VERIFICATION (experience.html)
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('certModal');
  if (!modal) return; // only runs on experience page

  // ---- Certificate data ----
  const CERT_DATA = {
    'powerbi-live': {
      title: 'Data to Dashboard in Power BI (Live Workshop)',
      issuer: 'SkillCourse',
      tagline: 'Satish Dhawale · Founder, SkillCourse',
      icon: '📊',
      date: 'September 21, 2026',
      credId: 'SC-IZ0N7WRAQ1',
      image: 'assets/certificates/SC-IZ0N7WRAQ1.png',
      linkedinUrl: 'https://www.linkedin.com/in/sawanpanditofficial/',
      instructor: 'Satish Dhawale',
      director: 'SkillCourse India',
      watermark: 'SC',
      skills: ['Power BI', 'Interactive Dashboards', 'Data Visualization', 'DAX', 'Business Intelligence']
    },
    'powerbi-30days': {
      title: '30 Days Power BI Micro Course',
      issuer: 'SkillCourse',
      tagline: 'Satish Dhawale · Founder, SkillCourse',
      icon: '📈',
      date: 'July 10, 2026',
      credId: 'SC-WSC1HNJPE4',
      image: 'assets/certificates/SC-WSC1HNJPE4.png',
      linkedinUrl: 'https://www.linkedin.com/in/sawanpanditofficial/',
      instructor: 'Satish Dhawale',
      director: 'SkillCourse India',
      watermark: 'SC',
      skills: ['Power BI', 'Data Modeling', 'ETL & Power Query', 'Reporting', 'Data Analytics']
    },
    'deloitte-da': {
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte · Forage',
      tagline: 'Tina McCreery · Chief HR Officer, Deloitte',
      icon: '🏢',
      date: 'August 9, 2026',
      credId: '6a50544ae65ae6339309e303',
      image: 'assets/certificates/deloitte-cert.png',
      pdf: 'assets/certificates/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a50544ae65ae6339309e303_1786270726162_completion_certificate.pdf',
      linkedinUrl: 'https://www.linkedin.com/in/sawanpanditofficial/details/certifications/',
      instructor: 'Tina McCreery',
      director: 'Deloitte Global',
      watermark: 'D',
      skills: ['Data Analysis', 'Forensic Technology', 'Spreadsheet Analytics', 'Data Cleaning']
    },
    'raushbyte-da': {
      title: 'Data Analyst Internship Certification',
      issuer: 'RaushByte Technologies',
      tagline: 'RaushByte Technologies · Industrial Internship',
      icon: '💼',
      date: 'July 30, 2026',
      credId: 'RBT/INT/2026/105',
      image: 'assets/certificates/raushbyte-cert.png',
      pdf: 'assets/certificates/nir72w65jlqxooodv336-sawan pandit.pdf',
      linkedinUrl: 'https://www.linkedin.com/in/sawanpanditofficial/details/experience/',
      instructor: 'Analytics Team Lead',
      director: 'RaushByte Technologies',
      watermark: 'RBT',
      skills: ['Data Analysis', 'Dashboard Creation', 'Report Preparation', 'Data Visualization']
    },
    'codsoft-ai': {
      title: 'Data Analytics & AI Internship Certification',
      issuer: 'CodSoft',
      tagline: 'CodSoft Virtual Internship Program',
      icon: '🤖',
      date: 'August 11, 2026',
      credId: 'CS-DA-2026-FED38F2',
      image: 'assets/certificates/codsoft-cert.png',
      pdf: 'assets/certificates/Sawan Pandit.pdf',
      linkedinUrl: 'https://www.linkedin.com/in/sawanpanditofficial/',
      instructor: 'CodSoft Mentorship Team',
      director: 'CodSoft Learning',
      watermark: 'CS',
      skills: ['Python', 'EDA', 'Sales Forecasting', 'Customer Segmentation', 'Scikit-learn']
    },
    'mern-tutedude': {
      title: 'Full Stack Web Development (MERN Stack)',
      issuer: 'TuteDude',
      tagline: 'TuteDude Certified Mentorship',
      icon: '🌐',
      date: 'June 2025',
      credId: 'TD-MERN-2025-9831X',
      image: null,
      linkedinUrl: 'https://www.linkedin.com/in/sawanpanditofficial/details/certifications/',
      instructor: 'TuteDude Tech Mentors',
      director: 'TuteDude Academy',
      watermark: 'TD',
      skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'RESTful APIs', 'Modern Web']
    }
  };

  const certView = document.getElementById('certificateView');
  const verifyBtn = document.getElementById('verifyCertBtn');
  const verifyPanel = document.getElementById('certVerification');
  let currentCert = null;

  // ---- Render certificate ----
  function renderCertificate(cert) {
    if (cert.image) {
      certView.innerHTML = `
        <div class="certificate-original">
          <div class="certificate-original__wrapper">
            <img src="${cert.image}" alt="${cert.title} Original Certificate" class="certificate-original__img">
            <div class="certificate-original__overlay">
              <a href="${cert.image}" target="_blank" rel="noopener noreferrer" class="certificate-original__zoom-btn" title="Open full high-resolution image in new tab">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                <span>Full View</span>
              </a>
              ${cert.pdf ? `
              <a href="${cert.pdf}" target="_blank" download class="certificate-original__zoom-btn" title="Download original PDF certificate">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                <span>Download PDF</span>
              </a>` : ''}
            </div>
          </div>
          <div class="certificate-original__info">
            <div class="certificate-original__tag">
              <span class="cert-status-dot"></span>
              <span><strong>Verified Original Certificate</strong> · ${cert.issuer}</span>
            </div>
            <div class="certificate-original__id">Credential ID: <strong>${cert.credId}</strong></div>
          </div>
        </div>`;
    } else {
      const skills = cert.skills.map(s => `<span class="certificate__skill">${s}</span>`).join('');
      certView.innerHTML = `
        <div class="certificate certificate--simulated">
          <div class="certificate__frame">
            <span class="certificate__corner certificate__corner--tl"></span>
            <span class="certificate__corner certificate__corner--tr"></span>
            <span class="certificate__corner certificate__corner--bl"></span>
            <span class="certificate__corner certificate__corner--br"></span>
            <div class="certificate__watermark">${cert.watermark || 'SP'}</div>
            <div class="certificate__header">
              <div class="certificate__issuer-logo">${cert.icon}</div>
              <div>
                <div class="certificate__issuer-name">${cert.issuer}</div>
                <div class="certificate__issuer-tagline">${cert.tagline}</div>
              </div>
            </div>
            <div class="certificate__title-label">Certificate of Completion</div>
            <div class="certificate__presented">This is to certify that</div>
            <div class="certificate__recipient">Sawan Pandit</div>
            <div class="certificate__course-label">has successfully completed the program</div>
            <div class="certificate__course">${cert.title}</div>
            <div class="certificate__skills">${skills}</div>
            <div class="certificate__footer">
              <div class="certificate__sig">
                <div class="certificate__sig-line"></div>
                <div class="certificate__sig-name">${cert.instructor}</div>
                <div class="certificate__sig-role">Course Instructor</div>
              </div>
              <div class="certificate__seal">
                <div class="certificate__seal-inner">VERIFIED<br>SEAL</div>
              </div>
              <div class="certificate__sig">
                <div class="certificate__sig-line"></div>
                <div class="certificate__sig-name">${cert.director}</div>
                <div class="certificate__sig-role">Program Director</div>
              </div>
            </div>
            <div class="certificate__meta">
              <span>Issued on: ${cert.date}</span>
              <span>Credential ID: <strong>${cert.credId}</strong></span>
            </div>
          </div>
        </div>`;
    }
  }

  // ---- Open / close modal ----
  function openModal(certId) {
    const cert = CERT_DATA[certId];
    if (!cert) return;
    currentCert = cert;
    renderCertificate(cert);
    if (verifyBtn) {
      verifyBtn.href = cert.linkedinUrl || 'https://www.linkedin.com/in/sawanpanditofficial/';
      verifyBtn.setAttribute('title', `Open LinkedIn post for ${cert.title}`);
    }
    const hint = document.getElementById('certModalHint');
    if (hint) {
      hint.innerHTML = `Credential ID: <strong>${cert.credId}</strong> · Click to view on LinkedIn`;
    }
    if (verifyPanel) {
      verifyPanel.hidden = true;
      verifyPanel.innerHTML = '';
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Click handlers on cert cards
  document.querySelectorAll('.cert-card--clickable').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.cert));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.cert);
      }
    });
  });

  // Close: backdrop, X, ESC
  modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // ---- Verify credential link click ----
  if (verifyBtn) {
    verifyBtn.addEventListener('click', (e) => {
      if (!currentCert) return;
      if (verifyPanel) {
        verifyPanel.hidden = false;
        verifyPanel.innerHTML = `
          <div class="cert-verification__result" style="margin-top:14px;">
            <div class="cert-verification__badge">✓</div>
            <h4>Opening LinkedIn Verification Post &hellip;</h4>
            <p class="cert-verification__msg">
              Redirecting to official LinkedIn post for <strong>${currentCert.title}</strong> (Credential ID: ${currentCert.credId}).
            </p>
          </div>`;
      }
    });
  }
});
