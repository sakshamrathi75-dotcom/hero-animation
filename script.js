gsap.registerPlugin(ScrollTrigger);

// 🔹 Title animation (smooth intro)
gsap.to(".title", {
  opacity: 1,
  y: 0,
  duration: 1.2,
  ease: "power3.out"
});

// 🔹 Stats stagger animation
gsap.to(".stat", {
  opacity: 1,
  y: 0,
  stagger: 0.3,
  delay: 0.6,
  duration: 0.8,
  ease: "power2.out"
});

// 🔥 SCROLL-BASED ANIMATION (CORE FEATURE)

// Image parallax + scale
gsap.to(".hero-img", {
  y: 250,
  scale: 1.4,
  rotation: 5,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

// Optional: title fade on scroll (premium feel)
gsap.to(".title", {
  opacity: 0.2,
  y: -100,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});