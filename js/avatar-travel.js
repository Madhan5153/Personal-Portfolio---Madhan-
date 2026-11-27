/**
 * ==========================================================================
 * AVATAR MAGIC TRAVEL ANIMATION (Hero to About Scroll-Driven Journey)
 * ==========================================================================
 * 1. First Page (Hero): Avatar is still in its normal resting position.
 * 2. On Scroll: Hero avatar shrinks like magic and flies out to the right.
 * 3. Approaching About: Magic streak enters from the left, expanding into
 *    the standing avatar with folded hands on the left side of About.
 * 4. About Content: Sits on the right side of the avatar.
 * 5. Three Cards: Arranged in one single horizontal row at the bottom,
 *    equally spaced across the full page width.
 * 6. Fully reversible on scroll up and down.
 * ==========================================================================
 */

(() => {
  'use strict';

  // Elements
  const heroSection = document.getElementById('hero');
  const aboutSection = document.getElementById('about');
  const magicHeroAvatar = document.getElementById('magic-hero-avatar');
  const heroMagicTrail = document.getElementById('hero-magic-trail');
  const orbitContainer = document.querySelector('.orbit-container');
  const shards = document.querySelectorAll('.shard');
  const floatingCard = document.querySelector('.floating-glass-card');

  const aboutAvatarWrapper = document.getElementById('about-avatar-wrapper');
  const aboutArrivalStreak = document.getElementById('about-arrival-streak');
  const aboutMagicPortal = document.getElementById('about-magic-portal');
  const aboutContent = document.getElementById('about-content-col');
  const aboutCards = document.querySelectorAll('.about-card-item');

  if (!heroSection || !aboutSection || !magicHeroAvatar || !aboutAvatarWrapper) {
    return;
  }

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) {
    return;
  }

  // Smooth interpolated values for 60fps jitter-free playback
  let targetP1 = 0; // Hero exit progress (0 = still, 1 = flown out right)
  let currentP1 = 0;
  let targetP2 = 0; // About arrival progress (0 = offscreen left, 1 = arrived standing)
  let currentP2 = 0;

  let rafId = null;

  // Easing function: Smooth cubic ease out
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  // Easing function: Smooth cubic ease in
  const easeInCubic = (t) => t * t * t;
  // Easing function: Smooth ease in out
  const easeInOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  function updateScrollProgress() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    const winHeight = window.innerHeight || 800;
    const isMobile = window.innerWidth < 768;

    // --- 1. HERO EXIT PROGRESS (p1: 0 -> 1) ---
    // At scrollY = 0, p1 = 0 (image is completely still)
    // As user scrolls past ~450px, p1 reaches 1 (flown out right)
    const heroThreshold = Math.max(280, winHeight * 0.55);
    targetP1 = Math.min(1, Math.max(0, scrollY / heroThreshold));

    // --- 2. ABOUT ARRIVAL PROGRESS (p2: 0 -> 1) ---
    // Measured relative to the About section entering the viewport
    const aboutRect = aboutSection.getBoundingClientRect();
    const triggerStart = winHeight * 0.95; // begins when About top is near viewport bottom
    const triggerEnd = winHeight * 0.35;   // finishes when About top reaches upper third
    const rawP2 = (triggerStart - aboutRect.top) / (triggerStart - triggerEnd);
    targetP2 = Math.min(1, Math.max(0, rawP2));
  }

  function renderFrame() {
    // Lerp smoothing (0.16 for responsive yet fluid physics)
    currentP1 += (targetP1 - currentP1) * 0.16;
    currentP2 += (targetP2 - currentP2) * 0.16;

    // Threshold close values to exact 0 or 1 to prevent micro-jitters
    if (Math.abs(targetP1 - currentP1) < 0.001) currentP1 = targetP1;
    if (Math.abs(targetP2 - currentP2) < 0.001) currentP2 = targetP2;

    const p1 = currentP1;
    const p2 = currentP2;
    const winWidth = window.innerWidth;
    const isMobile = winWidth < 768;

    // ------------------------------------------------------------------------
    // HERO AVATAR: Shrink as magic & fly out of screen to the right
    // ------------------------------------------------------------------------
    if (magicHeroAvatar) {
      if (p1 <= 0.001) {
        // Still resting position on first page
        magicHeroAvatar.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
        magicHeroAvatar.style.opacity = '1';
        magicHeroAvatar.style.filter = 'none';
        if (heroMagicTrail) heroMagicTrail.style.opacity = '0';
      } else {
        const easeP1 = easeInCubic(p1);
        const flyDistance = winWidth * (isMobile ? 1.0 : 1.25);
        const tx = easeP1 * flyDistance;
        const scale = Math.max(0.08, 1 - 0.85 * p1);
        const rotate = p1 * 22; // slight forward flight tilt
        const blur = p1 * 5;
        const brightness = 1 + p1 * 1.8;
        const opacity = p1 > 0.85 ? Math.max(0, (1 - p1) / 0.15) : 1;

        magicHeroAvatar.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(1)}deg)`;
        magicHeroAvatar.style.opacity = opacity.toFixed(3);
        magicHeroAvatar.style.filter = `blur(${blur.toFixed(1)}px) brightness(${brightness.toFixed(2)}) drop-shadow(0 0 ${Math.round(p1 * 30)}px rgba(255, 122, 26, ${Math.min(1, p1 * 1.5).toFixed(2)}))`;

        // Glowing comet trail
        if (heroMagicTrail) {
          heroMagicTrail.style.opacity = (p1 > 0.04 && p1 < 0.95 ? Math.min(1, p1 * 2.2) : 0).toFixed(2);
        }
      }
    }

    // Fade out hero orbit tech chips and shards during magic takeoff
    const heroExtrasOpacity = Math.max(0, 1 - p1 * 2.2).toFixed(2);
    const heroExtrasScale = (1 - p1 * 0.25).toFixed(3);
    if (orbitContainer) {
      orbitContainer.style.opacity = heroExtrasOpacity;
      orbitContainer.style.transform = `scale(${heroExtrasScale})`;
    }
    if (floatingCard) {
      floatingCard.style.opacity = heroExtrasOpacity;
    }
    shards.forEach(shard => {
      shard.style.opacity = heroExtrasOpacity;
    });

    // ------------------------------------------------------------------------
    // ABOUT AVATAR: Magic streak comes from left side & manifests folded hands
    // ------------------------------------------------------------------------
    if (aboutAvatarWrapper) {
      if (p2 <= 0.001) {
        // Offscreen to the left before user scrolls to About
        const enterStartDist = -(winWidth * 0.9);
        aboutAvatarWrapper.style.transform = `translate3d(${enterStartDist.toFixed(1)}px, 0, 0) scale(0.15)`;
        aboutAvatarWrapper.style.opacity = '0';
        if (aboutArrivalStreak) aboutArrivalStreak.style.opacity = '0';
        if (aboutMagicPortal) aboutMagicPortal.style.opacity = '0';
      } else if (p2 >= 0.999) {
        // Fully arrived & resting in About section
        aboutAvatarWrapper.style.transform = 'translate3d(0, 0, 0) scale(1)';
        aboutAvatarWrapper.style.opacity = '1';
        if (aboutArrivalStreak) aboutArrivalStreak.style.opacity = '0';
        if (aboutMagicPortal) {
          aboutMagicPortal.style.opacity = '0.9';
          aboutMagicPortal.style.transform = 'scale(1)';
        }
      } else {
        const easeP2 = easeOutCubic(p2);
        const enterStartDist = -(winWidth * 0.85);
        // Translate from left edge into 0
        const tx = enterStartDist * (1 - easeP2);
        // Expand from magic point (scale 0.15) to full avatar (scale 1.0)
        const scale = 0.15 + 0.85 * easeP2;
        const opacity = Math.min(1, p2 * 1.8);

        aboutAvatarWrapper.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(3)})`;
        aboutAvatarWrapper.style.opacity = opacity.toFixed(3);

        // Arrival magic streak
        if (aboutArrivalStreak) {
          const streakOpacity = (p2 > 0.05 && p2 < 0.85 ? Math.sin(p2 * Math.PI) : 0).toFixed(2);
          aboutArrivalStreak.style.opacity = streakOpacity;
        }

        // Magic portal glow blooming
        if (aboutMagicPortal) {
          const portalScale = (0.3 + 0.7 * easeP2).toFixed(3);
          const portalOpacity = Math.min(1, p2 * 1.2).toFixed(2);
          aboutMagicPortal.style.transform = `scale(${portalScale})`;
          aboutMagicPortal.style.opacity = portalOpacity;
        }
      }
    }

    // ------------------------------------------------------------------------
    // ABOUT CONTENT: Slides into place on the right side of the avatar
    // ------------------------------------------------------------------------
    if (aboutContent) {
      if (p2 <= 0.001) {
        aboutContent.style.transform = 'translate3d(45px, 0, 0)';
        aboutContent.style.opacity = '0.2';
      } else if (p2 >= 0.999) {
        aboutContent.style.transform = 'translate3d(0, 0, 0)';
        aboutContent.style.opacity = '1';
      } else {
        const easeC = easeOutCubic(Math.min(1, Math.max(0, (p2 - 0.15) / 0.85)));
        const cx = (45 * (1 - easeC)).toFixed(1);
        const copacity = Math.min(1, Math.max(0, (p2 - 0.1) * 1.3)).toFixed(2);
        aboutContent.style.transform = `translate3d(${cx}px, 0, 0)`;
        aboutContent.style.opacity = copacity;
      }
    }

    // ------------------------------------------------------------------------
    // THREE BOTTOM CARDS: Slide up into a single horizontal row across the page
    // ------------------------------------------------------------------------
    if (aboutCards.length) {
      aboutCards.forEach((card, idx) => {
        const cardDelay = idx * 0.08;
        const cardP = Math.min(1, Math.max(0, (p2 - cardDelay) / (1 - cardDelay)));

        if (cardP <= 0.001) {
          card.style.transform = 'translate3d(0, 50px, 0) scale(0.95)';
          card.style.opacity = '0.1';
        } else if (cardP >= 0.999) {
          card.style.transform = 'translate3d(0, 0, 0) scale(1)';
          card.style.opacity = '1';
        } else {
          const easeCard = easeOutCubic(cardP);
          const ty = (50 * (1 - easeCard)).toFixed(1);
          const cardScale = (0.95 + 0.05 * easeCard).toFixed(3);
          const cardOpacity = Math.min(1, cardP * 1.5).toFixed(2);
          card.style.transform = `translate3d(0, ${ty}px, 0) scale(${cardScale})`;
          card.style.opacity = cardOpacity;
        }
      });
    }

    // Request next frame
    rafId = requestAnimationFrame(renderFrame);
  }

  // Initialize
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress, { passive: true });

  // Initial calculation and kickstart RAF loop
  updateScrollProgress();
  rafId = requestAnimationFrame(renderFrame);

  // Clean-up if reduced-motion changes dynamically
  prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches) {
      if (rafId) cancelAnimationFrame(rafId);
      if (magicHeroAvatar) {
        magicHeroAvatar.style.transform = '';
        magicHeroAvatar.style.opacity = '';
        magicHeroAvatar.style.filter = '';
      }
      if (aboutAvatarWrapper) {
        aboutAvatarWrapper.style.transform = '';
        aboutAvatarWrapper.style.opacity = '';
      }
      if (aboutContent) {
        aboutContent.style.transform = '';
        aboutContent.style.opacity = '';
      }
      aboutCards.forEach(c => {
        c.style.transform = '';
        c.style.opacity = '';
      });
    } else {
      updateScrollProgress();
      rafId = requestAnimationFrame(renderFrame);
    }
  });

})();
