(() => {
  "use strict";
  const section = document.querySelector("#traveller-stories");
  if (!section) return;
  const stories = JSON.parse(section.querySelector("#traveller-stories-data").textContent);
  if (!stories.length) return;
  const feature = section.querySelector(".stories-feature");
  const previews = section.querySelector(".stories-previews");
  const count = section.querySelector(".stories-count");
  const watch = section.querySelector(".stories-watch a");
  const dots = [...section.querySelectorAll("[data-story-dot]")];
  let active = 0;
  let playing = false;
  let touch = null;
  let lastSwipe = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function makeCard(story, index, featured) {
    const button = element("button", "story-card " + (featured ? "story-featured" : "story-preview"));
    button.type = "button";
    button.dataset.storyIndex = index;
    button.setAttribute("aria-label", "Play " + story.title + " by " + story.creator);
    const art = element("span", "story-art");
    const img = element("img");
    img.src = story.thumbnail;
    img.alt = "YouTube thumbnail for " + story.title;
    img.width = 1280;
    img.height = 720;
    img.loading = "lazy";
    img.decoding = "async";
    art.append(img, element("span", "story-shade"));
    const play = element("span", "story-play", "▶");
    play.setAttribute("aria-hidden", "true");
    art.append(play);
    if (featured) {
      const badge = element("span", "story-youtube", "▶  YouTube");
      badge.setAttribute("aria-hidden", "true");
      art.append(badge);
    }
    art.querySelector(".story-shade").setAttribute("aria-hidden", "true");
    const copy = element("span", "story-card-copy");
    copy.append(element("span", "story-creator", story.creator), element("span", "story-title", story.title));
    button.append(art, copy);
    return button;
  }

  function render(direction = 0) {
    playing = false;
    section.querySelector(".story-stop")?.remove();
    feature.replaceChildren(makeCard(stories[active], active, true));
    previews.replaceChildren();
    for (let offset = 1; offset <= Math.min(2, stories.length - 1); offset++) {
      const index = (active + offset) % stories.length;
      previews.append(makeCard(stories[index], index, false));
    }
    previews.hidden = stories.length < 2;
    count.textContent = String(active + 1).padStart(2, "0") + " / " + String(stories.length).padStart(2, "0");
    watch.href = stories[active].watchUrl;
    watch.setAttribute("aria-label", "Watch " + stories[active].title + " on YouTube (opens in a new tab)");
    dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === active)));
    feature.classList.remove("is-entering");
    if (direction) {
      feature.style.setProperty("--story-direction", direction > 0 ? "18px" : "-18px");
      void feature.offsetWidth;
      feature.classList.add("is-entering");
    }
  }

  function goTo(index, direction = 1) {
    const next = (index + stories.length) % stories.length;
    if (next === active) return;
    active = next;
    render(direction);
  }

  function play() {
    if (playing) return;
    playing = true;
    const story = stories[active];
    const player = element("div", "story-player");
    const frame = element("iframe");
    frame.title = story.title + " — " + story.creator;
    frame.src = "https://www.youtube-nocookie.com/embed/" + story.id + "?autoplay=1&rel=0";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const stop = element("button", "story-stop", "Close video ×");
    stop.type = "button";
    stop.addEventListener("click", () => {
      render();
      feature.querySelector("button").focus({ preventScroll: true });
    });
    player.append(frame);
    section.querySelector(".stories-watch").append(stop);
    feature.classList.remove("is-entering");
    feature.replaceChildren(player);
    stop.focus({ preventScroll: true });
  }

  section.addEventListener("click", event => {
    const card = event.target.closest("[data-story-index]");
    if (card) {
      if (Date.now() - lastSwipe < 400) return;
      const index = Number(card.dataset.storyIndex);
      if (index !== active) goTo(index);
      play();
      return;
    }
    if (event.target.closest("[data-story-prev]")) goTo(active - 1, -1);
    else if (event.target.closest("[data-story-next]")) goTo(active + 1);
    else {
      const dot = event.target.closest("[data-story-dot]");
      if (dot) goTo(Number(dot.dataset.storyDot), Number(dot.dataset.storyDot) < active ? -1 : 1);
    }
  });

  section.addEventListener("keydown", event => {
    if (!event.target.closest(".stories-controls, .stories-dots")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      goTo(active + direction, direction);
      if (event.target.closest(".stories-dots")) dots[active].focus();
    }
  });

  const stage = section.querySelector(".stories-stage");
  stage.addEventListener("touchstart", event => {
    if (playing || event.touches.length !== 1) return;
    touch = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  stage.addEventListener("touchend", event => {
    if (!touch || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touch.x;
    const dy = event.changedTouches[0].clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      lastSwipe = Date.now();
      goTo(active + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }
  }, { passive: true });
  stage.addEventListener("touchcancel", () => { touch = null; }, { passive: true });
  watch.setAttribute("aria-label", "Watch " + stories[0].title + " on YouTube (opens in a new tab)");
})();
