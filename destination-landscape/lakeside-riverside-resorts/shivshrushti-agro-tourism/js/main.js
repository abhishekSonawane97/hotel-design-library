(function () {
  "use strict";
  const data = window.SHIVSHRUSHTI;
  const byId = id => document.getElementById(id);
  const asset = name => "assets/images/" + name;
  const wrap = (index, length) => (index + length) % length;
  const header = byId("site-header");
  const menu = byId("mobile-nav");
  const toggle = byId("menu-toggle");

  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    header.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a, button").forEach(el => el.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); } });
  window.addEventListener("resize", () => { if (window.innerWidth > 850) setMenu(false); });
  function updateHeader() { header.classList.toggle("scrolled", window.scrollY > 35); }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  let scene = 0;
  const scenes = Array.from(document.querySelectorAll(".hero-image"));
  function showScene(index) {
    scene = wrap(index, scenes.length);
    scenes.forEach((img, i) => img.classList.toggle("active", i === scene));
    byId("scene-caption").textContent = data.scenes[scene].caption;
    byId("scene-count").textContent = String(scene + 1).padStart(2, "0") + " / " + String(scenes.length).padStart(2, "0");
  }
  byId("scene-prev").addEventListener("click", () => showScene(scene - 1));
  byId("scene-next").addEventListener("click", () => showScene(scene + 1));

  const booking = byId("booking-dialog");
  const details = byId("detail-dialog");
  const gallery = byId("gallery-dialog");
  let lastTrigger = null;
  function openDialog(dialog, trigger) {
    const open = document.querySelector("dialog[open]");
    const fromDialog = open && trigger && open.contains(trigger);
    const fromMenu = trigger && menu.contains(trigger);
    if (menu && !menu.hidden) setMenu(false);
    if (open) open.close();
    if (!fromDialog) lastTrigger = fromMenu ? toggle : (trigger || document.activeElement);
    dialog.showModal();
  }
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      if (!document.querySelector("dialog[open]") && lastTrigger && lastTrigger.isConnected) lastTrigger.focus();
    });
  });
  document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => openDialog(booking, button)));
  function showDetail(label, title, text, link, linkText, trigger) {
    byId("detail-label").textContent = label;
    byId("detail-title").textContent = title;
    byId("detail-text").textContent = text;
    const extra = byId("detail-extra");
    extra.replaceChildren();
    if (link) {
      const a = document.createElement("a");
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "text-link";
      a.textContent = linkText + " ↗";
      extra.append(a);
    }
    openDialog(details, trigger);
  }

  function createTabs(container, items, panel, render) {
    const buttons = items.map((item, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.id = container.id + "-" + i;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", panel.id);
      b.setAttribute("aria-selected", "false");
      b.tabIndex = -1;
      if (container.id === "activity-tabs") {
        const n = document.createElement("span");
        n.textContent = String(i + 1).padStart(2, "0");
        b.append(n);
      }
      b.append(document.createTextNode(item.name));
      container.append(b);
      return b;
    });
    function select(i, focus) {
      buttons.forEach((b, j) => {
        b.setAttribute("aria-selected", String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", buttons[i].id);
      render(i);
      if (focus) buttons[i].focus();
    }
    buttons.forEach((b, i) => {
      b.addEventListener("click", () => select(i, false));
      b.addEventListener("keydown", e => {
        let next;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = wrap(i + 1, buttons.length);
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = wrap(i - 1, buttons.length);
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = buttons.length - 1;
        if (next !== undefined) { e.preventDefault(); select(next, true); }
      });
    });
    select(0, false);
  }

  let room = 0;
  createTabs(byId("stay-tabs"), data.rooms, byId("stay-detail"), i => {
    room = i;
    const r = data.rooms[i];
    byId("stay-image").src = asset(r.image);
    byId("stay-image").alt = r.name + " at Shivshrushti";
    byId("stay-caption").textContent = r.name;
    byId("stay-title").textContent = r.name;
    byId("stay-description").textContent = r.description;
    byId("stay-facility").textContent = r.facility;
    byId("room-more").href = "stay/" + r.page + "/index.html";
  });


  let activity = 0;
  createTabs(byId("activity-tabs"), data.activities, byId("activity-detail"), i => {
    activity = i;
    const a = data.activities[i];
    const img = byId("activity-image");
    const art = byId("activity-art");
    const isIllustrated = !a.image;
    img.src = asset(a.image || "lake-opt.webp");
    img.alt = a.image ? a.name + " at Shivshrushti" : "Shivsagar Lake, regional landscape";
    art.toggleAttribute("hidden", !isIllustrated);
    byId("activity-image-note").hidden = !isIllustrated;
    if (isIllustrated) art.querySelector("use").setAttribute("href", "#" + a.art);
    byId("activity-title").textContent = a.name;
    byId("activity-description").textContent = a.description;
  });
  byId("activity-more").addEventListener("click", e => {
    const a = data.activities[activity];
    showDetail("Experience", a.name, a.description, null, null, e.currentTarget);
  });

  const positions = [[110,246],[194,220],[259,171],[364,122],[483,101]];
  const legends = [];
  const markers = data.places.map((place, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "map-marker";
    b.textContent = String(i + 1).padStart(2, "0");
    b.setAttribute("aria-label", place.name);
    b.style.left = (positions[i][0] / 600 * 100) + "%";
    b.style.top = (positions[i][1] / 390 * 100) + "%";
    b.addEventListener("click", () => selectPlace(i));
    const legend = document.createElement("button");
    legend.type = "button";
    legend.textContent = String(i + 1).padStart(2, "0") + " · " + place.name;
    legend.addEventListener("click", () => selectPlace(i));
    byId("map-legend").append(legend);
    legends.push(legend);
    byId("map-markers").append(b);
    return b;
  });
  function selectPlace(i) {
    const place = data.places[i];
    markers.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    legends.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    const photo = byId("destination-image");
    const art = byId("destination-art");
    photo.hidden = !place.image;
    art.toggleAttribute("hidden", !!place.image);
    byId("destination-credit").hidden = !!place.image;
    if (place.image) { photo.src = asset(place.image); photo.alt = place.name; }
    else byId("destination-symbol").setAttribute("href", "#" + place.art);
    byId("destination-title").textContent = place.name;
    byId("destination-description").textContent = place.description;
    byId("destination-link").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place.name + " Tapola Maharashtra");
    const visual = byId("destination-visual");
    visual.classList.remove("ripple");
    void visual.offsetWidth;
    visual.classList.add("ripple");
  }
  selectPlace(0);
  byId("journal-open").addEventListener("click", e => {
    showDetail("The Tapola journal", "Planning your visit", "Start with the lake and the hills, then choose time for local sightseeing. Ask the property about activity availability, meal arrangements and check-in before you travel.", "https://shivshrushtiagro.com/", "Visit the property website", e.currentTarget);
  });

  let photo = 0;
  function showPhoto(i) {
    photo = wrap(i, data.photos.length);
    const p = data.photos[photo];
    byId("gallery-image").src = asset(p.image);
    byId("gallery-image").alt = p.caption;
    byId("gallery-caption").textContent = p.caption + " · " + (photo + 1) + " / " + data.photos.length;
  }
  document.querySelectorAll("[data-photo]").forEach(b => b.addEventListener("click", () => {
    showPhoto(Number(b.dataset.photo)); openDialog(gallery, b);
  }));
  byId("gallery-open").addEventListener("click", e => { showPhoto(0); openDialog(gallery, e.currentTarget); });
  byId("gallery-prev").addEventListener("click", () => showPhoto(photo - 1));
  byId("gallery-next").addEventListener("click", () => showPhoto(photo + 1));
  gallery.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); showPhoto(photo - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); showPhoto(photo + 1); }
  });

  let review = 0;
  function showReview(i) {
    review = wrap(i, data.reviews.length);
    byId("review-quote").textContent = data.reviews[review].quote;
    byId("review-author").textContent = data.reviews[review].author;
  }
  byId("review-prev").addEventListener("click", () => showReview(review - 1));
  byId("review-next").addEventListener("click", () => showReview(review + 1));

  const checkIn = byId("check-in");
  const checkOut = byId("check-out");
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
    byId("booking-error").textContent = "";
  });
  byId("booking-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!checkIn.value || !checkOut.value || checkOut.value <= checkIn.value || checkIn.value < checkIn.min) {
      byId("booking-error").textContent = "Please choose a future check-in and a later check-out date.";
      return;
    }
    const message = "Hello Shivshrushti, I would like to enquire about a stay. Check-in: " + checkIn.value + ", check-out: " + checkOut.value + ", guests: " + byId("guests").value + ". Please confirm availability.";
    window.open("https://wa.me/" + data.whatsapp + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
  document.querySelector(".official-book").href = data.bookingUrl;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pending = false;
  function updateDepth() {
    pending = false;
    const hero = byId("home");
    const distance = motion.matches ? 0 : Math.min(window.scrollY, hero.offsetHeight);
    hero.style.setProperty("--depth", Math.min(distance * .13, 54) + "px");
    const landscape = byId("landscape").querySelector(".landscape-image");
    const bounds = landscape.getBoundingClientRect();
    const shift = motion.matches || bounds.bottom < 0 || bounds.top > window.innerHeight
      ? 0 : Math.max(-26, Math.min(26, (bounds.top + bounds.height / 2 - window.innerHeight / 2) * -.06));
    landscape.style.setProperty("--landscape-depth", shift + "px");
  }
  window.addEventListener("scroll", () => {
    if (!pending) { pending = true; requestAnimationFrame(updateDepth); }
  }, { passive: true });
  motion.addEventListener("change", updateDepth);
  updateDepth();
  if ("IntersectionObserver" in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("seen"); observer.unobserve(entry.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".intro-photo, .stay-images, .dining-photo").forEach(el => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
})();
