(function () {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-nav");
  const header = document.getElementById("site-header");
  function updateHeader() {
    header.classList.toggle("scrolled", document.body.classList.contains("detail-page") || window.scrollY > 35);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a, button").forEach(el => el.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1050) setMenu(false); });

  document.querySelectorAll("[data-tabs]").forEach(group => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    function select(index, focus) {
      tabs.forEach((tab, i) => {
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        const active = i === index;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        panel.hidden = !active;
        if (active && panel.classList.contains("photo-panel")) {
          panel.classList.remove("curtain");
          void panel.offsetWidth;
          panel.classList.add("curtain");
        }
      });
      if (focus) tabs[index].focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, false));
      if (group.classList.contains("comfort-explorer")) {
        tab.addEventListener("pointerenter", e => {
          if (e.pointerType === "mouse" && !group.contains(document.activeElement)) select(i, false);
        });
      }
      tab.addEventListener("keydown", e => {
        let next;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = tabs.length - 1;
        if (next !== undefined) { e.preventDefault(); select(next, true); }
      });
    });
  });

  const dialog = document.getElementById("booking-dialog");
  let trigger;
  document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => {
    trigger = button.closest(".mobile-nav") ? toggle : button;
    dialog.showModal();
  }));
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => { if (trigger) trigger.focus(); });
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const error = document.getElementById("booking-error");
  function dateString(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }
  function nextDay(value) {
    const date = new Date(value + "T12:00:00");
    date.setDate(date.getDate() + 1);
    return dateString(date);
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
    const roomName = document.body.dataset.roomName;
    const message = "Hello Shivshrushti, please share availability and package details" + (roomName ? " for the " + roomName : "") + " for " + checkIn.value + " to " + checkOut.value + " for " + guests + " guests.";
    window.open("https://wa.me/919423359776?text=" + encodeURIComponent(message), "_blank", "noopener");
  });

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("curtain");
        observer.unobserve(entry.target);
      }
    }), { threshold: .15 });
    document.querySelectorAll(".photo-panel:not([hidden])").forEach(el => observer.observe(el));
  }
})();
