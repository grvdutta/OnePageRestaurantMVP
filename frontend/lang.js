// ============================================================
// LA BELLA CUCINA – lang.js
// Internationalisation (i18n) engine
// Supports: English (en) | Italian (it)
// Add more languages by adding a new key to `translations`.
// ============================================================

// ── 1. TRANSLATION STRINGS ─────────────────────────────────
// Every piece of visible UI text lives here.
// Keys labelled with their location in the page for easy editing.
window.translations = {

    en: {
        // ── Navigation ──
        navHome: "Home",
        navMenu: "Menu",
        navAbout: "About",
        navContact: "Contact",

        // ── Hero ──
        heroEyebrow: "Est. 1987 · Milan",
        heroTagline: "Where every dish tells a story of passion, tradition & craft.",
        heroCta1: "View Menu",
        heroCta2: "Our Story",
        scrollText: "Scroll",

        // ── About ──
        aboutLabel: "Our Story",
        aboutTitle: "A Legacy Rooted in Italian Tradition",
        aboutText1: "Born in the sun-drenched hills of Tuscany, La Bella Cucina was founded in 1987 by Chef Marco Rossi with a singular mission — to bring the soul of Italian cooking to every table. We source only the freshest seasonal produce, rare truffles, and sustainable seafood.",
        aboutText2: "Each plate is a hand-crafted expression of love and mastery, developed over decades of culinary artistry. Whether you're celebrating a milestone or simply craving an extraordinary evening, our team is honored to be part of your story.",
        aboutBadgeLabel: "Years of Excellence",
        stat1Label: "Signature Dishes",
        stat2Label: "Award Wins",
        stat3Label: "Happy Guests",

        // ── Featured Dishes (homepage) ──
        dishesLabel: "Chef's Selection",
        dishesTitle: "Signature Dishes",
        dishesSubtitle: "Timeless recipes elevated with the finest ingredients and modern artistry.",
        dishesCtaText: "Explore Full Menu",

        // ── Gallery ──
        galleryLabel: "Visual Feast",
        galleryTitle: "Our Signature Dishes",
        gallerySubtitle: "A glimpse into the artistry on every plate.",

        // ── Contact Info Cards ──
        contactLabel: "Find Us",
        contactTitle: "Visit & Connect",
        contactCard1Title: "Address",
        contactCard2Title: "Reservations",
        contactCard2Sub: "Call or WhatsApp",
        contactCard3Title: "Email Us",
        contactCard3Sub: "We reply within 24 hrs",
        contactCard4Title: "Opening Hours",
        hoursWeekday: "Mon – Fri: 12:00 – 15:00 & 18:00 – 23:00",
        hoursWeekend: "Sat – Sun: 12:00 – 23:30",

        // ── Contact Form ──
        formLabel: "Send a Message",
        formTitle: "Make a Reservation or Enquiry",
        labelName: "Full Name",
        labelEmail: "Email Address",
        labelPhone: "Phone Number",
        labelMsg: "Message",
        phName: "e.g. Marco Rossi",
        phEmail: "you@example.com",
        phPhone: "+39 02 1234 5678",
        phMsg: "I would like to book a table for 4 on Saturday evening...",
        formSubmit: "Send Message",
        successTitle: "Thank you!",
        successMsg: "Your message has been received. We'll be in touch within 24 hours.",

        // ── Footer ──
        footerTagline: "Authentic Italian cuisine since 1987.",
        footerHome: "Home",
        footerMenu: "Menu",
        footerAbout: "About",
        footerContact: "Contact",
        copyright: "All rights reserved. Crafted with ♥ in Milan.",

        // ── Menu Page ──
        menuEyebrow: "La Bella Cucina",
        menuTitle: "Our Menu",
        menuSub: "Handcrafted with the finest seasonal ingredients, every dish is a celebration of Italian tradition.",
        filterAll: "All",
        filterCat1: "Starters",
        filterCat2: "Pasta & Risotto",
        filterCat3: "Main Courses",
        filterCat4: "Desserts",
        backLink: "Back to Home",

        // ── Form Validation Errors ──
        errName: "Please enter your full name.",
        errEmailRequired: "Please enter your email address.",
        errEmailInvalid: "Please enter a valid email (e.g. you@example.com).",
        errMsg: "Please enter a message.",

        // ── Lang Toggle Aria ──
        langToggleLabel: "Switch to Italian"
    },

    it: {
        // ── Navigation ──
        navHome: "Home",
        navMenu: "Menu",
        navAbout: "Chi Siamo",
        navContact: "Contatti",

        // ── Hero ──
        heroEyebrow: "Dal 1987 · Milano",
        heroTagline: "Dove ogni piatto racconta una storia di passione, tradizione e maestria.",
        heroCta1: "Vedi il Menu",
        heroCta2: "La Nostra Storia",
        scrollText: "Scorri",

        // ── About ──
        aboutLabel: "La Nostra Storia",
        aboutTitle: "Un'Eredità Radicata nella Tradizione Italiana",
        aboutText1: "Nata tra le colline assolate della Toscana, La Bella Cucina fu fondata nel 1987 dallo Chef Marco Rossi con un'unica missione: portare l'anima della cucina italiana su ogni tavola. Utilizziamo solo i prodotti stagionali più freschi, tartufi rari e frutti di mare sostenibili.",
        aboutText2: "Ogni piatto è un'espressione artigianale di amore e maestria, sviluppata nel corso di decenni di arte culinaria. Che tu stia festeggiando un traguardo o desiderando una serata straordinaria, il nostro team è onorato di far parte della tua storia.",
        aboutBadgeLabel: "Anni di Eccellenza",
        stat1Label: "Piatti Signature",
        stat2Label: "Premi Vinti",
        stat3Label: "Ospiti Soddisfatti",

        // ── Featured Dishes ──
        dishesLabel: "Selezione dello Chef",
        dishesTitle: "Piatti Signature",
        dishesSubtitle: "Ricette senza tempo, elevate con gli ingredienti più pregiati e l'artigianalità moderna.",
        dishesCtaText: "Esplora il Menu Completo",

        // ── Gallery ──
        galleryLabel: "Un Banchetto Visivo",
        galleryTitle: "I Nostri Piatti Signature",
        gallerySubtitle: "Uno sguardo all'arte presente in ogni piatto.",

        // ── Contact Info Cards ──
        contactLabel: "Trovaci",
        contactTitle: "Visita e Connettiti",
        contactCard1Title: "Indirizzo",
        contactCard2Title: "Prenotazioni",
        contactCard2Sub: "Chiama o WhatsApp",
        contactCard3Title: "Scrivici",
        contactCard3Sub: "Risponderemo entro 24 ore",
        contactCard4Title: "Orari di Apertura",
        hoursWeekday: "Lun – Ven: 12:00 – 15:00 e 18:00 – 23:00",
        hoursWeekend: "Sab – Dom: 12:00 – 23:30",

        // ── Contact Form ──
        formLabel: "Invia un Messaggio",
        formTitle: "Prenota o Invia una Richiesta",
        labelName: "Nome Completo",
        labelEmail: "Indirizzo Email",
        labelPhone: "Numero di Telefono",
        labelMsg: "Messaggio",
        phName: "es. Marco Rossi",
        phEmail: "tu@esempio.com",
        phPhone: "+39 02 1234 5678",
        phMsg: "Vorrei prenotare un tavolo per 4 persone sabato sera...",
        formSubmit: "Invia Messaggio",
        successTitle: "Grazie!",
        successMsg: "Il tuo messaggio è stato ricevuto. Ti risponderemo entro 24 ore.",

        // ── Footer ──
        footerTagline: "Cucina italiana autentica dal 1987.",
        footerHome: "Home",
        footerMenu: "Menu",
        footerAbout: "Chi Siamo",
        footerContact: "Contatti",
        copyright: "Tutti i diritti riservati. Fatto con ♥ a Milano.",

        // ── Menu Page ──
        menuEyebrow: "La Bella Cucina",
        menuTitle: "Il Nostro Menu",
        menuSub: "Preparato con i migliori ingredienti stagionali, ogni piatto è una celebrazione della tradizione italiana.",
        filterAll: "Tutti",
        filterCat1: "Antipasti",
        filterCat2: "Pasta & Risotti",
        filterCat3: "Secondi Piatti",
        filterCat4: "Dolci",
        backLink: "Torna alla Home",

        // ── Form Validation Errors ──
        errName: "Inserisci il tuo nome completo.",
        errEmailRequired: "Inserisci il tuo indirizzo email.",
        errEmailInvalid: "Inserisci un'email valida (es. tu@esempio.com).",
        errMsg: "Inserisci un messaggio.",

        // ── Lang Toggle Aria ──
        langToggleLabel: "Passa all'inglese"
    }
};


