/* ============================================================
   LA SEDA — shared behaviour
   - Nav transparent → solid on scroll
   - Mobile hamburger
   - Intersection-observer reveal-on-scroll
   ============================================================ */

(function () {
  const nav = document.querySelector(".nav");
  const navAlwaysSolid = nav && nav.dataset.solid === "true";

  function updateNav() {
    if (!nav) return;
    if (navAlwaysSolid) { nav.classList.add("solid"); return; }
    if (window.scrollY > 60) nav.classList.add("solid");
    else nav.classList.remove("solid");
  }
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  // Hamburger
  const hb = document.querySelector(".hamburger");
  const mm = document.querySelector(".mobile-menu");
  if (hb && mm) {
    const toggle = (open) => {
      const o = open ?? !hb.classList.contains("open");
      hb.classList.toggle("open", o);
      mm.classList.toggle("open", o);
      document.body.style.overflow = o ? "hidden" : "";
    };
    hb.addEventListener("click", () => toggle());
    mm.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggle(false)));
  }

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("in"));
  }
})();
