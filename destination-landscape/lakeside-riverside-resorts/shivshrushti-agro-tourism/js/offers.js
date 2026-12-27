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

  const booking = document.getElementById("booking-dialog");
  let bookingTrigger;
  document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => {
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
    const message = "Hello Shivshrushti, please share availability and package details for " + checkIn.value + " to " + checkOut.value + " for " + guests + " guests.";
    window.open("https://wa.me/919423359776?text=" + encodeURIComponent(message), "_blank", "noopener");
  });

  const offers = (window.SHIVSHRUSHTI_OFFERS || []).filter(offer =>
    offer.title && offer.description && offer.image && offer.alt
  );
  const template = document.getElementById("offer-card-template");
  const list = document.getElementById("offer-list");
  const empty = document.getElementById("offers-empty");
  function enquiryUrl(title) {
    const message = "Hello Shivshrushti, please share details and availability for " + title + ".";
    return "https://wa.me/919423359776?text=" + encodeURIComponent(message);
  }
  function photoUrl(name) { return "../assets/images/" + encodeURIComponent(name); }
  function addHighlights(container, highlights) {
    container.replaceChildren();
    (highlights || []).forEach(text => {
      const item = document.createElement("li");
      item.textContent = text;
      container.append(item);
    });
  }
  function setOptional(element, value) {
    element.hidden = !value;
    if (value) element.textContent = value;
  }
  if (offers.length) {
    const featured = offers.find(offer => offer.featured) || offers[0];
    const photo = document.getElementById("featured-photo");
    photo.src = photoUrl(featured.image);
    photo.alt = featured.alt;
    document.getElementById("featured-caption").textContent = featured.title;
    document.getElementById("featured-title").textContent = featured.title;
    document.getElementById("featured-description").textContent = featured.description;
    const highlights = document.getElementById("featured-highlights");
    addHighlights(highlights, featured.highlights);
    highlights.hidden = !highlights.children.length;
    const details = [featured.duration, featured.price, featured.validity, featured.terms].filter(Boolean);
    setOptional(document.getElementById("featured-terms"), details.join(" · "));
    const link = document.getElementById("featured-enquiry");
    link.href = enquiryUrl(featured.title);
    link.firstChild.textContent = "Enquire about this offer ";
    empty.hidden = true;
    offers.forEach(offer => {
      const card = template.content.cloneNode(true);
      const image = card.querySelector(".offer-card-image");
      image.src = photoUrl(offer.image);
      image.alt = offer.alt;
      card.querySelector(".offer-card-title").textContent = offer.title;
      card.querySelector(".offer-card-description").textContent = offer.description;
      const items = card.querySelector(".offer-card-inclusions");
      addHighlights(items, offer.highlights);
      items.hidden = !items.children.length;
      setOptional(card.querySelector(".offer-card-duration"), offer.duration);
      setOptional(card.querySelector(".offer-card-price"), [offer.price, offer.validity].filter(Boolean).join(" · "));
      const terms = card.querySelector(".offer-card-terms");
      terms.hidden = !offer.terms;
      if (offer.terms) terms.querySelector("p").textContent = offer.terms;
      card.querySelector(".offer-card-enquiry").href = enquiryUrl(offer.title);
      list.append(card);
    });
  }
})();
