(function () {
  "use strict";
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.animate(
      [{ opacity: .72, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 520, easing: "ease-out" }
    );
    observer.unobserve(entry.target);
  }), { threshold: .12 });
  document.querySelectorAll(".about-section-heading, .about-story-copy, .about-principle, .about-hospitality-grid > div").forEach(el => observer.observe(el));
})();
