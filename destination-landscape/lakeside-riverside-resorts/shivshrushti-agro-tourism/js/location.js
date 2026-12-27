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
  window.addEventListener("resize", () => { if (window.innerWidth > 850) setMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
  });

  const tiles = Array.from(document.querySelectorAll("[data-photo]"));
  const lightbox = document.getElementById("location-lightbox");
  const photo = document.getElementById("location-lightbox-image");
  const caption = document.getElementById("location-lightbox-caption");
  let current = 0, opener = null, touchStart = null;
  function showPhoto(index) {
    current = (index + tiles.length) % tiles.length;
    const tile = tiles[current];
    const image = tile.querySelector("img");
    photo.alt = image.alt;
    photo.src = tile.href;
    photo.classList.remove("is-changing");
    void photo.offsetWidth;
    photo.classList.add("is-changing");
    caption.textContent = tile.parentElement.querySelector("figcaption").textContent + " · " + (current + 1) + " / " + tiles.length;
  }
  tiles.forEach((tile, i) => tile.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    opener = tile;
    showPhoto(i);
    lightbox.showModal();
  }));
  lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
  lightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => showPhoto(current - 1));
  lightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => showPhoto(current + 1));
  lightbox.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      showPhoto(current + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
  lightbox.addEventListener("touchstart", e => { touchStart = e.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener("touchend", e => {
    if (touchStart === null) return;
    const delta = e.changedTouches[0].screenX - touchStart;
    if (Math.abs(delta) > 55) showPhoto(current + (delta < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  lightbox.addEventListener("close", () => { if (opener) opener.focus(); });

  const booking = document.getElementById("booking-dialog");
  let bookingTrigger;
  document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => {
    bookingTrigger = button.closest(".mobile-nav") ? toggle : button;
    booking.showModal();
  }));
  booking.querySelector("[data-close]").addEventListener("click", () => booking.close());
  booking.addEventListener("close", () => { if (bookingTrigger) bookingTrigger.focus(); });
  [lightbox, booking].forEach(dialog => dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }));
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
    const message = "Hello Shivshrushti, please share availability and package details for " + checkIn.value + " to " + checkOut.value + " for " + guests + " guests.";
    window.open("https://wa.me/919423359776?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
})();
