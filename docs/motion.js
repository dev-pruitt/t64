/* ------------------------------------------------------------------
   Motion layer for t64.org — ported from the rideshare.t64.org site.

   Vendored, no CDN: /vendor/particles.min.js, /vendor/gsap.min.js,
   /vendor/ScrollTrigger.min.js (copied verbatim from the rideshare repo).

   What it does, same four beats as the rideshare landing:
     1  hero: copy + portrait rise in on load; copy drifts and fades down,
        portrait drifts up as the hero scrolls out (scrub)
     2  project cards / gallery images: a small y + rotate + scale ride as
        they cross the viewport (scrub)
     3  .rv blocks: rise once as they enter (ScrollTrigger once:true)
     4  the ticker track loops on GSAP's ticker, xPercent -50, linear

   Guarded twice: nothing runs without window.gsap or under
   prefers-reduced-motion. No element is hidden in CSS; GSAP's .from() sets
   the start state, so a failed load or a no-JS crawler still sees the page.
   ------------------------------------------------------------------ */
window.addEventListener("DOMContentLoaded", function () {
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) hero particle field — decoration only, so reduced-motion skips it outright.
  //    The target must be a plain <div>: particlesJS appends its own <canvas>
  //    inside whatever element you name.
  var field = document.getElementById("hero-particles");
  if (field && window.particlesJS && !reduceMotion) {
    try {
      particlesJS("hero-particles", {
        particles: {
          number: { value: 30, density: { enable: true, value_area: 900 } },
          color: { value: "#ec5c39" },
          shape: { type: "circle" },
          opacity: { value: 0.45, random: true, anim: { enable: true, speed: 0.6, opacity_min: 0.15 } },
          size: { value: 2.2, random: true },
          line_linked: { enable: true, distance: 130, color: "#ec5c39", opacity: 0.18, width: 1 },
          move: { enable: true, speed: 1.1, direction: "none", random: true, straight: false, out_mode: "out" }
        },
        interactivity: { detect_on: "canvas", events: { onhover: { enable: false }, onclick: { enable: false }, resize: true } },
        retina_detect: true
      });
    } catch (e) {}
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  if (reduceMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  // --- home hero: entrance, then the two columns drift apart on scroll
  if (document.querySelector(".home-hero")) {
    gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
      .from(".home-copy > *", { y: 26, opacity: 0, stagger: 0.09 })
      .from(".home-hero .portrait-wrap", { y: 36, opacity: 0, rotate: -1.6, duration: 1.05 }, 0.12);

    gsap.to(".home-copy", {
      y: function () { return innerHeight * 0.11; },
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".home-hero .portrait-wrap", {
      y: function () { return -innerHeight * 0.055; },
      ease: "none",
      scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  // --- page heroes (inner pages): the title rises, the band drifts a little
  if (document.querySelector(".page-hero")) {
    gsap.from(".page-hero > div > *", {
      y: 26, opacity: 0, stagger: 0.09, duration: 0.8, ease: "power3.out"
    });
  }

  // --- project cards ride the scroll (the rideshare iPad-frame treatment,
  //     scaled down so a 3-up grid does not feel seasick)
  gsap.utils.toArray(".project-card, .image-gallery figure").forEach(function (el) {
    gsap.fromTo(el,
      { y: 26, rotate: -1.1, scale: 0.972 },
      {
        y: -26, rotate: 1.1, scale: 1.014, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
  });

  // --- reveal blocks (the .rv class is opt-in; see gen.py page bodies)
  gsap.utils.toArray(".rv").forEach(function (el) {
    gsap.from(el, {
      y: 30, opacity: 0, duration: 0.7, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  // --- ticker loop
  var track = document.getElementById("tick-track");
  if (track) gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });

  // --- the section divider wave settles as its section scrolls in
  gsap.utils.toArray(".home-section-divider, .footer-divider").forEach(function (el) {
    gsap.fromTo(el,
      { y: 14, opacity: 0.6 },
      {
        y: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "top 60%", scrub: 0.5 }
      });
  });

  ScrollTrigger.refresh();
});
