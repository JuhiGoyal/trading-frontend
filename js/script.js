// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

// Check local storage or system preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
} else {
  // Default to dark as requested, but respect system if they really want light? 
  // Actually, design req says 'Dark luxury base', so default is dark.
  htmlEl.setAttribute('data-theme', 'dark');
}

themeBtn.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Mouse Cursor Glow Effect
const cursorGlow = document.querySelector('.cursor-glow');
document.addEventListener('mousemove', (e) => {
  gsap.to(cursorGlow, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.6,
    ease: 'power2.out'
  });
});

// --- KINETIC "QUANTUM" INTRO ---
const masterTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

// Session Check
// const hasPlayed = sessionStorage.getItem('apfx_intro_played');
const hasPlayed = false; // FORCE PLAY
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reusable Hero Animation Function
function runHeroAnimation(delay = 0) {
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: delay });
  heroTl
    .from('.badge-pill', { y: 20, opacity: 0, duration: 1.0 }, 0)
    .from('.hero-title', { y: 40, opacity: 0, duration: 1.0 }, 0.1)
    .from('.hero-lead', { y: 20, opacity: 0, duration: 0.8 }, 0.2)
    .from('.hero-cta button', { y: 20, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.3)
    .from('.trust-row', { opacity: 0, duration: 0.8 }, 0.4)
    .from('.glass-card', { scale: 0.95, opacity: 0, duration: 1.0, stagger: 0.2 }, 0.5);
}

if (hasPlayed || reducedMotion) {
  // SKIP INTRO
  gsap.set('.intro-loader', { display: 'none' });
  gsap.set('.logo, .desktop-nav a, .nav-actions', { opacity: 1, y: 0 });
  runHeroAnimation(0.2);
} else {
  // RUN KINETIC INTRO
  sessionStorage.setItem('apfx_intro_played', 'true');

  // Initial Setup
  gsap.set('header, main, footer', { opacity: 0, visibility: 'hidden' });
  // Letters start small, spaced out, invisible
  gsap.set('.intro-logo .letter', { opacity: 0, y: 100, scale: 0.5, rotateX: -90 });
  gsap.set('.intro-text', { opacity: 0, y: 20 });
  gsap.set('.intro-line', { width: 0, opacity: 0 });

  // Stage 1: The Slam (High Energy)
  masterTl
    // Glow Expand
    .to('.intro-glow', {
      scale: 1.5,
      opacity: 1,
      duration: 1.5,
      ease: 'expo.out'
    }, 0)

    // Letters Fly In Staggered
    .to('.intro-logo .letter', {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      stagger: 0.05, // Very fast ripple
      duration: 0.8,
      ease: "back.out(2)" // Significant overshoot/bounce
    }, 0.2)

    // Shimmer Burst (Background Slide)
    .fromTo('.intro-logo', {
      backgroundPosition: '200% 0'
    }, {
      backgroundPosition: '-200% 0',
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0.4)

    // Line & Text - Snappy
    .to('.intro-line', { width: '60px', opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.8)
    .to('.intro-text', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 0.9)

    // Stage 2: The Smooth Exit (Transition to Platform)
    .to('.intro-logo, .intro-text, .intro-line', {
      y: -50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.05,
      ease: 'power2.in'
    }, 2.2)

    .to('.intro-loader', {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.set('.intro-loader', { display: 'none' });
      }
    }, 2.6);

  // Stage 3: Reveal Site
  masterTl
    .set('header, main, footer', { visibility: 'visible' }, 2.6)
    .to('header, main, footer', { opacity: 1, duration: 1.0 }, 2.6)
    .add(() => runHeroAnimation(), 2.8)
    .to('.logo, .desktop-nav a, .nav-actions', {
      opacity: 1,
      y: 0,
      stagger: 0.05,
      duration: 0.8
    }, 2.8);
}

// Scroll Animations
gsap.utils.toArray('.feature-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: i * 0.1
  });
});

gsap.from('.stat-item', {
  scrollTrigger: {
    trigger: '.stats',
    start: "top 80%"
  },
  y: 30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.1
});
