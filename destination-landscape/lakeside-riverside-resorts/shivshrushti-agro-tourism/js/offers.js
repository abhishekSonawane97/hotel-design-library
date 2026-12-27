(function () {
  "use strict";
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-nav");
  function setMenu(open) {
    menu.hidden = !open;
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  function updateHeader() { header.classList.toggle("scrolled", window.scrollY > 35); }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a, button").forEach(el => el.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (window.innerWidth > 1050) setMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
  });

  const booking = document.getElementById("booking-dialog");
  let bookingTrigger;
  let selectedPackage = "";
  document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => {
    selectedPackage = button.dataset.package || "";
    bookingTrigger = button.closest(".mobile-nav") ? toggle : button;
    booking.showModal();
  }));
  booking.querySelector("[data-close]").addEventListener("click", () => booking.close());
  booking.addEventListener("close", () => { if (bookingTrigger) bookingTrigger.focus(); });
  booking.addEventListener("click", e => {
    if (e.target !== booking) return;
    const r = booking.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) booking.close();
  });
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const error = document.getElementById("booking-error");
  function dateString(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function nextDay(value) {
    const d = new Date(value + "T12:00:00");
    d.setDate(d.getDate() + 1);
    return dateString(d);
  }
  checkIn.min = dateString(new Date());
  checkOut.min = nextDay(checkIn.min);
  checkIn.addEventListener("change", () => {
    checkOut.min = nextDay(checkIn.value || checkIn.min);
    if (checkOut.value && checkOut.value < checkOut.min) checkOut.value = "";
    error.textContent = "";
  });
  document.getElementById("booking-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!checkIn.value || !checkOut.value || checkIn.value < checkIn.min || checkOut.value <= checkIn.value) {
      error.textContent = "Choose a future check-in and a later check-out date.";
      return;
    }
    const guests = document.getElementById("guests").value;
    const message = "Hello Shivshrushti, please share availability" + (selectedPackage ? " for Offer " + selectedPackage : " and package details") + " for " + checkIn.value + " to " + checkOut.value + " for " + guests + " guests.";
    window.open("https://wa.me/919423359776?text=" + encodeURIComponent(message), "_blank", "noopener");
  });


  const options = Array.from(document.querySelectorAll("[data-select]"));
  const details = document.getElementById("selected-details");
  const enquiry = document.getElementById("selected-enquiry");
  options.forEach(option => option.addEventListener("click", () => {
    const number = option.dataset.select;
    options.forEach(item => item.setAttribute("aria-pressed", String(item === option)));
    details.href = "#offer-" + number;
    details.firstChild.textContent = "View Offer " + number + " details ";
    enquiry.dataset.package = number;
    enquiry.firstChild.textContent = "Enquire about Offer " + number + " ";
  }));

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: .08 });
    document.querySelectorAll(".campaign-section-head, .package-visual, .together-photos, .adventure-photos, .moments-photos").forEach(el => {
      el.classList.add("campaign-reveal");
      observer.observe(el);
    });
  }
})();
