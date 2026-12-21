(() => {
  'use strict';
  const waveVideo = document.querySelector('#about-wave-video');
  const waveToggle = document.querySelector('#about-motion-toggle');
  if (waveVideo && waveToggle) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncWaveControl() {
      const playing = !waveVideo.paused;
      waveToggle.textContent = playing ? 'Pause the moving sea' : 'Play the moving sea';
      waveToggle.setAttribute('aria-pressed', String(playing));
    }
    function startWave() {
      if (reducedMotion.matches) {
        waveVideo.pause();
        syncWaveControl();
        return;
      }
      waveVideo.play().then(syncWaveControl).catch(syncWaveControl);
    }
    waveToggle.addEventListener('click', () => {
      if (waveVideo.paused) waveVideo.play().then(syncWaveControl).catch(syncWaveControl);
      else {
        waveVideo.pause();
        syncWaveControl();
      }
    });
    waveVideo.addEventListener('play', syncWaveControl);
    waveVideo.addEventListener('pause', syncWaveControl);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) waveVideo.pause();
      else startWave();
      syncWaveControl();
    });
    startWave();
  }
  const roomsWaveVideo = document.querySelector('#rooms-wave-video');
  const roomsWaveToggle = document.querySelector('#rooms-motion-toggle');
  if (roomsWaveVideo && roomsWaveToggle) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncRoomsWaveControl() {
      const playing = !roomsWaveVideo.paused;
      roomsWaveToggle.textContent = playing ? 'Pause the moving sea' : 'Play the moving sea';
      roomsWaveToggle.setAttribute('aria-pressed', String(playing));
    }
    function startRoomsWave() {
      if (reducedMotion.matches) {
        roomsWaveVideo.pause();
        syncRoomsWaveControl();
        return;
      }
      roomsWaveVideo.play().then(syncRoomsWaveControl).catch(syncRoomsWaveControl);
    }
    roomsWaveToggle.addEventListener('click', () => {
      if (roomsWaveVideo.paused) roomsWaveVideo.play().then(syncRoomsWaveControl).catch(syncRoomsWaveControl);
      else {
        roomsWaveVideo.pause();
        syncRoomsWaveControl();
      }
    });
    roomsWaveVideo.addEventListener('play', syncRoomsWaveControl);
    roomsWaveVideo.addEventListener('pause', syncRoomsWaveControl);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) roomsWaveVideo.pause();
      else startRoomsWave();
      syncRoomsWaveControl();
    });
    startRoomsWave();
  }
  const roomsWaveAudio = document.querySelector('#rooms-wave-audio');
  const roomsSoundToggle = document.querySelector('#rooms-sound-toggle');
  if (roomsWaveAudio && roomsSoundToggle) {
    function syncRoomsSoundControl() {
      const playing = !roomsWaveAudio.paused;
      roomsSoundToggle.textContent = playing ? 'Sound on' : 'Sound off';
      roomsSoundToggle.setAttribute('aria-label', playing ? 'Pause gentle wave sound' : 'Play gentle wave sound');
      roomsSoundToggle.setAttribute('aria-pressed', String(playing));
    }
    roomsSoundToggle.addEventListener('click', () => {
      if (roomsWaveAudio.paused) {
        roomsWaveAudio.volume = 0.28;
        roomsWaveAudio.play().then(syncRoomsSoundControl).catch(() => {
          roomsSoundToggle.textContent = 'Sound unavailable';
          roomsSoundToggle.setAttribute('aria-label', 'Wave sound could not be played');
        });
      } else {
        roomsWaveAudio.pause();
        syncRoomsSoundControl();
      }
    });
    roomsWaveAudio.addEventListener('play', syncRoomsSoundControl);
    roomsWaveAudio.addEventListener('pause', syncRoomsSoundControl);
  }
  const experiencesWaveVideo = document.querySelector('#experiences-wave-video');
  const experiencesMotionToggle = document.querySelector('#experiences-motion-toggle');
  if (experiencesWaveVideo && experiencesMotionToggle) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncExperiencesMotionControl() {
      const playing = !experiencesWaveVideo.paused;
      experiencesMotionToggle.textContent = playing ? 'Pause the moving sea' : 'Play the moving sea';
      experiencesMotionToggle.setAttribute('aria-pressed', String(playing));
    }
    function startExperiencesWave() {
      if (reducedMotion.matches) {
        experiencesWaveVideo.pause();
        syncExperiencesMotionControl();
        return;
      }
      experiencesWaveVideo.play().then(syncExperiencesMotionControl).catch(syncExperiencesMotionControl);
    }
    experiencesMotionToggle.addEventListener('click', () => {
      if (experiencesWaveVideo.paused) experiencesWaveVideo.play().then(syncExperiencesMotionControl).catch(syncExperiencesMotionControl);
      else {
        experiencesWaveVideo.pause();
        syncExperiencesMotionControl();
      }
    });
    experiencesWaveVideo.addEventListener('play', syncExperiencesMotionControl);
    experiencesWaveVideo.addEventListener('pause', syncExperiencesMotionControl);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) experiencesWaveVideo.pause();
      else startExperiencesWave();
      syncExperiencesMotionControl();
    });
    startExperiencesWave();
  }
  const experiencesWaveAudio = document.querySelector('#experiences-wave-audio');
  const experiencesSoundToggle = document.querySelector('#experiences-sound-toggle');
  if (experiencesWaveAudio && experiencesSoundToggle) {
    function syncExperiencesSoundControl() {
      const playing = !experiencesWaveAudio.paused;
      experiencesSoundToggle.textContent = playing ? 'Sound on' : 'Sound off';
      experiencesSoundToggle.setAttribute('aria-label', playing ? 'Pause gentle wave sound' : 'Play gentle wave sound');
      experiencesSoundToggle.setAttribute('aria-pressed', String(playing));
    }
    experiencesSoundToggle.addEventListener('click', () => {
      if (experiencesWaveAudio.paused) {
        experiencesWaveAudio.volume = 0.28;
        experiencesWaveAudio.play().then(syncExperiencesSoundControl).catch(() => {
          experiencesSoundToggle.textContent = 'Sound unavailable';
          experiencesSoundToggle.setAttribute('aria-label', 'Wave sound could not be played');
        });
      } else {
        experiencesWaveAudio.pause();
        syncExperiencesSoundControl();
      }
    });
    experiencesWaveAudio.addEventListener('play', syncExperiencesSoundControl);
    experiencesWaveAudio.addEventListener('pause', syncExperiencesSoundControl);
  }
  const coastalSlider = document.querySelector('#coastal-slider');
  if (coastalSlider) {
    const coastalSlides = [
      {
        image: 'assets/images/coastal-room.webp',
        alt: 'A warm, wood-lined Coastal Room with a soft sitting area',
        title: 'A softer place to land.',
        description: 'Warm wood, soft linen and room to unwind after a day by the water.'
      },
      {
        image: 'assets/images/coastal-terrace.webp',
        alt: 'An outdoor terrace set beside the sea',
        title: 'A sheltered place outside.',
        description: 'Step out to a quieter corner with the coast close at hand.'
      },
      {
        image: 'assets/images/garden-walk.webp',
        alt: 'A leafy garden walkway with natural timber and a pool beyond',
        title: 'A little more green around the stay.',
        description: 'Natural textures and a shaded garden bring the coastal calm beyond the room.'
      }
    ];
    const coastalImage = document.querySelector('#coastal-slide-image');
    const coastalTitle = document.querySelector('#coastal-slide-title');
    const coastalDescription = document.querySelector('#coastal-slide-description');
    const coastalCount = document.querySelector('#coastal-slide-count');
    const coastalDots = [...coastalSlider.querySelectorAll('[data-coastal-slide]')];
    let coastalIndex = 0;
    function showCoastalSlide(index) {
      coastalIndex = (index + coastalSlides.length) % coastalSlides.length;
      const slide = coastalSlides[coastalIndex];
      coastalImage.src = slide.image;
      coastalImage.alt = slide.alt;
      coastalTitle.textContent = slide.title;
      coastalDescription.textContent = slide.description;
      coastalCount.textContent = String(coastalIndex + 1).padStart(2, '0') + ' / ' + String(coastalSlides.length).padStart(2, '0');
      coastalDots.forEach((dot, dotIndex) => dot.setAttribute('aria-current', String(dotIndex === coastalIndex)));
    }
    coastalSlider.querySelectorAll('[data-coastal-step]').forEach(button => {
      button.addEventListener('click', () => showCoastalSlide(coastalIndex + Number(button.dataset.coastalStep)));
    });
    coastalDots.forEach(dot => dot.addEventListener('click', () => showCoastalSlide(Number(dot.dataset.coastalSlide))));
    coastalSlider.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showCoastalSlide(coastalIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showCoastalSlide(coastalIndex - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        showCoastalSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        showCoastalSlide(coastalSlides.length - 1);
      }
    });
  }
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

  const moments = {
    shore: {
      image: 'assets/images/shoreline.webp',
      alt: 'Aerial view of a palm-lined beach and turquoise water',
      title: 'Take the long way along the shore.',
      description: 'A view of the coast, a slower step, a little more room for the day.'
    },
    pool: {
      image: 'assets/images/infinity-pool.webp',
      alt: 'A calm infinity pool looking toward the ocean',
      title: 'Pause where water meets sky.',
      description: 'Let the afternoon drift between a cool dip and a quiet view.'
    },
    table: {
      image: 'assets/images/shore-table.webp',
      alt: 'An open-air dining deck beside the water',
      title: 'Let the evening find the table.',
      description: 'Settle in as the light leaves the water and the coast turns to evening.'
    }
  };
  const momentTabs = [...document.querySelectorAll('[data-moment]')];
  const momentImage = document.querySelector('#moment-image');
  if (momentTabs.length && momentImage) {
    const momentTitle = document.querySelector('#moment-title');
    const momentDescription = document.querySelector('#moment-description');
    const momentPanel = document.querySelector('#moment-panel');
    let momentSwitch = 0;
    function selectMoment(tab, moveFocus = false) {
      const moment = moments[tab.dataset.moment];
      if (!moment) return;
      momentTabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      if (moveFocus) tab.focus();
      momentPanel.setAttribute('aria-labelledby', tab.id);
      momentTitle.textContent = moment.title;
      momentDescription.textContent = moment.description;
      momentImage.classList.add('is-changing');
      window.clearTimeout(momentSwitch);
      momentSwitch = window.setTimeout(() => {
        momentImage.src = moment.image;
        momentImage.alt = moment.alt;
        momentImage.classList.remove('is-changing');
      }, 120);
    }
    momentTabs.forEach(tab => tab.addEventListener('click', () => selectMoment(tab)));
    const momentTablist = momentTabs[0].closest('[role="tablist"]');
    momentTablist.addEventListener('keydown', event => {
      const index = momentTabs.indexOf(document.activeElement);
      if (index < 0) return;
      let next = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % momentTabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + momentTabs.length) % momentTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = momentTabs.length - 1;
      else return;
      event.preventDefault();
      selectMoment(momentTabs[next], true);
    });
  }

  const newsletterForm = document.querySelector('#newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', event => {
      event.preventDefault();
      document.querySelector('#newsletter-note').textContent = 'Thanks for your interest. This preview does not send or store email addresses.';
    });
  }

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
      const offerField = form.elements.namedItem('offer');
      const selectedOffer = document.querySelector('#selected-offer');
      if (offerField) offerField.value = button.dataset.offer || '';
      if (selectedOffer) {
        selectedOffer.hidden = !button.dataset.offer;
        selectedOffer.textContent = button.dataset.offer
          ? 'Sample offer selected: ' + button.dataset.offer + '. Illustrative only; no discount is applied to this preview.'
          : '';
      }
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
    const offerField = form.elements.namedItem('offer');
    const offerLine = offerField && offerField.value ? '\nSample offer: ' + offerField.value : '';
    summary = 'Serein Coast stay plan\nArrival: ' + arrival.value + '\nDeparture: ' + departure.value +
      '\nGuests: ' + form.elements.guests.value + '\nRoom preference: ' + form.elements.room.value +
      offerLine + '\n\nConcept summary only. No reservation has been made.';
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
      document.querySelector('#gallery-caption').textContent = active[current].dataset.caption + ' (' + (current + 1) + ' of ' + active.length + ')';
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
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const contactResult = document.querySelector('#contact-result');
    const contactMessage = document.querySelector('#contact-message');
    const contactStatus = document.querySelector('#contact-copy-status');
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      const values = new FormData(contactForm);
      const arrival = values.get('arrival') || 'Not specified';
      const message = [
        'Serein Coast enquiry',
        'Name: ' + values.get('name'),
        'Email: ' + values.get('email'),
        'Interested in: ' + values.get('interest'),
        'Possible arrival: ' + arrival,
        '',
        values.get('message')
      ].join('\n');
      contactMessage.value = message;
      contactStatus.textContent = '';
      contactForm.hidden = true;
      contactResult.hidden = false;
      document.querySelector('#contact-result-title').focus();
    });
    document.querySelector('#copy-enquiry').addEventListener('click', async () => {
      try {
        if (!navigator.clipboard) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(contactMessage.value);
        contactStatus.textContent = 'Message copied. It has not been sent.';
      } catch {
        contactMessage.focus();
        contactMessage.select();
        contactStatus.textContent = 'Select and copy the message above. It has not been sent.';
      }
    });
    document.querySelector('#edit-enquiry').addEventListener('click', () => {
      contactResult.hidden = true;
      contactForm.hidden = false;
      contactStatus.textContent = '';
      contactForm.elements.name.focus();
    });
  }
})();
