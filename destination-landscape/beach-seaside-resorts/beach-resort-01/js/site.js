(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a, button')) closeMenu();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 851px)').addEventListener('change', closeMenu);

  const slideData = [
    { src: 'assets/images/infinity-pool.webp', alt: 'Infinity pool overlooking the ocean with palm trees', caption: 'The infinity pool' },
    { src: 'assets/images/shoreline.webp', alt: 'Aerial view of a resort shoreline and turquoise sea', caption: 'The shoreline' },
    { src: 'assets/images/evening-coast.webp', alt: 'Beachside resort villas seen from above at dusk', caption: 'Evening on the coast' }
  ];
  let slideIndex = 0;
  document.querySelectorAll('[data-slide]').forEach(button => {
    button.addEventListener('click', () => {
      slideIndex = (slideIndex + Number(button.dataset.slide) + slideData.length) % slideData.length;
      const image = document.querySelector('.hero-slide');
      image.src = slideData[slideIndex].src;
      image.alt = slideData[slideIndex].alt;
      image.classList.remove('photo-refresh');
      void image.offsetWidth;
      image.classList.add('photo-refresh');
      document.querySelector('#slide-caption').textContent = slideData[slideIndex].caption;
      document.querySelector('#slide-count').textContent = String(slideIndex + 1).padStart(2, '0') + ' / ' + String(slideData.length).padStart(2, '0');
    });
  });

  const planner = document.querySelector('#plan-dialog');
  const form = document.querySelector('#plan-form');
  const result = document.querySelector('#plan-result');
  const arrival = form.elements.arrival;
  const departure = form.elements.departure;
  const error = document.querySelector('#plan-error');
  let trigger = null;
  function localDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }
  function nextDay(value) {
    const date = new Date(value + 'T12:00:00');
    date.setDate(date.getDate() + 1);
    return localDate(date);
  }
  arrival.min = localDate(new Date());
  departure.min = nextDay(arrival.min);
  arrival.addEventListener('change', () => {
    departure.min = nextDay(arrival.value || arrival.min);
    if (departure.value && departure.value < departure.min) departure.value = '';
    error.textContent = '';
  });
  document.querySelectorAll('[data-plan]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      if (button.dataset.room) form.elements.room.value = button.dataset.room;
      form.hidden = false;
      result.hidden = true;
      error.textContent = '';
      planner.showModal();
      arrival.focus();
    });
  });
  document.querySelector('[data-close]').addEventListener('click', () => planner.close());
  function closeOnBackdrop(dialog) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }
  closeOnBackdrop(planner);
  planner.addEventListener('close', () => { if (trigger) trigger.focus(); });
  let summary = '';
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (arrival.value < arrival.min || departure.value <= arrival.value) {
      error.textContent = 'Choose a future arrival and a departure after arrival.';
      return;
    }
    summary = 'Serein Coast stay plan\nArrival: ' + arrival.value + '\nDeparture: ' + departure.value +
      '\nGuests: ' + form.elements.guests.value + '\nRoom preference: ' + form.elements.room.value +
      '\n\nConcept summary only. No reservation has been made.';
    document.querySelector('#plan-summary').textContent = summary;
    form.hidden = true;
    result.hidden = false;
    document.querySelector('#download-plan').focus();
  });
  document.querySelector('#edit-plan').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    arrival.focus();
  });
  document.querySelector('#download-plan').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'serein-coast-stay-plan.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  const gallery = document.querySelector('#gallery-dialog');
  if (gallery) {
    const items = [...document.querySelectorAll('.gallery-item')];
    let current = 0;
    let active = items;
    let galleryTrigger = null;
    function showPhoto(index) {
      current = (index + active.length) % active.length;
      const img = active[current].querySelector('img');
      const large = document.querySelector('#gallery-large');
      large.src = img.src;
      large.alt = img.alt;
      document.querySelector('#gallery-caption').textContent = active[current].dataset.caption + ' / ' + (current + 1) + ' / ' + active.length;
    }
    document.querySelectorAll('[data-filter]').forEach(button => {
      button.addEventListener('click', () => {
        const kind = button.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        items.forEach(item => { item.hidden = kind !== 'All' && item.dataset.kind !== kind; });
      });
    });
    items.forEach(item => item.addEventListener('click', () => {
      galleryTrigger = item;
      active = items.filter(entry => !entry.hidden);
      showPhoto(active.indexOf(item));
      gallery.showModal();
    }));
    document.querySelector('[data-gallery-close]').addEventListener('click', () => gallery.close());
    document.querySelectorAll('[data-gallery-step]').forEach(button => {
      button.addEventListener('click', () => showPhoto(current + Number(button.dataset.galleryStep)));
    });
    gallery.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    closeOnBackdrop(gallery);
    gallery.addEventListener('close', () => {
      
      if (galleryTrigger) galleryTrigger.focus();
    });
  }
})();
