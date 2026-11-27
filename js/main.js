/**
 * ==========================================================================
 * MAIN JAVASCRIPT - MADHAN L PORTFOLIO
 * Features:
 * 1. Mobile Navigation & Drawer
 * 2. Dynamic Scroll-Driven Education Timeline Progress
 * 3. Interactive Skills Filter Matrix
 * 4. ScrollSpy Active Nav Highlight
 * 5. Scroll Reveal Animations
 * 6. LeetCode Count-up Animation (550+)
 * 7. Desktop Hero Parallax & Card Spotlight
 * 8. Live Working FormSubmit Email Submission
 * 9. Project Showcase Lightbox Modal
 * ==========================================================================
 */


document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. MOBILE NAVIGATION & DRAWER
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const toggleMobileMenu = (open) => {
    const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains('open');
    if (isOpen) {
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      navToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => toggleMobileMenu());

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        toggleMobileMenu(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. DYNAMIC SCROLL-DRIVEN EDUCATION TIMELINE
     Line starts from 1st dot (College) and ends at last dot (10th)
     Dots are centered vertically in the middle of each card
     -------------------------------------------------------------------------- */
  const timelineWrapper = document.getElementById('timeline-wrapper');
  const timelineTrackLine = document.querySelector('.timeline-track-line');
  const timelineProgressBeam = document.getElementById('timeline-progress-beam');
  const timelineItems = document.querySelectorAll('[data-timeline-item]');

  const updateTimelineProgress = () => {
    if (!timelineWrapper || !timelineTrackLine || !timelineProgressBeam) return;

    const dots = timelineWrapper.querySelectorAll('.timeline-dot');
    if (dots.length < 2) return;

    const wrapperRect = timelineWrapper.getBoundingClientRect();
    const firstDotRect = dots[0].getBoundingClientRect();
    const lastDotRect = dots[dots.length - 1].getBoundingClientRect();

    // Exactly from the center of dot 1 to the center of dot 3
    const startY = (firstDotRect.top + firstDotRect.height / 2) - wrapperRect.top;
    const endY = (lastDotRect.top + lastDotRect.height / 2) - wrapperRect.top;
    const totalLineHeight = Math.max(0, endY - startY);

    timelineTrackLine.style.top = `${startY}px`;
    timelineTrackLine.style.height = `${totalLineHeight}px`;
    timelineProgressBeam.style.top = `${startY}px`;

    const windowHeight = window.innerHeight;
    const triggerPoint = windowHeight * 0.55;
    const currentScrollInWrapper = triggerPoint - wrapperRect.top;
    const scrolledPastStart = currentScrollInWrapper - startY;

    let progress = totalLineHeight > 0 ? scrolledPastStart / totalLineHeight : 0;
    progress = Math.max(0, Math.min(progress, 1));

    const beamHeightPx = progress * totalLineHeight;
    timelineProgressBeam.style.height = `${beamHeightPx}px`;

    // Activate individual milestone dots as the beam passes them
    dots.forEach(dot => {
      const dotRect = dot.getBoundingClientRect();
      const dotCenterInWrapper = (dotRect.top + dotRect.height / 2) - wrapperRect.top;
      const dotOffset = dotCenterInWrapper - startY;

      if (beamHeightPx >= dotOffset - 2) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', updateTimelineProgress, { passive: true });
  window.addEventListener('resize', updateTimelineProgress, { passive: true });
  updateTimelineProgress();

  /* --------------------------------------------------------------------------
     3. INTERACTIVE SKILLS FILTER MATRIX
     -------------------------------------------------------------------------- */
  const filterTabs = document.querySelectorAll('.filter-tab-btn');
  const skillTiles = document.querySelectorAll('.skill-tile');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const selectedCategory = tab.getAttribute('data-filter');

      skillTiles.forEach(tile => {
        const tileCategory = tile.getAttribute('data-category');
        if (selectedCategory === 'all' || tileCategory === selectedCategory) {
          tile.classList.remove('hidden');
          tile.style.opacity = '1';
          tile.style.transform = 'translateY(0)';
        } else {
          tile.classList.add('hidden');
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     4. SCROLLSPY (ACTIVE NAVBAR LINK)
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-links .nav-link');

  const updateActiveNavLink = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      desktopNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });

      mobileLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* --------------------------------------------------------------------------
     5. SCROLL REVEAL (INTERSECTION OBSERVER)
     -------------------------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('revealed'));
  }

  /* --------------------------------------------------------------------------
     6. COUNT-UP ANIMATION FOR LEETCODE STATISTIC (550+)
     -------------------------------------------------------------------------- */
  const leetcodeCountEl = document.getElementById('leetcode-count');
  let countAnimated = false;

  const animateCountUp = (element, targetValue, duration = 1800) => {
    if (!element) return;
    const startTime = performance.now();
    const startValue = 0;

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOut);
      element.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = targetValue;
      }
    };

    requestAnimationFrame(step);
  };

  if (leetcodeCountEl && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countAnimated) {
          countAnimated = true;
          animateCountUp(leetcodeCountEl, 550, 1600);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statObserver.observe(leetcodeCountEl);
  }

  /* --------------------------------------------------------------------------
     7. INTERACTIVE 3D EYE & HEAD GAZE TRACKER (FOLLOWS MOUSE CURSOR)
     Wherever cursor moves on the screen, the avatar turns and gazes directly at it
     -------------------------------------------------------------------------- */
  const heroWrapper = document.getElementById('hero-visual-wrapper');
  const characterImg = document.getElementById('hero-character-img');
  const shards = document.querySelectorAll('.shard');
  const warmGlow = document.querySelector('.hero-warm-glow');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  if (!prefersReducedMotion && !isTouchDevice && characterImg) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let currentRotX = 0;
    let currentRotY = 0;
    let currentTransX = 0;
    let currentTransY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    // Smoothly return gaze to center when mouse leaves window
    document.addEventListener('mouseleave', () => {
      mouseX = window.innerWidth / 2;
      mouseY = window.innerHeight / 2;
    });

    const trackCursorGaze = () => {
      if (characterImg) {
        // Measure real position of the avatar's face in the viewport
        const rect = characterImg.getBoundingClientRect();
        // Face & eyes located around 52% X, 32% Y of image
        const faceCenterX = rect.left + rect.width * 0.52;
        const faceCenterY = rect.top + rect.height * 0.32;

        // Direction vector from character's eyes to user's cursor
        const deltaX = mouseX - faceCenterX;
        const deltaY = mouseY - faceCenterY;

        // Maximum rotation: ±18 deg horizontal, ±14 deg vertical
        const maxRotY = 18;
        const maxRotX = 14;

        // Scale by viewport size so full range reaches edges
        const targetRotY = Math.max(-maxRotY, Math.min(maxRotY, (deltaX / (window.innerWidth * 0.45)) * maxRotY));
        const targetRotX = Math.max(-maxRotX, Math.min(maxRotX, -(deltaY / (window.innerHeight * 0.45)) * maxRotX));

        // Subtle micro-translation for realistic 3D parallax
        const targetTransX = (deltaX / (window.innerWidth * 0.5)) * 14;
        const targetTransY = (deltaY / (window.innerHeight * 0.5)) * 10;

        // Smooth organic spring interpolation (lerp)
        currentRotX += (targetRotX - currentRotX) * 0.08;
        currentRotY += (targetRotY - currentRotY) * 0.08;
        currentTransX += (targetTransX - currentTransX) * 0.08;
        currentTransY += (targetTransY - currentTransY) * 0.08;

        // Apply 3D perspective rotation centered on the face!
        characterImg.style.transform = `perspective(900px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translate3d(${currentTransX.toFixed(2)}px, ${currentTransY.toFixed(2)}px, 15px)`;

        // Warm radial glow moves in depth opposite to head turn for enhanced 3D realism
        if (warmGlow) {
          warmGlow.style.transform = `translate3d(${-currentTransX * 1.5}px, ${-currentTransY * 1.2}px, 0)`;
        }

        // Shards float with slight depth parallax
        shards.forEach((shard, index) => {
          const factor = (index + 1) * 1.2;
          shard.style.transform = `translate3d(${-currentTransX * factor}px, ${-currentTransY * factor}px, 0)`;
        });
      }

      requestAnimationFrame(trackCursorGaze);
    };

    requestAnimationFrame(trackCursorGaze);
  }

  /* --------------------------------------------------------------------------
     8. CARD SPOTLIGHT HOVER EFFECT
     -------------------------------------------------------------------------- */
  const spotlightCards = document.querySelectorAll('[data-spotlight]');

  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* --------------------------------------------------------------------------
     8.1. HERO ROLE WRITTEN TYPE ANIMATION
     Live typewriter effect typing out "Software Developer" with glowing cursor
     -------------------------------------------------------------------------- */
  const typedRoleEl = document.getElementById('typed-role');
  if (typedRoleEl) {
    const roles = [
      'Software Developer',
      'Full Stack Developer',
      'Problem Solver',
      'Java & Spring Boot Engineer'
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeRoleLoop = () => {
      const currentText = roles[roleIdx];

      if (isDeleting) {
        charIdx--;
        typedRoleEl.textContent = currentText.substring(0, charIdx);
        typingSpeed = 40;
      } else {
        charIdx++;
        typedRoleEl.textContent = currentText.substring(0, charIdx);
        typingSpeed = 90;
      }

      if (!isDeleting && charIdx === currentText.length) {
        // Hold for 2.4 seconds on completed role
        typingSpeed = 2400;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 350;
      }

      setTimeout(typeRoleLoop, typingSpeed);
    };

    // Initial delay then start typing
    typedRoleEl.textContent = '';
    setTimeout(typeRoleLoop, 400);
  }

    /* --------------------------------------------------------------------------
     9. LIVE VERIFIED EMAIL SUBMISSION TO madhanlogu5@gmail.com
     Strict email verification, honeypot anti-spam, and FormSubmit AJAX delivery
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    const nameInput = contactForm.querySelector('#name');
    const emailInput = contactForm.querySelector('#email');
    const subjectInput = contactForm.querySelector('#subject');
    const messageInput = contactForm.querySelector('#message');
    const replyToInput = contactForm.querySelector('#form-replyto');
    const honeyInput = contactForm.querySelector('input[name="_honey"]');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');

    // Strict email validation regex: RFC 5322 compliant, requires domain with valid TLD >= 2 letters
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

    function validateEmail(val) {
      if (!val) return false;
      const trimmed = val.trim();
      if (!emailRegex.test(trimmed)) return false;
      // Disallow consecutive dots or trailing dots
      if (trimmed.includes('..') || trimmed.endsWith('.')) return false;
      // Check domain structure
      const parts = trimmed.split('@');
      if (parts.length !== 2) return false;
      const domain = parts[1];
      if (!domain.includes('.') || domain.startsWith('-') || domain.endsWith('-')) return false;
      return true;
    }

    // Live validation feedback on blur and input
    if (emailInput) {
      emailInput.addEventListener('input', () => {
        const val = emailInput.value.trim();
        if (replyToInput) replyToInput.value = val;
        if (val.length === 0) {
          emailInput.classList.remove('is-invalid', 'is-valid');
          if (emailError) emailError.style.display = 'none';
        } else if (validateEmail(val)) {
          emailInput.classList.remove('is-invalid');
          emailInput.classList.add('is-valid');
          if (emailError) emailError.style.display = 'none';
        }
      });

      emailInput.addEventListener('blur', () => {
        const val = emailInput.value.trim();
        if (val.length > 0 && !validateEmail(val)) {
          emailInput.classList.add('is-invalid');
          emailInput.classList.remove('is-valid');
          if (emailError) {
            emailError.textContent = 'Please enter a valid, deliverable email address (e.g., name@domain.com).';
            emailError.style.display = 'block';
          }
        }
      });
    }

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (nameInput.value.trim().length >= 2) {
          nameInput.classList.remove('is-invalid');
          if (nameError) nameError.style.display = 'none';
        }
      });
    }

    if (subjectInput) {
      subjectInput.addEventListener('input', () => {
        if (subjectInput.value.trim().length >= 3) {
          subjectInput.classList.remove('is-invalid');
          if (subjectError) subjectError.style.display = 'none';
        }
      });
    }

    if (messageInput) {
      messageInput.addEventListener('input', () => {
        if (messageInput.value.trim().length >= 10) {
          messageInput.classList.remove('is-invalid');
          if (messageError) messageError.style.display = 'none';
        }
      });
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Silent drop if spam honeypot is filled
      if (honeyInput && honeyInput.value.trim().length > 0) {
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      let hasError = false;

      // Validate Name
      if (name.length < 2) {
        if (nameInput) nameInput.classList.add('is-invalid');
        if (nameError) nameError.style.display = 'block';
        hasError = true;
      } else {
        if (nameInput) {
          nameInput.classList.remove('is-invalid');
          nameInput.classList.add('is-valid');
        }
        if (nameError) nameError.style.display = 'none';
      }

      // Validate Verified Email
      if (!validateEmail(email)) {
        if (emailInput) {
          emailInput.classList.add('is-invalid');
          emailInput.classList.remove('is-valid');
          emailInput.focus();
        }
        if (emailError) {
          emailError.textContent = 'Please enter a valid, verified email address (e.g., name@domain.com).';
          emailError.style.display = 'block';
        }
        showStatus('Please enter a verified, deliverable email address so Madhan can reply directly to you.', 'error');
        hasError = true;
      } else {
        if (emailInput) {
          emailInput.classList.remove('is-invalid');
          emailInput.classList.add('is-valid');
        }
        if (emailError) emailError.style.display = 'none';
      }

      // Validate Subject
      if (subject.length < 3) {
        if (subjectInput) subjectInput.classList.add('is-invalid');
        if (subjectError) subjectError.style.display = 'block';
        hasError = true;
      } else {
        if (subjectInput) {
          subjectInput.classList.remove('is-invalid');
          subjectInput.classList.add('is-valid');
        }
        if (subjectError) subjectError.style.display = 'none';
      }

      // Validate Message
      if (message.length < 10) {
        if (messageInput) messageInput.classList.add('is-invalid');
        if (messageError) messageError.style.display = 'block';
        hasError = true;
      } else {
        if (messageInput) {
          messageInput.classList.remove('is-invalid');
          messageInput.classList.add('is-valid');
        }
        if (messageError) messageError.style.display = 'none';
      }

      if (hasError) {
        if (!emailInput || validateEmail(email)) {
          showStatus('Please fill in all required fields accurately before submitting.', 'error');
        }
        return;
      }

      // Everything verified: Proceed with secure FormSubmit API delivery
      if (submitBtn) {
        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText ? btnText.textContent : 'Send Message';
        if (btnText) btnText.textContent = 'Verifying & Sending...';

        try {
          const response = await fetch('https://formsubmit.co/ajax/madhanlogu5@gmail.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name: name,
              email: email,
              _replyto: email,
              subject: subject,
              message: message,
              _template: 'table',
              _captcha: 'false',
              _subject: 'New Portfolio Message from ' + name + ': ' + subject
            })
          });

          const data = await response.json().catch(() => ({}));

          if (data.success === 'true' || data.success === true) {
            showStatus('✓ Thank you, ' + name + '! Your verified message has been sent directly to Madhan\'s inbox (madhanlogu5@gmail.com). You will receive a response shortly.', 'success');
            contactForm.reset();
            [nameInput, emailInput, subjectInput, messageInput].forEach(inp => {
              if (inp) inp.classList.remove('is-valid', 'is-invalid');
            });
          } else if (data.message && data.message.toLowerCase().includes('activation')) {
            showStatus('⚡ Activation Link Sent: FormSubmit sent an activation email to madhanlogu5@gmail.com. Click "Activate Form" in that email once to start receiving all submissions!', 'warning');
            contactForm.reset();
          } else if (response.ok) {
            showStatus('✓ Thank you, ' + name + '! Your message has been routed to madhanlogu5@gmail.com.', 'success');
            contactForm.reset();
          } else {
            const errDetail = data.message || 'Unable to route message through API.';
            const mailtoBody = 'From: ' + name + ' (' + email + ')\n\n' + message;
            const mailtoFallback = 'mailto:madhanlogu5@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(mailtoBody);
            formStatus.innerHTML = errDetail + ' <a href="' + mailtoFallback + '" style="color: var(--yellow); text-decoration: underline; font-weight: bold; margin-left: 6px;">Click here to send directly to madhanlogu5@gmail.com</a>.';
            formStatus.className = 'form-status warning';
            formStatus.style.display = 'block';
          }
        } catch (error) {
          // Fallback if offline, adblocked, or network blocked
          const mailtoBody = 'From: ' + name + ' (' + email + ')\n\n' + message;
          const mailtoFallback = 'mailto:madhanlogu5@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(mailtoBody);
          formStatus.innerHTML = '⚠️ Direct network connection blocked. <a href="' + mailtoFallback + '" style="color: var(--orange); text-decoration: underline; font-weight: bold; margin-left: 4px;">Click here to send directly to madhanlogu5@gmail.com via your email app</a>.';
          formStatus.className = 'form-status warning';
          formStatus.style.display = 'block';
        } finally {
          submitBtn.disabled = false;
          if (btnText) btnText.textContent = originalText;
        }
      }
    });
  }

  function showStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = 'form-status ' + type;
    formStatus.style.display = 'block';

    if (window.innerWidth < 768) {
      formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /* --------------------------------------------------------------------------
     10. PROJECT SHOWCASE LIGHTBOX MODAL
     Allows clicking any preview card mockup to inspect full-resolution screenshot
     -------------------------------------------------------------------------- */
  const projectLightbox = document.getElementById('project-lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const mockupFrames = document.querySelectorAll('[data-lightbox]');

  const openLightbox = (imgSrc, caption) => {
    if (!projectLightbox || !lightboxImage) return;
    lightboxImage.src = imgSrc;
    lightboxImage.alt = caption || 'Project screenshot preview';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    projectLightbox.classList.add('active');
    projectLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!projectLightbox) return;
    projectLightbox.classList.remove('active');
    projectLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (mockupFrames.length && projectLightbox) {
    mockupFrames.forEach(frame => {
      frame.addEventListener('click', (e) => {
        // Prevent opening if clicking an interactive sub-link or button inside
        if (e.target.closest('a') || e.target.closest('button')) return;
        const imgSrc = frame.getAttribute('data-lightbox');
        const caption = frame.getAttribute('data-caption');
        if (imgSrc) openLightbox(imgSrc, caption);
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', closeLightbox);
    }

    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener('click', closeLightbox);
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectLightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

});

