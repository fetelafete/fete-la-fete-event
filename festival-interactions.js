/* Fête La Fête Event — interactions communes à toutes les pages.
 * Galerie des photos, devis flottant (mobile) et retour en haut.
 * Aucune bibliothèque externe, aucun suivi, aucun chargement de musique.
 */
(function () {
  'use strict';

  function init() {
    if (!document.body || document.body.classList.contains('flf-interactions-ready')) return;
    if (!document.body.classList.contains('flf-festival')) return;
    document.body.classList.add('flf-interactions-ready');

    const style = document.createElement('style');
    style.id = 'flf-interactions-style';
    style.textContent = `
      body.flf-festival img.flf-photo-clickable {
        cursor: zoom-in;
      }
      body.flf-festival img.flf-photo-clickable:focus-visible,
      .flf-viewer-button:focus-visible, .flf-float-control:focus-visible {
        outline: 2px solid #fff3cb;
        outline-offset: 4px;
      }
      .flf-photo-viewer {
        box-sizing: border-box;
        position: fixed;
        inset: 0;
        margin: 0;
        width: 100%;
        height: 100%;
        height: 100dvh;
        max-width: none;
        max-height: none;
        padding: 14px;
        padding-top: calc(14px + env(safe-area-inset-top, 0px));
        padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        padding-left: calc(14px + env(safe-area-inset-left, 0px));
        padding-right: calc(14px + env(safe-area-inset-right, 0px));
        border: 0;
        border-radius: 0;
        background: #080e21;
        color: #f7ebd8;
        overflow: hidden;
        z-index: 2147483000;
        box-shadow: none;
        font-family: Arial, Helvetica, sans-serif;
      }
      .flf-photo-viewer:not([open]) { display: none; }
      .flf-photo-viewer[open] {
        display: grid;
        grid-template-rows: auto minmax(0, 1fr) auto;
        gap: 12px;
      }
      .flf-photo-viewer::backdrop { background: rgba(3, 7, 18, .95); }
      body.flf-photo-viewer-open { overflow: hidden !important; }
      .flf-viewer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .flf-viewer-counter {
        color: #dfc477;
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .flf-viewer-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 46px;
        min-height: 46px;
        width: 46px;
        height: 46px;
        padding: 0;
        border: 1px solid rgba(226, 194, 115, .65);
        border-radius: 50%;
        background: #152038;
        color: #f4dfac;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: 400;
        font-size: 27px;
        line-height: 1;
        cursor: pointer;
        box-shadow: 0 0 9px rgba(223, 190, 110, .13);
        touch-action: manipulation;
      }
      .flf-viewer-button[hidden] { display: none !important; }
      .flf-viewer-stage {
        position: relative;
        display: grid;
        grid-template-columns: 46px minmax(0, 1fr) 46px;
        align-items: center;
        gap: clamp(8px, 2vw, 22px);
        min-width: 0;
        min-height: 0;
        overflow: hidden;
      }
      .flf-viewer-image-holder {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 0;
        min-height: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }
      .flf-viewer-image {
        display: block;
        width: auto !important;
        height: auto !important;
        max-width: 100% !important;
        max-height: 100% !important;
        object-fit: contain !important;
        border-radius: 7px;
        outline: 1px solid rgba(224, 187, 105, .52);
      }
      .flf-viewer-caption {
        margin: 0;
        color: #f3e7d3;
        font-size: clamp(13px, 2vw, 16px);
        line-height: 1.45;
        text-align: center;
        max-width: 900px;
        justify-self: center;
        overflow-wrap: anywhere;
      }
      .flf-floating-actions {
        position: fixed;
        right: calc(14px + env(safe-area-inset-right, 0px));
        bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 9px;
        max-width: calc(100vw - 28px);
        pointer-events: none;
      }
      .flf-float-control {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 12px 18px;
        border: 1px solid #e6c980;
        border-radius: 999px;
        background: linear-gradient(135deg, #f8e2a8, #d4ae55);
        color: #111a2c !important;
        font-family: Arial, Helvetica, sans-serif;
        font-size: 15px;
        font-weight: 700;
        line-height: 1.2;
        text-align: center;
        text-decoration: none !important;
        pointer-events: auto;
        cursor: pointer;
        box-shadow: 0 3px 14px rgba(0, 0, 0, .35), 0 0 9px rgba(219, 184, 104, .22);
        touch-action: manipulation;
      }
      .flf-float-control[hidden], .flf-floating-actions[hidden] { display: none !important; }
      .flf-float-top {
        width: 46px;
        min-width: 46px;
        padding: 0;
        font-size: 25px;
        line-height: 1;
        background: #131d35;
        color: #f5d894 !important;
      }
      .flf-float-quote { display: none; }
      body.flf-photo-viewer-open .flf-floating-actions { display: none !important; }
      @media (max-width: 900px) {
        body.flf-interactions-ready { padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px)); }
        .flf-float-quote { display: inline-flex; }
      }
      @media (max-width: 650px) {
        .flf-photo-viewer[open] { gap: 10px; }
        .flf-viewer-stage {
          grid-template-columns: minmax(0, 1fr);
        }
        .flf-viewer-image-holder { grid-column: 1; grid-row: 1; }
        .flf-viewer-prev, .flf-viewer-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          background: rgba(8, 14, 33, .85);
        }
        .flf-viewer-prev { left: 3px; }
        .flf-viewer-next { right: 3px; }
        .flf-floating-actions {
          right: calc(10px + env(safe-area-inset-right, 0px));
          left: calc(10px + env(safe-area-inset-left, 0px));
          bottom: calc(10px + env(safe-area-inset-bottom, 0px));
          max-width: none;
        }
        .flf-float-quote {
          min-width: 0;
          padding: 11px 15px;
        }
      }
      @media (hover: hover) and (pointer: fine) {
        .flf-viewer-button:hover, .flf-float-top:hover { background: #25334e; }
        .flf-float-quote:hover { background: #f7e1a2; }
      }
    `;
    document.head.appendChild(style);

    function element(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    }
    function makeButton(className, label, char) {
      const button = element('button', className, char);
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.title = label;
      return button;
    }

    /* Galerie : uniquement les photos de prestations et du livre d'or.
       Les logos, affiches publicitaires et liens existants restent inchangés. */
    const photos = Array.from(document.querySelectorAll(
      'img[src^="photos/"], img[src^="./photos/"], img[src^="livre-or-audio-video-"], img[src^="./livre-or-audio-video-"]'
    )).filter(function (img) {
      return !img.closest('a[href], button');
    });

    if (photos.length) {
      const dialog = element('dialog', 'flf-photo-viewer');
      dialog.id = 'flf-photo-viewer';
      dialog.setAttribute('aria-label', 'Galerie de photos en plein écran');
      dialog.setAttribute('aria-modal', 'true');

      const header = element('div', 'flf-viewer-header');
      const counter = element('div', 'flf-viewer-counter');
      counter.setAttribute('aria-live', 'polite');
      const closeButton = makeButton('flf-viewer-button', 'Fermer la galerie', '×');
      header.append(counter, closeButton);

      const stage = element('div', 'flf-viewer-stage');
      const prev = makeButton('flf-viewer-button flf-viewer-prev', 'Photo précédente', '‹');
      const next = makeButton('flf-viewer-button flf-viewer-next', 'Photo suivante', '›');
      const holder = element('div', 'flf-viewer-image-holder');
      const image = element('img', 'flf-viewer-image');
      image.decoding = 'async';
      holder.appendChild(image);
      stage.append(prev, holder, next);

      const caption = element('p', 'flf-viewer-caption');
      dialog.append(header, stage, caption);
      document.body.appendChild(dialog);

      prev.hidden = next.hidden = photos.length < 2;
      if (photos.length < 2) stage.style.gridTemplateColumns = 'minmax(0, 1fr)';

      let activeIndex = 0;
      let opener = null;
      let fallbackDialog = false;
      let touchStart = null;

      function showPhoto(index) {
        activeIndex = (index + photos.length) % photos.length;
        const source = photos[activeIndex];
        image.src = source.currentSrc || source.src;
        image.alt = source.alt || 'Photo de prestation';
        caption.textContent = source.alt || 'Photo de prestation';
        counter.textContent = (activeIndex + 1) + ' / ' + photos.length;
      }

      function releaseViewer() {
        document.body.classList.remove('flf-photo-viewer-open');
        if (opener && opener.isConnected) opener.focus({ preventScroll: true });
        opener = null;
      }

      function closeViewer() {
        if (!dialog.hasAttribute('open')) return;
        if (fallbackDialog) {
          dialog.removeAttribute('open');
          releaseViewer();
        } else {
          dialog.close();
        }
      }

      function openViewer(index) {
        if (dialog.hasAttribute('open')) return;
        opener = photos[index];
        showPhoto(index);
        document.body.classList.add('flf-photo-viewer-open');
        try {
          if (typeof dialog.showModal !== 'function') throw new Error('dialog non pris en charge');
          dialog.showModal();
          fallbackDialog = false;
        } catch (error) {
          fallbackDialog = true;
          dialog.setAttribute('role', 'dialog');
          dialog.setAttribute('open', '');
        }
        closeButton.focus({ preventScroll: true });
      }

      photos.forEach(function (photo, index) {
        photo.classList.add('flf-photo-clickable');
        photo.tabIndex = 0;
        photo.setAttribute('role', 'button');
        photo.setAttribute('aria-haspopup', 'dialog');
        photo.setAttribute('aria-controls', dialog.id);
        photo.setAttribute('aria-label', 'Agrandir la photo : ' + (photo.alt || 'prestation'));
        photo.addEventListener('click', function () { openViewer(index); });
        photo.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openViewer(index);
          }
        });
      });

      closeButton.addEventListener('click', closeViewer);
      prev.addEventListener('click', function () { showPhoto(activeIndex - 1); });
      next.addEventListener('click', function () { showPhoto(activeIndex + 1); });
      dialog.addEventListener('close', releaseViewer);
      document.addEventListener('keydown', function (event) {
        if (!dialog.hasAttribute('open')) return;
        if (event.key === 'ArrowLeft' && photos.length > 1) {
          event.preventDefault();
          showPhoto(activeIndex - 1);
        } else if (event.key === 'ArrowRight' && photos.length > 1) {
          event.preventDefault();
          showPhoto(activeIndex + 1);
        } else if (event.key === 'Escape' && fallbackDialog) {
          event.preventDefault();
          closeViewer();
        } else if (event.key === 'Tab' && fallbackDialog) {
          const controls = [closeButton, prev, next].filter(function (b) { return !b.hidden; });
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first.focus();
          }
        }
      });
      holder.addEventListener('touchstart', function (event) {
        touchStart = event.touches.length === 1 ?
          { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
      }, { passive: true });
      holder.addEventListener('touchcancel', function () { touchStart = null; });
      holder.addEventListener('touchend', function (event) {
        if (!touchStart || photos.length < 2 || !event.changedTouches.length) {
          touchStart = null;
          return;
        }
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStart.x;
        const dy = touch.clientY - touchStart.y;
        touchStart = null;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          showPhoto(activeIndex + (dx < 0 ? 1 : -1));
        }
      }, { passive: true });
    }

    /* Boutons flottants : le lien de devis utilise la section réelle
       de la page actuelle; sur disponibilités, il mène à l'accueil. */
    const floating = element('div', 'flf-floating-actions');
    const formSection = document.getElementById('devis') || document.getElementById('contact');
    const quoteLink = element('a', 'flf-float-control flf-float-quote', 'Demander un devis');
    quoteLink.href = formSection ? '#' + formSection.id : 'index.html#devis';
    const topButton = makeButton('flf-float-control flf-float-top', 'Retour en haut de page', '↑');
    quoteLink.hidden = true;
    topButton.hidden = true;
    floating.hidden = true;
    floating.append(quoteLink, topButton);
    document.body.appendChild(floating);

    const mobile = window.matchMedia('(max-width: 900px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const siteHeader = document.querySelector('.site-header') || document.querySelector('header');
    let rafPending = false;

    function updateFloating() {
      rafPending = false;
      const editing = mobile.matches && document.activeElement &&
        document.activeElement.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, select, [contenteditable="true"]');
      const headerGone = siteHeader ?
        siteHeader.getBoundingClientRect().bottom <= 0 : window.scrollY > 180;

      let formVisible = false;
      if (formSection) {
        const rect = formSection.getBoundingClientRect();
        formVisible = rect.top < window.innerHeight * .85 && rect.bottom > 0;
      }
      quoteLink.hidden = !mobile.matches || !headerGone || formVisible || editing;
      topButton.hidden = window.scrollY < 380 || editing;
      floating.hidden = quoteLink.hidden && topButton.hidden;
    }

    function requestUpdate() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateFloating);
      }
    }
    topButton.addEventListener('click', function () {
      const target = siteHeader || document.body;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
    quoteLink.addEventListener('click', requestUpdate);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    window.addEventListener('pageshow', requestUpdate);
    document.addEventListener('focusin', requestUpdate);
    document.addEventListener('focusout', requestUpdate);
    if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', requestUpdate);
    else if (typeof mobile.addListener === 'function') mobile.addListener(requestUpdate);

    updateFloating();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}());


