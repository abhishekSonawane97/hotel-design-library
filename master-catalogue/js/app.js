(() => {
  'use strict';

  const { categories, designs } = window.STAYFORM_CATALOGUE;
  const grid = document.querySelector('#category-grid');
  const filters = document.querySelector('#filter-group');
  const results = document.querySelector('#design-results');
  const indexTitle = document.querySelector('#index-title');
  const dialog = document.querySelector('#preview-dialog');
  const frameContainer = document.querySelector('#frame-container');
  const fullLink = document.querySelector('#full-website');
  const closeButton = document.querySelector('#close-preview');
  let selectedCategory = categories[0].id;
  let selectedSubcategory = 'all';
  let previewTrigger = null;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function arrow() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', 'M4 12h15m-6-6 6 6-6 6');
    svg.append(path);
    return svg;
  }

  function picture(src, alt, className) {
    const frame = element('div', 'image-frame ' + className);
    if (src) {
      const img = element('img');
      img.alt = alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        img.remove();
        frame.classList.add('image-unavailable');
        frame.setAttribute('role', 'img');
        frame.setAttribute('aria-label', alt || 'Image unavailable');
      }, { once: true });
      img.src = src;
      frame.append(img);
    } else {
      frame.classList.add('image-unavailable');
      frame.setAttribute('role', 'img');
      frame.setAttribute('aria-label', 'Preview image unavailable');
    }
    return frame;
  }

  function renderCategories() {
    const fragment = document.createDocumentFragment();
    categories.forEach((category, index) => {
      const button = element('button', 'category-tile');
      button.type = 'button';
      button.dataset.category = category.id;
      button.setAttribute('aria-pressed', String(category.id === selectedCategory));
      const caption = element('span', 'tile-caption');
      const number = element('span', 'tile-number', String(index + 1).padStart(2, '0'));
      const name = element('span', 'tile-name', category.name);
      const icon = element('span', 'tile-arrow');
      icon.append(arrow());
      caption.append(number, name, icon);
      button.append(picture(category.image, category.imageAlt, 'tile-image'), caption);
      button.addEventListener('click', () => {
        selectCategory(category.id);
        indexTitle.focus({ preventScroll: true });
        document.querySelector('#design-index').scrollIntoView({ behavior: motionBehavior(), block: 'start' });
      });
      fragment.append(button);
    });
    grid.replaceChildren(fragment);
    document.querySelector('#category-count').textContent = String(categories.length).padStart(2, '0') + ' categories';
  }

  function motionBehavior() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  }

  function selectCategory(id) {
    if (!categories.some(category => category.id === id)) return;
    selectedCategory = id;
    selectedSubcategory = 'all';
    grid.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.category === id));
    });
    renderIndex();
  }

  function renderIndex() {
    const category = categories.find(item => item.id === selectedCategory);
    indexTitle.textContent = category.name;
    filters.setAttribute('aria-label', 'Filter ' + category.name + ' by subcategory');
    const options = [{ id: 'all', name: 'All designs' }, ...category.subcategories];
    filters.replaceChildren(...options.map(option => {
      const button = element('button', 'filter-chip', option.name);
      button.type = 'button';
      button.dataset.filter = option.id;
      button.setAttribute('aria-pressed', String(option.id === selectedSubcategory));
      button.addEventListener('click', () => {
        selectedSubcategory = option.id;
        filters.querySelectorAll('button').forEach(chip => {
          chip.setAttribute('aria-pressed', String(chip.dataset.filter === selectedSubcategory));
        });
        renderResults();
      });
      return button;
    }));
    renderResults();
  }

  function renderResults() {
    const entries = designs.filter(design =>
      design.categoryId === selectedCategory &&
      (selectedSubcategory === 'all' || design.subcategoryId === selectedSubcategory)
    );
    if (!entries.length) {
      const empty = element('div', 'empty-state');
      const mark = element('span', 'empty-mark');
      mark.setAttribute('aria-hidden', 'true');
      const copy = element('div', 'empty-copy');
      copy.append(
        element('h3', '', 'New designs are being curated'),
        element('p', '', 'This selection has no published concepts yet.')
      );
      empty.append(mark, copy);
      results.replaceChildren(empty);
      return;
    }
    const list = element('div', 'design-grid');
    entries.forEach(design => {
      const card = element('article', 'design-card');
      const category = categories.find(item => item.id === design.categoryId);
      const subcategory = category?.subcategories.find(item => item.id === design.subcategoryId);
      const body = element('div', 'design-card-body');
      body.append(element('p', 'design-meta', subcategory?.name || category?.name || 'Hotel design'));
      body.append(element('h3', '', design.name));
      if (Array.isArray(design.tags) && design.tags.length) {
        const tags = element('div', 'design-tags');
        design.tags.slice(0, 3).forEach(tag => tags.append(element('span', '', tag)));
        body.append(tags);
      }
      const action = element('button', 'text-link design-action', getPreviewUrl(design) ? 'View preview' : 'View concept');
      action.type = 'button';
      action.append(arrow());
      action.addEventListener('click', () => openPreview(design, action));
      body.append(action);
      card.append(picture(design.previewImage, design.name + ' design preview', 'design-image'), body);
      list.append(card);
    });
    results.replaceChildren(list);
  }

  // Require an explicit live status and a real HTTP(S) address before embedding.
  function getPreviewUrl(design) {
    if (!['live', 'published'].includes(design.status)) return '';
    for (const value of [design.previewUrl, design.liveUrl]) {
      if (typeof value !== 'string' || !value.trim()) continue;
      try {
        const url = new URL(value);
        const host = url.hostname.toLowerCase();
        const reserved = /(^|\.)(example\.(com|org|net)|localhost)$/.test(host) ||
          /\.(example|invalid|test|localhost)$/.test(host) ||
          /(^|[.-])(placeholder|your-hotel|your-domain|your-site)([.-]|$)/.test(host);
        if (['https:', 'http:'].includes(url.protocol) && !reserved && !url.username && !url.password) {
          return url.href;
        }
      } catch (_) {
        // An incomplete address is treated as an unavailable preview.
      }
    }
    return '';
  }

  function openPreview(design, trigger) {
    const url = getPreviewUrl(design);
    previewTrigger = trigger;
    document.querySelector('#preview-title').textContent = design.name;
    frameContainer.replaceChildren();
    fullLink.hidden = !url;
    document.querySelector('.preview-note').hidden = !url;
    if (url) {
      fullLink.href = url;
      const frame = element('iframe');
      frame.title = design.name + ' website preview';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = url;
      frameContainer.append(frame);
    } else {
      fullLink.removeAttribute('href');
      if (design.previewImage) {
        frameContainer.append(picture(design.previewImage, design.name + ' concept image', 'concept-image'));
      }
      frameContainer.append(element('p', 'concept-note', 'A live website preview is not available for this concept yet.'));
    }
    dialog.showModal();
    closeButton.focus();
  }

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  // Native dialogs support Escape and trap focus while open.
  dialog.addEventListener('close', () => {
    frameContainer.replaceChildren();
    fullLink.removeAttribute('href');
    if (previewTrigger?.isConnected) previewTrigger.focus();
    previewTrigger = null;
  });

  const cover = document.querySelector('.hero-image img');
  function coverUnavailable() {
    const frame = cover.parentElement;
    if (!frame) return;
    frame.classList.add('image-unavailable');
    frame.setAttribute('role', 'img');
    frame.setAttribute('aria-label', cover.alt);
    cover.remove();
  }
  cover.addEventListener('error', coverUnavailable, { once: true });
  if (cover.complete && !cover.naturalWidth) coverUnavailable();

  const credits = document.querySelector('#photo-credits');
  categories.forEach(category => {
    if (!category.credit) return;
    const item = element('li');
    const link = element('a', '', category.credit.name);
    link.href = category.credit.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    item.append(link);
    credits.append(item);
  });

  renderCategories();
  renderIndex();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    // Only enhance items below the initial viewport. Content stays visible without JS.
    grid.querySelectorAll('.category-tile').forEach((tile, index) => {
      if (tile.getBoundingClientRect().top > window.innerHeight) {
        tile.classList.add('reveal-item');
        tile.style.setProperty('--reveal-delay', (index % 3) * 65 + 'ms');
        observer.observe(tile);
      }
    });
  }
})();
