(function () {
  "use strict";
  const main = document.querySelector("[data-room]");
  if (!main) return;
  const rooms = window.ROOM_DETAILS;
  const room = rooms[main.dataset.room];
  if (!room) return;
  const imagePath = name => "../../assets/images/" + name;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  const art = (name, cls = "room-art") => `<svg class="${cls}" viewBox="0 0 120 100" aria-hidden="true"><use href="#stay-art-${escape(name)}"></use></svg>`;
  const image = (photo, eager = false, cls = "") => `<img class="${cls}" src="${imagePath(photo.src)}" alt="${escape(photo.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const count = n => String(n).padStart(2, "0");
  const arrow = direction => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${direction === "prev" ? "M16 10H4m0 0 5-5m-5 5 5 5" : "M4 10h12m0 0-5-5m5 5-5 5"}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const heroSlides = room.heroImages.map((p, i) => `<div class="room-slide ${i === 0 ? "is-active" : ""}" aria-hidden="${i !== 0}">
    <img ${i === 0 ? `src="${imagePath(p.src)}" fetchpriority="high"` : `data-src="${imagePath(p.src)}" loading="lazy"`} alt="${escape(p.alt)}">
  </div>`).join("");
  const dots = room.heroImages.map((p, i) => `<button type="button" class="slide-dot" data-slide="${i}" aria-label="Show ${escape(p.caption)}" aria-current="${i === 0}"></button>`).join("");
  const highlights = room.highlights.map((f, i) => `<div class="highlight-item">${art(f.art)}<div><span class="highlight-number">${count(i + 1)}</span><h3>${escape(f.title)}</h3><p>${escape(f.description)}</p></div></div>`).join("");
  const amenities = room.amenities.map((a, i) => `<button type="button" class="amenity-choice" data-amenity="${i}" aria-pressed="${i === 0}">${art(a.art)}<span>${escape(a.title)}</span></button>`).join("");
  const gallery = room.gallery.map((p, i) => `<button type="button" class="room-gallery-item" data-gallery="${i}" aria-label="Enlarge ${escape(p.caption)}">${image(p)}<span>${escape(p.caption)} <span aria-hidden="true">↗</span></span></button>`).join("");
  const packageIcons = ["meal", "tea", "boat"];
  const packages = room.packageInformation.map((p, i) => `<div class="package-status">${art(packageIcons[i])}<div><h3>${escape(p.title)}</h3><p>${escape(p.description)}</p></div></div>`).join("");
  const policies = room.policies.map(p => `<details class="policy-item"><summary>${escape(p.title)}</summary><p>${escape(p.description)}</p></details>`).join("");
  const related = Object.values(rooms).filter(r => r.slug !== room.slug).map(r => `<a class="related-room" href="../${escape(r.slug)}/index.html">${image(r.heroImages[0])}<span>${escape(r.name)} <span aria-hidden="true">↗</span></span><small>${escape(r.descriptor)}</small></a>`).join("");
  const note = room.bookingName !== room.name ? `<p class="booking-name">Listed as ${escape(room.bookingName)} on the property booking site.</p>` : "";
  const whatsapp = "https://wa.me/919423359776?text=" + encodeURIComponent("Hello Shivshrushti, I would like to enquire about the " + room.name + ".");
  const packageWhatsapp = "https://wa.me/919423359776?text=" + encodeURIComponent("Hello Shivshrushti, please share the current packages for the " + room.name + ".");
  if (!main.querySelector(".room-hero")) main.innerHTML = `
    <section class="room-hero" aria-label="${escape(room.name)} photographs" aria-roledescription="carousel">
      <div class="room-slides">${heroSlides}</div><div class="room-hero-shade"></div>
      <div class="room-hero-content">
        <div><p class="room-eyebrow">SHIVSHRUSHTI · YOUR STAY</p><h1>${escape(room.name.toUpperCase())}</h1></div>
        <div class="slider-controls">
          <p class="slide-count" aria-live="polite"><span data-count>01</span> / ${count(room.heroImages.length)}</p>
          <div class="slide-dots" aria-label="Choose a photograph">${dots}</div>
          <button class="slider-arrow" type="button" data-slide-prev aria-label="Previous room photograph">${arrow("prev")}</button>
          <button class="slider-arrow" type="button" data-slide-next aria-label="Next room photograph">${arrow("next")}</button>
        </div>
      </div>
    </section>
    <section class="room-intro room-section">
      <div class="section-wrap room-intro-layout">
        <div><p class="room-kicker">Your room at Shivshrushti</p><h2>${escape(room.introductionTitle)}</h2>
          <p>${escape(room.description)}</p><p class="room-category">${escape(room.name)} · ${escape(room.descriptor)}</p>${note}</div>
        <figure class="intro-room-photo">${image(room.introductionImage)}${art("plant", "intro-plant")}<figcaption>${escape(room.introductionImage.caption)}</figcaption></figure>
      </div>
    </section>
    <section class="room-highlights room-section">
      <div class="section-wrap"><h2>Room Highlights.</h2><div class="highlight-list">${highlights}</div></div>
    </section>
    <section class="room-amenities room-section">
      <div class="section-wrap"><h2>Comforts in Your Room.</h2>
        <div class="amenity-choices" aria-label="Explore room amenities">${amenities}</div>
        <div class="amenity-description" aria-live="polite"><h3 data-amenity-title>${escape(room.amenities[0].title)}</h3><p data-amenity-description>${escape(room.amenities[0].description)}</p></div>
      </div>
    </section>
    <section class="room-gallery-section room-section">
      <div class="section-wrap"><h2>A Closer Look.</h2><div class="room-gallery-grid">${gallery}</div></div>
    </section>
    <section class="room-experience room-section">
      <div class="section-wrap experience-layout">
        <figure>${image(room.experience.image)}<figcaption>${escape(room.experience.image.caption)}</figcaption></figure>
        <div>${art(room.experience.art, "experience-art")}<h2>${escape(room.experience.title)}</h2><p>${escape(room.experience.description)}</p></div>
      </div>
    </section>
    <section class="room-packages room-section">
      <div class="section-wrap"><div class="package-heading"><div><h2>Stay Package Information.</h2><p>Meal and activity arrangements vary. Confirm your package with the property.</p></div>
      <a class="book-button" href="${packageWhatsapp}" target="_blank" rel="noopener">Enquire for Current Packages</a></div>
      <div class="package-statuses">${packages}</div></div>
    </section>
    <section class="room-policies room-section">
      <div class="section-wrap policies-layout"><div><h2>Useful Information.</h2><p>Confirm the details for your booking with Shivshrushti.</p></div>
      <div class="policy-list">${policies}</div></div>
    </section>
    <section class="related-section room-section"><div class="section-wrap"><h2>Still Exploring Your Stay?</h2>
      <div class="related-rooms">${related}</div><a class="plain-link" href="../index.html#rooms">View all rooms ↗</a></div></section>
    <section class="room-booking-cta">
      ${image(room.experience.image, false, "cta-background")}
      <div class="room-cta-shade"></div><div class="section-wrap room-cta-copy"><h2>Your Stay in the Hills Awaits.</h2>
      <p>Find your dates and let us help you plan a relaxing getaway.</p><div class="room-cta-actions">
      <button class="book-button" data-book>Check Availability</button><a href="${whatsapp}" target="_blank" rel="noopener">WhatsApp Enquiry ↗</a></div></div>
    </section>
    <aside class="room-booking-bar" hidden aria-label="Room booking">
      <div><strong>${escape(room.name)}</strong><span>${escape(room.descriptor)}</span></div>
      <button class="book-button" data-book>Check Availability</button>
    </aside>
    <dialog class="room-lightbox" aria-label="Room photo gallery">
      <button type="button" class="lightbox-close" aria-label="Close photo gallery">×</button>
      <img alt=""><div class="lightbox-controls"><button type="button" data-lightbox-prev aria-label="Previous photo">${arrow("prev")}</button>
      <p aria-live="polite"></p><button type="button" data-lightbox-next aria-label="Next photo">${arrow("next")}</button></div>
    </dialog>`;

  const hero = main.querySelector(".room-hero");
  const slides = Array.from(hero.querySelectorAll(".room-slide"));
  const slideDots = Array.from(hero.querySelectorAll("[data-slide]"));
  let active = 0, pending = 0;
  async function showSlide(index) {
    const next = (index + slides.length) % slides.length;
    const request = ++pending;
    const img = slides[next].querySelector("img");
    if (img.dataset.src) {
      img.loading = "eager";
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
    try {
      if (!img.complete || !img.naturalWidth) await img.decode();
    } catch (_) {
      hero.querySelector("[data-count]").textContent = count(active + 1);
      return;
    }
    if (request !== pending) return;
    active = next;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === active);
      slide.setAttribute("aria-hidden", String(i !== active));
      slideDots[i].setAttribute("aria-current", String(i === active));
    });
    hero.querySelector("[data-count]").textContent = count(active + 1);
  }
  hero.querySelector("[data-slide-prev]").addEventListener("click", () => showSlide(active - 1));
  hero.querySelector("[data-slide-next]").addEventListener("click", () => showSlide(active + 1));
  slideDots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
  hero.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault(); showSlide(active + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
  let touchX = 0, touchY = 0;
  hero.addEventListener("touchstart", e => {
    touchX = e.changedTouches[0].clientX; touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  hero.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showSlide(active + (dx < 0 ? 1 : -1));
  }, { passive: true });

  const choices = Array.from(main.querySelectorAll("[data-amenity]"));
  function selectAmenity(i) {
    choices.forEach((choice, j) => choice.setAttribute("aria-pressed", String(i === j)));
    main.querySelector("[data-amenity-title]").textContent = room.amenities[i].title;
    main.querySelector("[data-amenity-description]").textContent = room.amenities[i].description;
  }
  choices.forEach((choice, i) => {
    choice.addEventListener("click", () => selectAmenity(i));
    choice.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") selectAmenity(i);
    });
  });

  const lightbox = main.querySelector(".room-lightbox");
  let photoIndex = 0, photoTrigger;
  function showPhoto(i) {
    photoIndex = (i + room.gallery.length) % room.gallery.length;
    const p = room.gallery[photoIndex], img = lightbox.querySelector("img");
    img.src = imagePath(p.src); img.alt = p.alt;
    lightbox.querySelector(".lightbox-controls p").textContent = p.caption + "  " + count(photoIndex + 1) + " / " + count(room.gallery.length);
  }
  main.querySelectorAll("[data-gallery]").forEach((button, i) => button.addEventListener("click", () => {
    photoTrigger = button; showPhoto(i); lightbox.showModal();
  }));
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => showPhoto(photoIndex - 1));
  lightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => showPhoto(photoIndex + 1));
  lightbox.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault(); showPhoto(photoIndex + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
  lightbox.addEventListener("close", () => { if (photoTrigger) photoTrigger.focus(); });
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });

  const bar = main.querySelector(".room-booking-bar");
  const closing = main.querySelector(".room-booking-cta");
  let scheduled = false;
  function updateBar() {
    scheduled = false;
    const visible = hero.getBoundingClientRect().bottom < 70 && closing.getBoundingClientRect().top > window.innerHeight;
    bar.hidden = !visible;
    document.body.classList.toggle("booking-bar-visible", visible);
  }
  window.addEventListener("scroll", () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  window.addEventListener("resize", updateBar);
  updateBar();
})();
