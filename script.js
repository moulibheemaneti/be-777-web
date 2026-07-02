/* =========================================================
   B777 — script.js
   Vanilla JS only. No dependencies.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const progress = document.getElementById("scrollProgress");

  /* ---------- Sticky navbar background + scroll progress ---------- */
  function onScroll() {
    // add solid background once past the top
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    // scroll progress bar
    const height = document.body.scrollHeight - window.innerHeight;
    const pct = height > 0 ? (window.scrollY / height) * 100 : 0;
    progress.style.width = pct + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile hamburger menu ---------- */
  function toggleMenu() {
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
  }
  hamburger.addEventListener("click", toggleMenu);

  // close menu when a link is tapped
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      if (navLinks.classList.contains("open")) toggleMenu();
    })
  );

  /* ---------- Fade-in reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target); // reveal once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  reveals.forEach((el) => io.observe(el));

  /* ---------- Hero particle field ---------- */
  initParticles();
});

/* =========================================================
   Particle / starfield canvas
   ========================================================= */
function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;

  // respect reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w, h, stars, raf;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const count = Math.min(120, Math.floor((w * h) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2,
      a: Math.random() * 0.6 + 0.1,       // base alpha
      tw: Math.random() * 0.02 + 0.004,   // twinkle speed
      dir: Math.random() > 0.5 ? 1 : -1,
      vy: Math.random() * 0.12 + 0.02,    // slow drift
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      // twinkle
      s.a += s.tw * s.dir;
      if (s.a > 0.7 || s.a < 0.08) s.dir *= -1;
      // drift downward, wrap around
      s.y += s.vy;
      if (s.y > h) { s.y = 0; s.x = Math.random() * w; }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.a})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    resize();
    draw();
  });
}
