/* ==========================================================================
   Ju&Jum's — Scripts du site
   JavaScript natif, sans dépendance. Chaque module ne s'active que si les
   éléments concernés sont présents dans la page.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Réglages
     ------------------------------------------------------------------------ */
  const CONFIG = {
    // Le site ne dépose aucun cookie : le bandeau est donc inutile.
    // Passez à true si vous ajoutez un outil de mesure d'audience ou tout
    // autre traceur soumis à consentement (voir README, section « Cookies »).
    cookieBanner: false,
    cookieKey: 'consentement-cookies',
    cookieMaxAgeDays: 182, // la CNIL recommande de redemander le choix au bout de 6 mois
    // Réservations des ateliers : adresse du script Google Sheets (finit par /exec).
    // Si on la vide, les réservations arrivent par e-mail et les places se baissent à la main (voir README).
    reservationsUrl: 'https://script.google.com/macros/s/AKfycbzAtpLdY2HNwSjnaGFKqgW7WRbuwCeBWPZLvpySjZPu3Mrc87hlHJyfcKGrheGbOHQ7/exec',
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     1. En-tête : état au défilement + menu mobile
     ------------------------------------------------------------------------ */
  const header = $('[data-header]');
  const toggle = $('[data-nav-toggle]');
  const nav = $('[data-nav]');
  const desktop = window.matchMedia('(min-width: 60em)');

  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (header && toggle && nav) {
    const label = $('.nav-toggle__label', toggle);
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setNav = (open, { moveFocus = true } = {}) => {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Fermer' : 'Menu';
      document.body.classList.toggle('nav-open', open);
      if (!moveFocus) return;
      if (open) {
        const first = $('a', nav);
        if (first) window.setTimeout(() => first.focus(), 80);
      } else {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => setNav(!isOpen()));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) setNav(false);
    });

    // Fermer le menu quand on choisit un lien
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a') && isOpen()) setNav(false, { moveFocus: false });
    });

    // Garder le focus dans le menu ouvert (bouton + liens)
    header.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab' || !isOpen()) return;
      const focusables = [toggle, ...$$('a[href], button:not([disabled])', nav)];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Repasser en affichage bureau referme le menu
    const onBreakpoint = (event) => { if (event.matches && isOpen()) setNav(false, { moveFocus: false }); };
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
  }

  /* ------------------------------------------------------------------------
     2. Logo : s'affiche automatiquement dès que le fichier existe
     ------------------------------------------------------------------------ */
  $$('[data-brand]').forEach((brand) => {
    const img = $('.brand__logo', brand);
    if (!img || typeof img.decode !== 'function') return;
    img.decode()
      .then(() => brand.classList.add('has-logo'))
      .catch(() => { /* Pas de logo : le nom en texte reste affiché. */ });
  });

  /* ------------------------------------------------------------------------
     3. Images : fondu à l'arrivée, emplacement élégant si le fichier manque
     ------------------------------------------------------------------------ */
  const imagePath = (img) => {
    const src = img.getAttribute('src') || '';
    try { return decodeURI(src); } catch (e) { return src; }
  };

  const watchImage = (img) => {
    const frame = img.closest('.media');
    const loaded = () => frame.classList.add('is-loaded');
    const missing = () => {
      // Version légère absente (assets/images/web/) : on affiche la photo .jpg d'origine.
      const light = $('source', img.parentElement);
      if (light) { light.remove(); return; }
      frame.classList.add('is-missing');
      frame.setAttribute('data-missing', 'Visuel à venir — ' + imagePath(img));
    };
    img.addEventListener('load', loaded, { once: true });
    img.addEventListener('error', missing);
    if (img.complete) {
      if (img.naturalWidth > 0) loaded(); else missing();
    }
  };
  $$('.media img').forEach(watchImage);

  /* ------------------------------------------------------------------------
     4. Vidéo pleine largeur (accueil) : démarre dès l'arrivée sur la page et
        tourne en continu, sans bouton de pause. Emplacement si le fichier manque.
     ------------------------------------------------------------------------ */
  $$('[data-video]').forEach((section) => {
    const video = $('video', section);
    if (!video) return;
    const sources = $$('source', video); // version légère (AV1), puis version d'origine
    const source = sources[sources.length - 1];
    const path = (source || video).getAttribute('src') || '';
    // Seule exception : les visiteurs qui ont réduit les animations sur leur appareil
    // voient une image fixe de la vidéo.
    const still = reduceMotion.matches;

    const play = () => {
      if (still || !video.paused) return;
      video.muted = true; // indispensable pour que les navigateurs autorisent le démarrage automatique
      const attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(() => {});
    };
    const markLoaded = () => {
      if (section.classList.contains('is-missing')) return;
      section.classList.add('is-loaded');
      play();
    };
    const markMissing = () => {
      if (section.classList.contains('is-loaded')) return;
      if (video.hasAttribute('poster')) return; // l'image d'attente reste affichée
      section.classList.add('is-missing');
      section.setAttribute('data-missing', 'Vidéo à venir — ' + path);
    };

    if (still) { video.removeAttribute('autoplay'); video.pause(); }
    else play();

    if (video.readyState >= 2) markLoaded();
    else video.addEventListener('loadeddata', markLoaded, { once: true });
    if (source) source.addEventListener('error', markMissing, { once: true });
    video.addEventListener('error', markMissing, { once: true });
    // L'erreur a pu survenir avant le chargement du script : on revérifie.
    window.setTimeout(() => {
      if (video.readyState === 0 && video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) markMissing();
    }, 1500);

    // Le navigateur peut interrompre la vidéo (onglet en arrière-plan, retour en arrière…) : on la relance.
    video.addEventListener('pause', () => { if (!document.hidden) window.setTimeout(play, 150); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
    window.addEventListener('pageshow', play);
    // Démarrage automatique refusé (mode économie d'énergie d'un téléphone…) : départ au premier geste.
    ['pointerdown', 'touchend', 'keydown', 'scroll'].forEach((type) => window.addEventListener(type, play, { passive: true }));
  });

  /* ------------------------------------------------------------------------
     5. Apparition au défilement
     ------------------------------------------------------------------------ */
  const revealables = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    revealables.forEach((el) => observer.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     6. Ateliers (page Atelier) : places restantes et réservation
     Chaque carte [data-atelier] affiche ses places. « Réserver » ouvre une
     fenêtre avec le formulaire, puis une autre pour remercier. À 0 place, la
     carte s'assombrit et le bouton ne fonctionne plus.
     Où partent les réservations :
       - CONFIG.reservationsUrl rempli : dans le tableau Google Sheets, qui
         compte les places pour tous les visiteurs (voir README) ;
       - sinon : par e-mail (data-endpoint du formulaire). Les places baissent
         alors seulement dans la page ouverte : corrigez data-places à la main.
     ------------------------------------------------------------------------ */
  const emailError = (v) => {
    if (!v.trim()) return 'Indiquez votre adresse e-mail pour que je puisse vous répondre.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Cette adresse e-mail semble incomplète (exemple : prenom@domaine.fr).';
  };
  const phoneError = (v) => {
    const digits = v.replace(/\D/g, '');
    return /^[+\d][\d\s.\-()]*$/.test(v.trim()) && digits.length >= 9 && digits.length <= 15
      ? '' : 'Ce numéro de téléphone ne semble pas valide (exemple : 06 12 34 56 78).';
  };

  // Fenêtres (<dialog>) : fermeture par la croix, le bouton « Fermer » ou un clic à côté
  // (la touche Échap est gérée par le navigateur). Sert aux ateliers et aux fiches des créations.
  const closeOnRequest = (dialog) => {
    let pressed = null; // où le clic a commencé : sélectionner du texte et relâcher à côté ne ferme pas la fenêtre
    dialog.addEventListener('pointerdown', (event) => { pressed = event.target; });
    dialog.addEventListener('click', (event) => {
      if ((event.target === dialog && pressed === dialog) || event.target.closest('[data-fermer]')) dialog.close();
    });
  };

  const bookingDialog = $('[data-reservation]');
  if (bookingDialog) {
    const thanksDialog = $('[data-merci]');
    const form = $('form', bookingDialog);
    const fields = form.elements;
    const submit = $('[type="submit"]', form);
    const submitLabel = submit.textContent;
    const alertBox = $('[data-reservation-alerte]', form);
    const steps = $$('[data-pas]', form);
    const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    // Une référence par réservation : un formulaire renvoyé deux fois ne compte qu'une fois
    const newReference = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    let reference = newReference();
    let current = null;

    const ateliers = $$('[data-atelier]').map((card) => ({
      card,
      name: card.dataset.atelier,
      title: $('.creation__title', card).textContent,
      date: $('.atelier-card__date', card).textContent,
      price: Number(card.dataset.prix),
      left: Number(card.dataset.places),
      past: card.dataset.date <= today,
    }));

    // Avec le tableau, la carte garde « 6 places maximum » tant qu'il n'a pas répondu : jamais de faux nombre
    let placesKnown = !CONFIG.reservationsUrl;

    const showPlaces = (a) => {
      const closed = a.past || a.left <= 0;
      const badge = $('[data-places-restantes]', a.card);
      const message = $('[data-complet]', a.card);
      if (placesKnown) badge.textContent = `${plural(a.left, 'place')} ${a.left > 1 ? 'disponibles' : 'disponible'}`;
      badge.hidden = closed;
      message.textContent = a.past ? 'Atelier terminé' : 'Plus de place disponible';
      message.hidden = !closed;
      $('[data-reserver]', a.card).disabled = closed;
      a.card.classList.toggle('is-closed', closed);
    };

    // Les ateliers à venir sont aussi décrits pour Google, qui peut montrer leurs dates dans ses résultats.
    // Tout vient des cartes : rien à modifier ici quand le programme change.
    const eventsData = document.createElement('script');
    eventsData.type = 'application/ld+json';
    document.head.appendChild(eventsData);
    const pageUrl = $('link[rel="canonical"]').href;
    const siteUrl = new URL('/', pageUrl).href;
    const describeEvents = () => {
      const at = (card, time) => card.dataset.date + (time ? `T${time}:00` : '');
      eventsData.textContent = JSON.stringify(ateliers.filter((a) => !a.past).map((a) => ({
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: `Cours de pâtisserie : ${a.title}`,
        description: `${$('.creation__meta', a.card).textContent.trim()}. Vous apprenez à faire : ${$$('.creation__layers li', a.card).map((li) => li.textContent.trim()).join(', ')}.`,
        startDate: at(a.card, a.card.dataset.debut),
        endDate: at(a.card, a.card.dataset.fin),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        image: new URL($('img', a.card).getAttribute('src'), pageUrl).href,
        location: {
          '@type': 'Place',
          name: "Atelier Ju&Jum's",
          address: { '@type': 'PostalAddress', streetAddress: '175 rue du Pujoou', postalCode: '09160', addressLocality: 'Betchat', addressRegion: 'Ariège', addressCountry: 'FR' },
        },
        organizer: { '@type': 'Organization', name: "Ju&Jum's", url: siteUrl },
        offers: {
          '@type': 'Offer',
          url: `${pageUrl}#${a.card.id}`,
          price: a.price,
          priceCurrency: 'EUR',
          availability: `https://schema.org/${a.left > 0 ? 'InStock' : 'SoldOut'}`,
        },
      })));
    };

    const setPlaces = (wanted) => {
      const places = Math.max(1, Math.min(wanted, current.left));
      fields.places.value = String(places);
      steps.forEach((button) => {
        const atLimit = button.dataset.pas === '1' ? places >= current.left : places <= 1;
        button.setAttribute('aria-disabled', String(atLimit)); // pas « disabled » : le clavier perdrait sa position
      });
      $('[data-reservation-total]', form).textContent = `${plural(places, 'place')} : ${places * current.price} €`;
    };

    const showAlert = (text) => {
      alertBox.textContent = text;
      alertBox.hidden = !text;
      if (text && !bookingDialog.open) bookingDialog.showModal(); // fenêtre fermée pendant l'envoi : il faut voir le message
    };

    const rules = {
      nom: (v) => (v.trim() ? '' : 'Indiquez votre nom.'),
      prenom: (v) => (v.trim() ? '' : 'Indiquez votre prénom.'),
      email: (v) => (v.trim() ? emailError(v) : 'Indiquez votre adresse e-mail.'),
      telephone: (v) => (v.trim() ? phoneError(v) : 'Indiquez votre numéro de téléphone.'),
    };
    const setError = (name, message) => {
      $(`#reservation-${name}-error`, form).textContent = message;
      fields[name].closest('.field').classList.toggle('has-error', Boolean(message));
      if (message) fields[name].setAttribute('aria-invalid', 'true'); else fields[name].removeAttribute('aria-invalid');
      return message;
    };
    const validate = (name) => setError(name, rules[name](fields[name].value));

    Object.keys(rules).forEach((name) => {
      fields[name].addEventListener('input', () => { if (fields[name].getAttribute('aria-invalid')) validate(name); });
    });
    steps.forEach((button) => {
      button.addEventListener('click', () => setPlaces(Number(fields.places.value) + Number(button.dataset.pas)));
    });

    ateliers.forEach((a) => {
      showPlaces(a);
      $('[data-reserver]', a.card).addEventListener('click', () => {
        if (submit.disabled) { bookingDialog.showModal(); return; } // un envoi est déjà en cours
        current = a;
        $('[data-reservation-atelier]', bookingDialog).textContent = a.title;
        $('[data-reservation-date]', bookingDialog).textContent = a.date;
        Object.keys(rules).forEach((name) => setError(name, ''));
        showAlert('');
        setPlaces(1);
        bookingDialog.showModal();
      });
    });

    describeEvents();

    [bookingDialog, thanksDialog].forEach(closeOnRequest);

    // Places déjà prises, d'après le tableau. S'il ne répond pas, la page reste utilisable :
    // les places sont de toute façon vérifiées au moment de l'envoi.
    if (CONFIG.reservationsUrl) {
      fetch(CONFIG.reservationsUrl, { cache: 'no-store' })
        .then((response) => response.json())
        .then((result) => {
          if (!result.ok) return;
          placesKnown = true;
          ateliers.forEach((a) => {
            a.left = Math.max(0, Math.min(a.left, result.max - (result.prises[a.name] || 0)));
            showPlaces(a);
          });
          describeEvents();
        })
        .catch(() => {});
    }

    // Envoie la réservation et renvoie le nombre de places qui restent, avec full = true si elle est refusée
    const send = async (a, places) => {
      const person = Object.fromEntries(Object.keys(rules).map((name) => [name, fields[name].value.trim()]));
      if (CONFIG.reservationsUrl) {
        // Pas d'en-tête Content-Type : Google refuserait la vérification préalable envoyée par le navigateur
        const response = await fetch(CONFIG.reservationsUrl, {
          method: 'POST',
          body: JSON.stringify({ reference, atelier: a.name, places, ...person }),
        });
        const result = await response.json();
        if (!result.ok && result.raison !== 'complet') throw new Error('Réservation refusée');
        return { left: Math.min(result.ok ? a.left - places : a.left, result.reste), full: !result.ok };
      }
      const data = new FormData(form);
      data.delete('website');
      data.set('atelier', a.name);
      const response = await fetch(form.dataset.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(`HTTP ${response.status}`);
      return { left: a.left - places, full: false };
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (fields.website.value) return; // anti-spam : un robot remplit le champ invisible
      const invalid = Object.keys(rules).filter((name) => validate(name));
      if (invalid.length) { fields[invalid[0]].focus(); return; }

      const a = current;
      const places = Number(fields.places.value);
      showAlert('');
      submit.disabled = true;
      submit.textContent = 'Envoi en cours…';
      try {
        const { left, full } = await send(a, places);
        a.left = left;
        placesKnown = true;
        showPlaces(a);
        if (full) {
          setPlaces(places);
          if (!left) showAlert('Il n\'y a plus de place disponible pour cet atelier.');
          else showAlert(left === 1 ? 'Il ne reste qu\'une place pour cet atelier.' : `Il ne reste que ${left} places pour cet atelier.`);
          return;
        }
        form.reset();
        reference = newReference();
        bookingDialog.close();
        $('[data-merci-detail]', thanksDialog).textContent = `${plural(places, 'place')} pour l'atelier «\u00a0${a.title}\u00a0», ${a.date.charAt(0).toLowerCase()}${a.date.slice(1)}.`;
        thanksDialog.showModal();
      } catch (error) {
        showAlert('Votre réservation n\'a pas pu être envoyée. Réessayez dans un instant, ou appelez-moi au 06 71 60 67 07.');
      } finally {
        submit.disabled = false;
        submit.textContent = submitLabel;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Formulaire de contact
     Branchement : renseignez l'URL de votre service d'envoi dans l'attribut
     data-endpoint du formulaire (Formspree, Web3Forms, Getform, script PHP…).
     Tant qu'il est vide, le formulaire fonctionne en mode démonstration.
     ------------------------------------------------------------------------ */
  const form = $('[data-contact-form]');
  if (form) {
    const fields = form.elements;
    const summary = $('[data-form-alert]', form);
    const statusBox = $('[data-form-status]');
    const submit = $('[type="submit"]', form);
    const submitLabel = submit ? submit.textContent : '';
    let submittedOnce = false;

    // Pré-remplissage depuis l'URL : contact.html?creation=Framboise%20et%20pistache ou ?type=atelier
    const params = new URLSearchParams(window.location.search);
    const wantedCreation = params.get('creation');
    const wantedType = params.get('type');
    if (wantedCreation && fields.creation) {
      fields.creation.value = wantedCreation.slice(0, 80);
      if (fields.type && !wantedType) fields.type.value = 'commande';
    }
    if (wantedType && fields.type && $(`option[value="${CSS.escape(wantedType)}"]`, fields.type)) {
      fields.type.value = wantedType;
    }

    // Date minimale : aujourd'hui + N jours (attribut data-min-days)
    const dateField = fields.date;
    let minDate = null;
    if (dateField) {
      const days = parseInt(dateField.dataset.minDays || '3', 10);
      minDate = new Date();
      minDate.setHours(0, 0, 0, 0);
      minDate.setDate(minDate.getDate() + days);
      const pad = (n) => String(n).padStart(2, '0');
      dateField.min = `${minDate.getFullYear()}-${pad(minDate.getMonth() + 1)}-${pad(minDate.getDate())}`;
    }
    const formatDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

    const rules = {
      nom: (v) => (v.trim().length < 2 ? 'Indiquez votre prénom et votre nom.' : ''),
      email: emailError,
      telephone: (v) => (v.trim() ? phoneError(v) : ''),
      type: (v) => (v ? '' : 'Choisissez le type de demande.'),
      date: (v) => {
        if (!v) return '';
        const chosen = new Date(`${v}T00:00:00`);
        if (Number.isNaN(chosen.getTime())) return 'Cette date n\'est pas valide.';
        return minDate && chosen < minDate ? `Choisissez une date à partir du ${formatDate(minDate)}. Pour une urgence, appelez-moi.` : '';
      },
      parts: (v) => {
        if (!v) return '';
        const n = Number(v);
        return Number.isInteger(n) && n >= 2 && n <= 300 ? '' : 'Indiquez un nombre de parts entre 2 et 300.';
      },
      message: (v) => {
        const len = v.trim().length;
        if (!len) return 'Décrivez votre projet en quelques mots.';
        return len < 20 ? 'Votre message est un peu court : précisez l\'occasion, les parfums ou le thème souhaités.' : '';
      },
      consentement: (_, el) => (el.checked ? '' : 'Votre accord est nécessaire pour que je puisse traiter votre demande.'),
    };

    const errorBox = (name) => $(`#${name}-error`, form);

    const validateField = (name) => {
      const el = fields[name];
      if (!el || !rules[name]) return '';
      const message = rules[name](el.value || '', el);
      const wrapper = el.closest('.field, .check');
      const box = errorBox(name);
      if (box) box.textContent = message;
      if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
      if (message) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      return message;
    };

    // Validation en direct, après un premier passage dans le champ
    Object.keys(rules).forEach((name) => {
      const el = fields[name];
      if (!el) return;
      const eventName = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur';
      el.addEventListener(eventName, () => { if (submittedOnce || el.value) validateField(name); });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(name); });
    });

    const showSummary = (errors) => {
      if (!summary) return;
      if (!errors.length) { summary.hidden = true; summary.innerHTML = ''; return; }
      const items = errors.map(({ name, message }) => `<li><a href="#${name}">${message}</a></li>`).join('');
      summary.innerHTML = `<p class="form-alert__title">${errors.length > 1 ? `${errors.length} points sont à corriger` : 'Un point est à corriger'} :</p><ul>${items}</ul>`;
      summary.hidden = false;
      summary.focus();
    };

    if (summary) {
      summary.addEventListener('click', (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        event.preventDefault();
        const target = fields[link.getAttribute('href').slice(1)];
        if (target) target.focus();
      });
    }

    const showStatus = (type, title, text) => {
      if (!statusBox) return;
      statusBox.className = `form-status form-status--${type}`;
      statusBox.innerHTML = `<p class="form-status__title">${title}</p><p>${text}</p>`;
      statusBox.hidden = false;
      statusBox.focus();
    };

    const setBusy = (busy) => {
      if (!submit) return;
      submit.disabled = busy;
      submit.setAttribute('aria-busy', String(busy));
      submit.textContent = busy ? 'Envoi en cours…' : submitLabel;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      submittedOnce = true;
      if (statusBox) statusBox.hidden = true;

      // Anti-spam : un robot remplit le champ invisible
      if (fields.website && fields.website.value) { form.reset(); return; }

      const errors = Object.keys(rules)
        .map((name) => ({ name, message: validateField(name) }))
        .filter((e) => e.message);
      showSummary(errors);
      if (errors.length) return;

      const endpoint = (form.dataset.endpoint || '').trim();
      const data = new FormData(form);
      data.delete('website');
      setBusy(true);

      try {
        if (endpoint) {
          const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          // Web3Forms répond en JSON : { success: true | false, … }
          const result = await response.json().catch(() => ({}));
          if (!response.ok || result.success === false) throw new Error(`HTTP ${response.status}`);
          showStatus('success', 'Merci, votre demande est bien partie !', 'Je vous réponds sous 48 h ouvrées avec une proposition. Pensez à vérifier vos courriers indésirables.');
        } else {
          await new Promise((resolve) => window.setTimeout(resolve, 600));
          console.info('[Formulaire de contact] Mode démonstration — aucune donnée envoyée. Contenu :', Object.fromEntries(data.entries()));
          showStatus('success', 'Formulaire validé (mode démonstration)', 'Le formulaire n\'est pas encore relié à un service d\'envoi : aucun message n\'a été transmis. Voir le README pour le brancher.');
        }
        form.reset();
        submittedOnce = false;
        $$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));
        $$('.has-error', form).forEach((el) => el.classList.remove('has-error'));
      } catch (error) {
        showStatus('error', 'Le message n\'a pas pu être envoyé', 'Un problème technique est survenu. Réessayez dans un instant, ou contactez-moi directement par téléphone ou par e-mail.');
      } finally {
        setBusy(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Bandeau cookies (inactif tant que CONFIG.cookieBanner vaut false)
     Écoutez l'événement « cookies:accepted » pour charger vos outils :
       document.addEventListener('cookies:accepted', () => { ... });
     ------------------------------------------------------------------------ */
  if (CONFIG.cookieBanner) {
    const read = () => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(CONFIG.cookieKey) || 'null');
        if (!saved) return null;
        const ageDays = (Date.now() - saved.date) / 86400000;
        return ageDays > CONFIG.cookieMaxAgeDays ? null : saved.value;
      } catch (e) { return null; }
    };
    const save = (value) => {
      try { window.localStorage.setItem(CONFIG.cookieKey, JSON.stringify({ value, date: Date.now() })); } catch (e) { /* stockage indisponible */ }
    };

    let banner = null;
    const close = () => { if (banner) { banner.remove(); banner = null; } };
    const choose = (value) => {
      save(value);
      close();
      if (value === 'accepted') document.dispatchEvent(new CustomEvent('cookies:accepted'));
    };
    const open = () => {
      if (banner) return;
      banner = document.createElement('section');
      banner.className = 'cookie-banner';
      banner.setAttribute('aria-label', 'Gestion des cookies');
      banner.innerHTML = `
        <h2 class="cookie-banner__title">Un mot sur les cookies</h2>
        <p>J'utilise des cookies de mesure d'audience pour comprendre comment le site est consulté. Vous pouvez les accepter ou les refuser ; votre choix est modifiable à tout moment. <a href="confidentialite.html#cookies">En savoir plus</a></p>
        <div class="cookie-banner__actions">
          <button type="button" class="btn btn--ghost btn--small" data-choice="refused">Refuser</button>
          <button type="button" class="btn btn--small" data-choice="accepted">Accepter</button>
        </div>`;
      banner.addEventListener('click', (event) => {
        const button = event.target.closest('[data-choice]');
        if (button) choose(button.dataset.choice);
      });
      document.body.appendChild(banner);
    };

    $$('[data-cookie-manage]').forEach((item) => {
      item.hidden = false;
      const button = $('button', item);
      if (button) button.addEventListener('click', open);
    });

    const previous = read();
    if (previous === 'accepted') document.dispatchEvent(new CustomEvent('cookies:accepted'));
    if (!previous) open();
  }

  /* ------------------------------------------------------------------------
     9. Avis clients (accueil) : carrousel à faire glisser sur mobile
     Les repères suivent la carte affichée ; la zone n'est atteignable au
     clavier (flèches gauche/droite) que lorsqu'elle défile réellement.
     ------------------------------------------------------------------------ */
  const reviewTrack = $('[data-reviews-track]');
  if (reviewTrack) {
    const reviewItems = $$('.review', reviewTrack);
    const dotsRoot = $('[data-reviews-dots]');
    const dots = dotsRoot ? $$('span', dotsRoot) : [];
    const updateReviews = () => {
      const scrollable = reviewTrack.scrollWidth > reviewTrack.clientWidth + 1;
      if (scrollable) reviewTrack.setAttribute('tabindex', '0');
      else reviewTrack.removeAttribute('tabindex');

      const atEnd = reviewTrack.scrollLeft + reviewTrack.clientWidth >= reviewTrack.scrollWidth - 2;
      let active = 0;
      if (atEnd) {
        active = reviewItems.length - 1;
      } else {
        let best = Infinity;
        reviewItems.forEach((item, i) => {
          const gap = Math.abs(item.offsetLeft - reviewTrack.scrollLeft);
          if (gap < best) { best = gap; active = i; }
        });
      }
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === active));
    };
    let reviewFrame = 0;
    const scheduleReviews = () => {
      cancelAnimationFrame(reviewFrame);
      reviewFrame = requestAnimationFrame(updateReviews);
    };
    reviewTrack.addEventListener('scroll', scheduleReviews, { passive: true });
    window.addEventListener('resize', scheduleReviews);
    updateReviews();

    // Avis longs : texte coupé à 6 lignes, avec un bouton pour lire la suite sur place
    $$('.review__quote p', reviewTrack).forEach((text, i) => {
      text.id = text.id || `avis-texte-${i + 1}`;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'review__toggle';
      button.setAttribute('aria-controls', text.id);
      let open = false;
      const render = () => {
        text.classList.toggle('is-clamped', !open);
        button.textContent = open ? 'Réduire' : 'Lire la suite';
        button.setAttribute('aria-expanded', String(open));
        button.hidden = !open && text.scrollHeight <= text.clientHeight + 2;
      };
      button.addEventListener('click', () => { open = !open; render(); });
      text.after(button);
      render();
      window.addEventListener('resize', render);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
    });
  }

  /* ------------------------------------------------------------------------
     10. Comparateur « entier / à la coupe » (accueil, section 3)
     Le curseur invisible pilote --pos. À la première apparition, la poignée
     fait un petit aller-retour pour montrer qu'on peut la faire glisser
     (sauf si l'animation est réduite ou si le visiteur l'a déjà touchée).
     ------------------------------------------------------------------------ */
  $$('[data-compare]').forEach((box) => {
    const range = $('[data-compare-range]', box);
    if (!range) return;
    let touched = false;
    const rest = Number(range.value);   // position de repos : 50 par défaut, réglable avec value="…"
    const setPos = (value) => box.style.setProperty('--pos', value + '%');
    range.addEventListener('input', () => { touched = true; setPos(range.value); });
    ['pointerdown', 'keydown'].forEach((type) => range.addEventListener(type, () => { touched = true; }));
    setPos(range.value);

    if (!('IntersectionObserver' in window) || reduceMotion.matches) return;
    const hint = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      hint.disconnect();
      setTimeout(() => {
        const start = performance.now();
        const duration = 1800;
        const step = (now) => {
          if (touched) return;
          const t = Math.min((now - start) / duration, 1);
          const eased = (1 - Math.cos(Math.PI * 2 * t)) / 2;   // 0 → 1 → 0, en douceur
          setPos(rest - 18 * eased);
          if (t < 1) requestAnimationFrame(step);
          else setPos(range.value);
        };
        requestAnimationFrame(step);
      }, 700);
    }, { threshold: 0.6 });
    hint.observe(box);
  });

  /* ------------------------------------------------------------------------
     11. Mes créations sur téléphone : 3 par ligne, photo et nom seulement
     Toucher une création ouvre sa fiche complète (texte, composition, devis)
     dans une fenêtre. Tout vient de la carte : rien à modifier ici quand une
     création change.
     ------------------------------------------------------------------------ */
  const sheet = $('[data-fiche]');
  if (sheet) {
    const phone = window.matchMedia('(max-width: 39.99em)'); // même limite que dans style.css
    const content = $('[data-fiche-contenu]', sheet);

    const openSheet = (card) => {
      const copy = card.cloneNode(true);
      const title = $('.creation__title', copy);
      copy.removeAttribute('id');
      copy.classList.remove('reveal');
      $('.creation__ouvrir', copy).remove();
      $$('source', copy).forEach((source) => { source.sizes = '112vw'; }); // photo en grand
      title.tabIndex = -1;
      content.replaceChildren(copy);
      $$('img', copy).forEach((img) => { img.loading = 'eager'; watchImage(img); });
      sheet.setAttribute('aria-label', title.textContent);
      sheet.showModal();
      title.focus({ preventScroll: true });
      content.scrollTop = 0;
    };

    $$('.creations-grid .creation').forEach((card) => {
      const button = document.createElement('button'); // visible sur téléphone seulement (style.css)
      button.type = 'button';
      button.className = 'creation__ouvrir';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-label', `Voir la fiche : ${$('.creation__title', card).textContent}`);
      button.addEventListener('click', () => openSheet(card));
      card.prepend(button);
    });

    closeOnRequest(sheet);
    phone.addEventListener('change', () => { if (!phone.matches && sheet.open) sheet.close(); });

    // Lien direct vers une création (accueil) : sur téléphone, sa fiche s'ouvre à l'arrivée
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (phone.matches && target && target.matches('.creation')) {
      openSheet(target);
      sheet.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search), { once: true });
    }
  }

  /* ------------------------------------------------------------------------
     12. Allergènes (Mes créations) : sur téléphone, un bouton « + » déroule
     la liste. Un lien direct vers la section (page Contact) l'ouvre d'office.
     ------------------------------------------------------------------------ */
  const unfoldButton = $('[data-deplier]');
  if (unfoldButton) {
    const setUnfolded = (open) => unfoldButton.setAttribute('aria-expanded', String(open));
    const followLink = () => { if (location.hash === `#${unfoldButton.closest('section').id}`) setUnfolded(true); };
    unfoldButton.addEventListener('click', () => setUnfolded(unfoldButton.getAttribute('aria-expanded') !== 'true'));
    window.addEventListener('hashchange', followLink);
    followLink();
  }
})();
