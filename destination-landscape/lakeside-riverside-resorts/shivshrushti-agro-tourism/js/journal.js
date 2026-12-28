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
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1050) setMenu(false); });
  const booking = document.getElementById("booking-dialog");
  let trigger;
  document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => {
    trigger = button.closest(".mobile-nav") ? toggle : button;
    booking.showModal();
  }));
  booking.querySelector("[data-close]").addEventListener("click", () => booking.close());
  booking.addEventListener("close", () => { if (trigger) trigger.focus(); });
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

  const grid = document.getElementById("article-grid");
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll("[data-article]"));
  const articles = new Map((window.JOURNAL_ARTICLES || []).map(a => [a.slug, a]));
  const categories = Array.from(document.querySelectorAll("[data-category]"));
  const query = document.getElementById("article-query");
  const more = document.getElementById("load-more");
  const status = document.getElementById("filter-status");
  const empty = document.getElementById("no-results");
  let category = "All", limit = 3;
  function render() {
    const term = query.value.trim().toLocaleLowerCase();
    const matches = cards.filter(card => {
      const a = articles.get(card.dataset.article);
      return a && (category === "All" || a.category === category || a.tags.includes(category)) &&
        (!term || [a.title, a.category, a.excerpt, ...a.tags].join(" ").toLocaleLowerCase().includes(term));
    });
    const visible = new Set(matches.slice(0, limit));
    cards.forEach(card => { card.hidden = !visible.has(card); });
    status.textContent = matches.length ? "Showing " + visible.size + " of " + matches.length + " guides" : "No matching guides";
    empty.hidden = !!matches.length;
    more.hidden = matches.length <= limit;
    categories.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
  }
  function goToArticles() { document.getElementById("articles").scrollIntoView({ behavior: "smooth" }); }
  categories.forEach(button => button.addEventListener("click", () => {
    category = button.dataset.category;
    limit = 3;
    render();
    goToArticles();
  }));
  document.getElementById("journal-search").addEventListener("submit", e => {
    e.preventDefault();
    category = "All";
    limit = 3;
    render();
    goToArticles();
  });
  query.addEventListener("input", () => { limit = 3; render(); });
  more.addEventListener("click", () => { limit += 3; render(); });
  render();
})();