// ── 2. LANGUAGE ENGINE ─────────────────────────────────────

/** Returns the active language code ('en' or 'it'). */
window.currentLang = localStorage.getItem('lbc-lang') || 'en';

/**
 * Shorthand accessor: t('key') → translated string in current language.
 * Falls back to English if key is missing in the selected language.
 */
window.t = function (key) {
    const lang = window.currentLang;
    return (window.translations[lang] && window.translations[lang][key])
        || window.translations['en'][key]
        || key;
};


// ── 3. SET LANGUAGE ────────────────────────────────────────

/**
 * Applies the selected language to every data-i18n element on the page,
 * updates placeholders, re-renders the menu (if on menu.html),
 * and updates the toggle button label.
 *
 * @param {string} lang - Language code: 'en' or 'it'
 */
window.setLanguage = function (lang) {
    window.currentLang = lang;
    localStorage.setItem('lbc-lang', lang); // Persist across pages

    // Update <html lang=""> attribute for accessibility
    document.documentElement.lang = lang;

    // -- Apply text content to all [data-i18n] elements --
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const value = window.t(key);
        el.textContent = value;
    });

    // -- Apply placeholder to inputs/textareas with [data-i18n-ph] --
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.placeholder = window.t(el.dataset.i18nPh);
    });

    // -- Update the language toggle button --
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        const isEn = lang === 'en';
        // Display the FLAG of the OTHER language (what you'll switch TO)
        toggle.textContent = isEn ? '🇮🇹 IT' : '🇬🇧 EN';
        toggle.setAttribute('aria-label', window.t('langToggleLabel'));
        toggle.dataset.nextLang = isEn ? 'it' : 'en';
    }

    // -- Re-render dynamic menu cards with new language (menu.html only) --
    if (typeof window.renderMenu === 'function') {
        // Find the currently active filter button
        const activeBtn = document.querySelector('.filter-btn.active');
        const activeFilter = activeBtn ? activeBtn.dataset.filter : 'All';
        window.renderMenu(activeFilter);
    }
};


// ── 4. LANGUAGE TOGGLE BUTTON WIRING ───────────────────────
// Runs after DOM is ready; attaches click → setLanguage()
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const next = toggle.dataset.nextLang || 'it';
            window.setLanguage(next);
        });
    }

    // Apply the saved (or default) language on first load
    window.setLanguage(window.currentLang);
});