/* Fête La Fête Event — lien calendrier/devis et contrôle indicatif des dates.
 * Source unique : disponibilites.json ; aucune réservation effectuée en ligne.
 */
(function () {
  'use strict';

  function iso(date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    const parts = value.split('-').map(Number);
    if (parts[0] < 1000) return null;
    const date = new Date(parts[0], parts[1] - 1, parts[2], 12);
    return iso(date) === value ? date : null;
  }

  function today() {
    // Référence locale de l'entreprise, y compris pour un visiteur à l'étranger.
    try {
      const parts = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(new Date());
      const get = type => parts.find(part => part.type === type).value;
      return get('year') + '-' + get('month') + '-' + get('day');
    } catch (error) {
      return iso(new Date());
    }
  }

  function addDays(date, count) {
    const next = new Date(date);
    next.setDate(next.getDate() + count);
    return next;
  }

  // Même règle que sur disponibilites.html : samedi ou veille de jour férié.
  function easter(year) {
    const b = year % 19, c = Math.floor(year / 100), d = year % 100;
    const e = Math.floor(c / 4), f = c % 4, g = Math.floor((c + 8) / 25);
    const h = Math.floor((c - g + 1) / 3);
    const i = (19 * b + c - e - h + 15) % 30;
    const j = Math.floor(d / 4), k = d % 4;
    const l = (32 + 2 * f + 2 * j - i - k) % 7;
    const m = Math.floor((b + 11 * i + 22 * l) / 451);
    const n = i + l - 7 * m + 114;
    return new Date(year, Math.floor(n / 31) - 1, n % 31 + 1, 12);
  }

  function isOpen(date) {
    if (date.getDay() === 6) return true;
    const next = addDays(date, 1);
    const year = next.getFullYear(), p = easter(year);
    const holidays = ['01-01', '05-01', '05-08', '07-14', '08-15',
      '11-01', '11-11', '12-25'].map(day => year + '-' + day);
    holidays.push(iso(addDays(p, 1)), iso(addDays(p, 39)), iso(addDays(p, 50)));
    return holidays.includes(iso(next));
  }

  let pending = null;
  function loadAvailability() {
    // Une seule requête simultanée ; une nouvelle vérification à chaque changement.
    if (!pending) {
      pending = fetch('disponibilites.json', { cache: 'no-store' })
        .then(response => {
          if (!response.ok) throw new Error('Données indisponibles');
          return response.json();
        })
        .then(data => {
          if (!data || !Array.isArray(data.indisponibles) ||
              !Array.isArray(data.en_attente) ||
              !data.indisponibles.every(parseDate) || !data.en_attente.every(parseDate)) {
            throw new Error('Format incorrect');
          }
          return data;
        })
        .finally(() => { pending = null; });
    }
    return pending;
  }

  function addCalendarLinks() {
    const calendar = document.getElementById('calendrier');
    if (!calendar) return;

    const hint = document.createElement('p');
    hint.className = 'flf-calendar-hint';
    hint.textContent = 'Cliquez sur une date verte pour demander un devis avec cette date.';
    const navigation = document.getElementById('mois');
    const before = navigation && navigation.closest('.navigation');
    if (before && before.parentNode === calendar.parentNode) before.before(hint);
    else calendar.before(hint);

    function enhanceDays() {
      calendar.querySelectorAll('div.jour.disponible[aria-label]').forEach(day => {
        // La date ISO est déjà fournie par le calendrier d'origine.
        const match = day.getAttribute('aria-label').match(/^(\d{4}-\d{2}-\d{2})\s*:/);
        if (!match || !parseDate(match[1])) return;
        const link = document.createElement('a');
        link.className = day.className + ' flf-calendar-date';
        link.href = 'index.html?date=' + encodeURIComponent(match[1]) + '#devis';
        link.title = day.title + ' — Demander un devis';
        link.setAttribute('aria-label', day.getAttribute('aria-label') + ' — Demander un devis');
        link.textContent = day.textContent;
        day.replaceWith(link);
      });
    }

    enhanceDays();
    // Le calendrier recrée ses jours à chaque changement de mois ou chargement.
    const observer = new MutationObserver(enhanceDays);
    observer.observe(calendar, { childList: true });
  }

  function setupForm(input, index) {
    if (!input.id) input.id = 'flf-date-' + (index + 1);
    if (input.type === 'text') input.type = 'date';

    if (!input.labels || input.labels.length === 0) {
      const label = document.createElement('label');
      label.className = 'flf-date-label';
      label.htmlFor = input.id;
      label.textContent = input.getAttribute('aria-label') ||
        input.getAttribute('placeholder') || "Date de l'événement";
      input.before(label);
    }

    const status = document.createElement('div');
    status.id = 'flf-date-status-' + (index + 1);
    status.className = 'flf-date-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    input.after(status);

    const describedBy = (input.getAttribute('aria-describedby') || '').trim();
    input.setAttribute('aria-describedby', [describedBy, status.id].filter(Boolean).join(' '));

    let request = 0;
    let lastDate = null;

    function display(state, message, showCalendar) {
      status.dataset.state = state;
      status.textContent = message;
      if (showCalendar) {
        const link = document.createElement('a');
        link.href = 'disponibilites.html';
        link.textContent = 'Voir le calendrier';
        status.append(document.createTextNode(' '), link);
      }
    }

    async function check() {
      const value = input.value;
      if (lastDate === value) return;
      lastDate = value;
      const currentRequest = ++request;
      if (!value) {
        display('empty', '');
        return;
      }
      const date = parseDate(value);
      if (!date) {
        display('warning', 'Veuillez choisir une date valide.');
        return;
      }
      if (value < today()) {
        display('warning', 'Cette date est passée. Veuillez choisir une nouvelle date.', true);
        return;
      }

      display('loading', 'Vérification de la disponibilité…');
      try {
        const data = await loadAvailability();
        if (currentRequest !== request || input.value !== value) return;
        if (data.indisponibles.includes(value)) {
          display('unavailable', 'Indisponible : cette date est déjà réservée ou bloquée. Vous pouvez choisir une autre date.', true);
        } else if (data.en_attente.includes(value)) {
          display('warning', 'Réservation en attente : contactez-nous pour vérifier cette date.', true);
        } else if (!isOpen(date)) {
          display('warning', 'Date habituellement non ouverte aux réservations (hors samedis et veilles de jours fériés).', true);
        } else {
          display('available', 'Date disponible selon notre calendrier. Sous réserve de confirmation de notre part.');
        }
      } catch (error) {
        if (currentRequest !== request || input.value !== value) return;
        lastDate = null;
        display('warning', 'Vérification momentanément impossible. Vous pouvez toutefois nous envoyer votre demande.');
      }
    }

    const selected = new URLSearchParams(location.search).get('date');
    if (!input.value && parseDate(selected)) input.value = selected;
    input.addEventListener('change', check);
    input.addEventListener('input', check);
    window.addEventListener('pageshow', () => { lastDate = null; check(); });
    check();
  }

  function init() {
    if (!document.body || document.getElementById('flf-availability-style')) return;
    const style = document.createElement('style');
    style.id = 'flf-availability-style';
    style.textContent = `
      .flf-calendar-hint {
        font-size: .95rem; line-height: 1.5; color: #f5df9d;
        margin: 8px 0 16px; text-align: center;
      }
      .flf-calendar-date {
        box-sizing: border-box; color: #fff !important;
        text-decoration: none !important;
        border: 1px solid rgba(195, 255, 202, .65);
        cursor: pointer;
      }
      .flf-calendar-date:hover, .flf-calendar-date:focus-visible {
        background: #347e47; outline: 2px solid #f6db85;
        outline-offset: -2px;
      }
      .flf-date-label {
        display: block; font-size: .92rem; color: #f5df9d;
        margin: 0 0 5px; text-align: left;
      }
      .flf-date-status {
        box-sizing: border-box; margin: 6px 0 12px; padding: 10px 12px;
        border: 1px solid #69768a; border-radius: 8px;
        background: #141d2a; color: #f1f5f9;
        font-size: .9rem; line-height: 1.5; text-align: left;
        overflow-wrap: anywhere;
      }
      .flf-date-status[data-state="empty"] { display: none; }
      .flf-date-status[data-state="available"] {
        border-color: #4ea46a; background: #143522; color: #c9f8d4;
      }
      .flf-date-status[data-state="warning"] {
        border-color: #ca9b40; background: #382a13; color: #ffe4a8;
      }
      .flf-date-status[data-state="unavailable"] {
        border-color: #d26c76; background: #3b1820; color: #ffd5da;
      }
      .flf-date-status a { color: inherit; text-decoration: underline; font-weight: 700; }
      .flf-date-status a:focus-visible { outline: 2px solid currentColor; }
      form input[type="date"][name="date"], form input[type="date"][name="date_mariage"] {
        min-width: 0; max-width: 100%; color-scheme: dark;
      }
    `;
    document.head.appendChild(style);

    addCalendarLinks();
    document.querySelectorAll('form[action*="formspree.io"] input[name="date"], form[action*="formspree.io"] input[name="date_mariage"]')
      .forEach(setupForm);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}());


/* Fête La Fête Event — formulaire de devis dynamique.
 * Les champs d'origine, la vérification des dates et l'envoi Formspree
 * restent en place. Aucune réservation ni aucun paiement en ligne.
 */
(function () {
  'use strict';

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function makeInput(name, type, placeholder) {
    const control = el('input');
    control.name = name;
    control.type = type;
    if (placeholder) control.placeholder = placeholder;
    return control;
  }

  function makeSelect(name, choices) {
    const control = el('select');
    control.name = name;
    choices.forEach(([value, label]) => {
      const option = el('option', '', label);
      option.value = value;
      control.append(option);
    });
    return control;
  }

  function createGroup(title) {
    const fieldset = el('fieldset', 'flf-smart-group');
    const legend = el('legend', '', title);
    const grid = el('div', 'flf-smart-grid');
    fieldset.append(legend, grid);
    return { fieldset, grid };
  }

  function classify(service, pageName) {
    const value = normalize(service);
    const pack = value.includes('photographe');
    const selfie = value.includes('borne a selfie');
    const wantsGuestbook = value.includes('livre d') && value.includes('audio');
    let event = '';
    if (pack || value.includes('mariage')) event = 'Mariage';
    else if (value.includes('anniversaire')) event = 'Anniversaire';
    else if (value.includes('soiree privee')) event = 'Soirée privée / autre événement';
    else if ((selfie || wantsGuestbook) && pageName === 'dj-mariage-isere.html') event = 'Mariage';
    else if ((selfie || wantsGuestbook) && pageName === 'dj-anniversaire.html') event = 'Anniversaire';
    return { pack, selfie, wantsGuestbook, event };
  }

  function enhance(form, number) {
    if (form.dataset.flfSmartReady) return;
    const message = form.querySelector('textarea[name="message"]');
    const service = form.querySelector('[name="prestation"]');
    const date = form.querySelector('input[name="date"], input[name="date_mariage"]');
    if (!message || !service || !date) return;
    form.dataset.flfSmartReady = '1';
    form.classList.add('flf-smart-form');

    const pageName = location.pathname.split('/').pop() || 'index.html';
    const prefix = 'flf-devis-' + (number + 1) + '-';

    // Maintenir les labels existants, les champs soumis et les attributs required.
    function field(control, title, wide) {
      let wrapper = control.closest('.form-group');
      if (!wrapper || wrapper.parentNode !== form) {
        wrapper = el('div');
        if (control.parentNode) control.before(wrapper);
      }
      wrapper.classList.add('flf-smart-field');
      if (wide) wrapper.classList.add('flf-smart-wide');

      if (!control.id) control.id = prefix + control.name;
      const labels = Array.from(control.labels || []);
      const label = labels[0] || el('label');
      label.htmlFor = control.id;
      label.textContent = title;
      control.removeAttribute('aria-label');
      wrapper.append(label, control);
      return wrapper;
    }

    let serviceField = null;
    if (service.tagName === 'SELECT') {
      // Rendre l'offre du livre d'or visible dès le choix du pack (valeurs inchangées).
      Array.from(service.options).forEach(option => {
        const formula = classify(option.value, pageName);
        if (formula.pack) {
          option.textContent = formula.selfie
            ? 'Pack DJ + Photographe + Borne à selfie (livre d’or offert)'
            : formula.wantsGuestbook
              ? 'Pack DJ + Photographe + Livre d’or audio et vidéo'
              : 'Pack DJ + Photographe';
        }
      });

      // Formule photo + livre d'or distincte : le pack simple reste sélectionnable.
      const photoFormulas = Array.from(service.options).filter(option => classify(option.value, pageName).pack);
      const photoWithGuestbook = photoFormulas.some(option => {
        const formula = classify(option.value, pageName);
        return formula.wantsGuestbook && !formula.selfie;
      });
      if (photoFormulas.length && !photoWithGuestbook) {
        const option = el('option', '', 'Pack DJ + Photographe + Livre d’or audio et vidéo');
        option.value = 'Pack DJ + Photographe + Livre d’or audio et vidéo';
        const complete = photoFormulas.find(option => classify(option.value, pageName).selfie);
        if (complete) complete.before(option);
        else service.append(option);
      }

      // Formules DJ avec livre d'or en option, sans doublonner les choix existants.
      [
        { selfie: false, value: 'DJ + Livre d’or audio et vidéo' },
        { selfie: true, value: 'DJ + Borne à selfie + Livre d’or audio et vidéo' }
      ].forEach(newFormula => {
        const existing = Array.from(service.options).find(option => {
          const formula = classify(option.value, pageName);
          return !formula.pack && formula.wantsGuestbook && formula.selfie === newFormula.selfie;
        });
        if (existing) return;
        const option = el('option', '', newFormula.value);
        option.value = newFormula.value;
        const next = Array.from(service.options).find(option =>
          classify(option.value, pageName).pack || normalize(option.value).includes('autre demande'));
        if (next) next.before(option);
        else service.append(option);
      });

      // La page d'accueil peut aussi recevoir les soirées privées.
      if ((pageName === 'index.html') &&
          !Array.from(service.options).some(option => normalize(option.value).includes('soiree privee'))) {
        const option = el('option', '', 'DJ soirée privée / autre événement');
        option.value = 'DJ soirée privée / autre événement';
        service.append(option);
      }

      // Sur les pages spécialisées, la prestation principale est préselectionnée,
      // mais reste modifiable par le visiteur.
      const defaults = {
        'dj-mariage-isere.html': 'dj mariage',
        'dj-anniversaire.html': 'dj anniversaire',
        'dj-photographe-mariage.html': 'dj + photographe mariage'
      };
      if (!service.value && defaults[pageName]) {
        const match = Array.from(service.options).find(option => normalize(option.value) === defaults[pageName]);
        if (match) service.value = match.value;
      }
      serviceField = field(service, 'Prestation souhaitée', true);
    }

    // Champs d'événement : réutiliser lieu et nombre d'invités lorsqu'ils existent.
    const details = createGroup('Votre événement');
    details.fieldset.append(el('p', 'flf-smart-hint',
      'Si certaines informations ne sont pas encore définies, vous pouvez les laisser vides.'));

    const eventType = makeSelect('type_evenement', [
      ['', 'Sélectionnez le type d’événement'],
      ['Mariage', 'Mariage'],
      ['Anniversaire', 'Anniversaire'],
      ['Soirée privée / autre événement', 'Soirée privée / autre événement'],
      ['Événement professionnel', 'Événement professionnel'],
      ['Autre', 'Autre']
    ]);
    const eventTypeField = field(eventType, 'Type d’événement', true);
    details.grid.append(eventTypeField);
    const knownEvent = makeInput('type_evenement', 'hidden');
    knownEvent.disabled = true;
    details.fieldset.append(knownEvent);

    const venue = form.querySelector('input[name="lieu"]') ||
      makeInput('lieu', 'text', 'Ex. nom de la salle, commune');
    if (!venue.placeholder) venue.placeholder = 'Ex. nom de la salle, commune';

    const guests = form.querySelector('input[name="nombre_invites"]') ||
      makeInput('nombre_invites', 'number', 'Ex. 100');
    guests.min = '1';
    guests.step = '1';
    guests.inputMode = 'numeric';
    if (!guests.placeholder) guests.placeholder = 'Ex. 100';

    const start = makeInput('heure_debut', 'time');
    const end = makeInput('heure_fin', 'time');

    details.grid.append(
      field(venue, 'Lieu de réception (ville ou salle)', true),
      field(guests, 'Nombre approximatif d’invités', true),
      field(start, 'Heure de début souhaitée'),
      field(end, 'Heure de fin souhaitée')
    );

    // Options : jamais de doublons dans les données envoyées.
    // Lorsqu'une formule comprend déjà une option, un champ masqué remplace
    // le sélecteur désactivé et transmet la valeur correspondant à la formule.
    const options = createGroup('Vos options');
    const optionChoices = [
      ['Non précisé', 'À préciser plus tard'],
      ['Oui', 'Oui'],
      ['Non', 'Non']
    ];

    function adjustableOption(control, label, noticeParent) {
      const wrapper = field(control, label, true);
      const note = el('p', 'flf-smart-included');
      note.hidden = true;
      note.setAttribute('role', 'status');
      const included = makeInput(control.name, 'hidden');
      included.disabled = true;
      options.grid.append(wrapper);
      (noticeParent || options.grid).append(note);
      options.fieldset.append(included);

      return {
        update(forcedValue, forcedText) {
          const fixed = !!forcedValue;
          wrapper.hidden = fixed;
          control.disabled = fixed;
          note.hidden = !fixed;
          if (fixed) note.textContent = forcedText;
          included.disabled = !fixed;
          included.value = fixed ? forcedValue : '';
        }
      };
    }

    const selfieControl = makeSelect('borne_a_selfie', optionChoices);
    const selfie = adjustableOption(
      selfieControl, 'Borne à selfie (100 tirages et photos numériques)'
    );

    let originalGuestbook = form.querySelector('[name="livre_or_audio_video"]');
    if (originalGuestbook && originalGuestbook.type === 'hidden') {
      // La page photo avait un ancien champ fixé à « offert ».
      // Le remplacer par le choix optionnel lorsque la borne n'est pas choisie.
      originalGuestbook.remove();
      originalGuestbook = null;
      const oldNotice = form.querySelector('p.guestbook-offer');
      if (oldNotice) oldNotice.textContent = 'Livre d’or audio et vidéo en option, offert uniquement avec le pack DJ + Photographe + Borne à selfie.';
    }
    const guestbookControl = originalGuestbook || makeSelect('livre_or_audio_video', optionChoices);
    const guestbook = adjustableOption(guestbookControl, 'Livre d’or audio et vidéo', serviceField);

    const ceremony = makeSelect('sonorisation_ceremonie_vin_honneur', [
      ['Non précisé', 'À préciser plus tard'],
      ['Cérémonie', 'Cérémonie'],
      ['Vin d’honneur', 'Vin d’honneur'],
      ['Cérémonie et vin d’honneur', 'Cérémonie et vin d’honneur'],
      ['Non', 'Non']
    ]);
    const ceremonyField = field(ceremony, 'Sonorisation supplémentaire souhaitée', true);
    options.grid.append(ceremonyField);

    message.placeholder = 'Précisez le déroulement, vos envies musicales ou toute demande particulière…';
    const messageField = field(message, 'Votre projet', true);
    messageField.before(details.fieldset, options.fieldset);

    function sync() {
      const selected = classify(service.value, pageName);
      const hasService = !!service.value;

      eventTypeField.hidden = !!selected.event;
      eventType.disabled = !!selected.event;
      knownEvent.disabled = !selected.event;
      knownEvent.value = selected.event;

      options.fieldset.hidden = !hasService;
      options.fieldset.disabled = !hasService;

      selfie.update(
        selected.selfie ? 'Oui — déjà comprise dans la formule sélectionnée' : '',
        'Borne à selfie : comprise dans la formule sélectionnée.'
      );

      // Offre commerciale : DJ + Photographe + Borne à selfie seulement.
      // Le pack DJ + Photographe auquel le client ajoute la borne est également complet.
      const completePack = selected.pack && (selected.selfie || selfieControl.value === 'Oui');
      guestbook.update(
        completePack ? 'Inclus et offert' : selected.wantsGuestbook ? 'Oui — demandé avec la prestation (option non offerte)' : '',
        completePack
          ? 'Livre d’or audio et vidéo : OFFERT avec le pack DJ + Photographe + Borne à selfie.'
          : 'Livre d’or audio et vidéo : demandé avec la prestation sélectionnée (option non offerte).'
      );

      const wedding = hasService && (selected.event || eventType.value) === 'Mariage';
      ceremonyField.hidden = !wedding;
      ceremony.disabled = !wedding;
    }

    service.addEventListener('change', sync);
    selfieControl.addEventListener('change', sync);
    eventType.addEventListener('change', sync);
    form.addEventListener('reset', () => window.setTimeout(sync, 0));
    window.addEventListener('pageshow', sync);
    sync();
  }

  function init() {
    if (!document.body || document.getElementById('flf-smart-form-style')) return;
    const forms = document.querySelectorAll('form[action*="formspree.io/f/xoeagnag"]');
    if (!forms.length) return;

    const style = el('style');
    style.id = 'flf-smart-form-style';
    style.textContent = `
      body.flf-festival .flf-smart-form [hidden] { display: none !important; }
      body.flf-festival .flf-smart-form .flf-smart-group {
        box-sizing: border-box;
        width: 100%; min-width: 0;
        margin: 0 0 18px; padding: 14px;
        border: 1px solid var(--flf-gold-line, rgba(212,183,125,.34));
        border-radius: 12px;
        background: var(--flf-card-dark, #171615);
        color: var(--flf-ivory, #f5f0e6);
        text-align: left;
      }
      body.flf-festival .flf-smart-form .flf-smart-group legend {
        padding: 0 8px; margin: 0; font-size: 1.05rem;
        font-weight: 700; color: var(--flf-champagne-light, #ecd8b0);
      }
      body.flf-festival .flf-smart-form .flf-smart-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr));
        gap: 12px;
      }
      body.flf-festival .flf-smart-form .flf-smart-field {
        display: flex; flex-direction: column; gap: 6px;
        min-width: 0; text-align: left; margin: 0 0 14px;
      }
      body.flf-festival .flf-smart-form .flf-smart-grid .flf-smart-field {
        margin: 0;
      }
      body.flf-festival .flf-smart-form .flf-smart-wide,
      body.flf-festival .flf-smart-form .flf-smart-included {
        grid-column: 1 / -1;
      }
      body.flf-festival .flf-smart-form .flf-smart-field label {
        display: block; margin: 0; font-size: .9rem;
        line-height: 1.4; font-weight: 600;
        color: var(--flf-ivory, #f5f0e6);
      }
      body.flf-festival .flf-smart-form .flf-smart-field :is(input:not([type="hidden"]), select, textarea) {
        box-sizing: border-box; display: block; width: 100%;
        min-width: 0; max-width: 100%; margin: 0;
        font-size: max(16px, 1rem);
      }
      body.flf-festival .flf-smart-form input[type="time"] { color-scheme: dark; }
      body.flf-festival .flf-smart-form .flf-smart-hint {
        font-size: .84rem; line-height: 1.45; margin: 12px 0 0;
        color: var(--flf-warm-muted, #c9c3b9);
      }
      body.flf-festival .flf-smart-form .flf-smart-included {
        box-sizing: border-box; margin: 0; padding: 10px 12px;
        font-size: .9rem; line-height: 1.45;
        border: 1px solid var(--flf-champagne, #d4b77d);
        border-radius: 8px; color: var(--flf-champagne-light, #ecd8b0);
        background: #282219;
      }
      @media (max-width: 480px) {
        body.flf-festival .flf-smart-form .flf-smart-group { padding: 12px; }
        body.flf-festival .flf-smart-form .flf-smart-grid { grid-template-columns: minmax(0, 1fr); }
      }
    `;
    document.head.append(style);
    forms.forEach(enhance);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}());
