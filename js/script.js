gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/* HERO PIN */
ScrollTrigger.create({
  trigger: ".hero",
  start: "top top",
  end: "+=120%",
  pin: true,
  scrub: true
});

/* ICON MOTION */
gsap.to(".icon1", {
  motionPath: { path: [{x:0,y:0},{x:220,y:-160}], curviness: 1.6 },
  opacity: 0,
  scrollTrigger: { trigger: ".hero", scrub: true }
});

gsap.to(".icon2", {
  motionPath: { path: [{x:0,y:0},{x:-240,y:-120}], curviness: 1.6 },
  opacity: 0,
  scrollTrigger: { trigger: ".hero", scrub: true }
});

gsap.to(".icon3", {
  motionPath: { path: [{x:0,y:0},{x:0,y:240}], curviness: 1.6 },
  opacity: 0,
  scrollTrigger: { trigger: ".hero", scrub: true }
});

/* WHY BOX ANIMATION */
gsap.to(".box", {
  scrollTrigger: { trigger: ".why", start: "top 70%" },
  opacity: 1,
  y: 0,
  stagger: 0.25,
  duration: 0.8,
  ease: "power3.out"
});
