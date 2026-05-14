// ============================================================
// LA BELLA CUCINA – script.js
// IMPORTANT: lang.js must be loaded BEFORE this file.
// ============================================================


// ============================================================
// SECTION 1: MENU DATA (multilingual)
// Each dish has separate EN/IT fields for description & badge.
// Dish names are kept in Italian — it's an Italian restaurant!
// The `category` field is the internal filter key (always EN).
// ============================================================

const menuItems = [
  // ── Starters / Antipasti ──
  {
    name: "Burrata con Pomodori",
    category: "Antipasti",
    price: "$18",
    description: {
      en: "Creamy burrata with heirloom tomatoes, Sicilian olive oil & fresh basil.",
      it: "Burrata cremosa con pomodori di stagione, olio extravergine siciliano e basilico fresco."
    },
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&q=80",
    badge: { en: "Vegetarian", it: "Vegetariano" }
  },
  {
    name: "Carpaccio di Manzo",
    category: "Antipasti",
    price: "$24",
    description: {
      en: "Thinly sliced wagyu beef, capers, rocket, lemon zest & shaved Parmigiano.",
      it: "Fettine sottili di manzo wagyu, capperi, rucola, scorza di limone e Parmigiano a scaglie."
    },
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
    badge: { en: "", it: "" }
  },
  {
    name: "Crostini al Tartufo",
    category: "Antipasti",
    price: "$22",
    description: {
      en: "Toasted sourdough topped with black truffle ricotta & truffle honey.",
      it: "Pane a lievitazione naturale tostato con ricotta al tartufo nero e miele al tartufo."
    },
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
    badge: { en: "Vegetarian", it: "Vegetariano" }
  },
  {
    name: "Zuppa di Mare",
    category: "Antipasti",
    price: "$26",
    description: {
      en: "Rich seafood broth with clams, mussels, shrimp & grilled focaccia.",
      it: "Ricco brodo di mare con vongole, cozze, gamberi e focaccia grigliata."
    },
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
    badge: { en: "", it: "" }
  },

  // ── Pasta & Risotto ──
  {
    name: "Truffle Tagliatelle",
    category: "Pasta & Risotti",
    price: "$42",
    description: {
      en: "Hand-rolled egg pasta ribbons bathed in a velvety black truffle cream, finished with aged Parmigiano-Reggiano.",
      it: "Tagliatelle all'uovo tirate a mano, avvolte in una vellutata crema di tartufo nero e Parmigiano-Reggiano stagionato."
    },
    image: "assets/images/dish-pasta.png",
    badge: { en: "Chef's Pick", it: "Scelta dello Chef" }
  },
  {
    name: "Spaghetti alle Vongole",
    category: "Pasta & Risotti",
    price: "$36",
    description: {
      en: "Spaghetti with clams, white wine, garlic, chili & fresh flat-leaf parsley.",
      it: "Spaghetti con vongole, vino bianco, aglio, peperoncino e prezzemolo fresco."
    },
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
    badge: { en: "", it: "" }
  },
  {
    name: "Risotto al Barolo",
    category: "Pasta & Risotti",
    price: "$38",
    description: {
      en: "Carnaroli risotto with Barolo wine reduction, Castelmagno cheese & rosemary.",
      it: "Risotto carnaroli con riduzione di Barolo, formaggio Castelmagno e rosmarino."
    },
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600&q=80",
    badge: { en: "Seasonal", it: "Di Stagione" }
  },
  {
    name: "Pappardelle al Ragù",
    category: "Pasta & Risotti",
    price: "$39",
    description: {
      en: "Wide egg ribbons with slow-braised wild boar ragù & crushed juniper berries.",
      it: "Pappardelle all'uovo con ragù di cinghiale a cottura lenta e bacche di ginepro."
    },
    image: "https://images.unsplash.com/photo-1551183053-bf91798d9620?w=600&q=80",
    badge: { en: "", it: "" }
  },

  // ── Main Courses / Secondi Piatti ──
  {
    name: "Wagyu Tenderloin",
    category: "Secondi Piatti",
    price: "$89",
    description: {
      en: "A4 Wagyu fillet, Barolo reduction, truffle-scented potato gratin, roasted garlic confit.",
      it: "Filetto di wagyu A4, riduzione di Barolo, gratin di patate al tartufo, aglio confit arrosto."
    },
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    badge: { en: "Signature", it: "Signature" }
  },
  {
    name: "Pan-Seared Branzino",
    category: "Secondi Piatti",
    price: "$56",
    description: {
      en: "Mediterranean sea bass, lemon-caper beurre blanc, cherry tomatoes & asparagus.",
      it: "Branzino mediterraneo, beurre blanc al limone e capperi, pomodorini e asparagi."
    },
    image: "assets/images/dish-branzino.png",
    badge: { en: "Gluten-Free", it: "Senza Glutine" }
  },
  {
    name: "Agnello alla Scottadito",
    category: "Secondi Piatti",
    price: "$68",
    description: {
      en: "Grilled lamb cutlets with rosemary-mint jus and roasted root vegetables.",
      it: "Costolette d'agnello grigliate con jus di rosmarino e menta, verdure di radice al forno."
    },
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80",
    badge: { en: "", it: "" }
  },
  {
    name: "Pollo al Limone",
    category: "Secondi Piatti",
    price: "$44",
    description: {
      en: "Free-range chicken breast, preserved lemon, golden capers & artichoke hearts.",
      it: "Petto di pollo ruspante, limone conservato, capperi dorati e cuori di carciofo."
    },
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=80",
    badge: { en: "", it: "" }
  },

  // ── Desserts / Dolci ──
  {
    name: "Tiramisù Classico",
    category: "Dolci",
    price: "$16",
    description: {
      en: "Traditional recipe with Savoiardi, mascarpone cream, espresso & Marsala.",
      it: "Ricetta tradizionale con Savoiardi, crema al mascarpone, espresso e Marsala."
    },
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
    badge: { en: "Best Seller", it: "Il più richiesto" }
  },
  {
    name: "Brownie al Cioccolato",
    category: "Dolci",
    price: "$25",
    description: {
      en: "Traditional recipe with Savoiardi, mascarpone cream, espresso & Marsala.",
      it: "Ricetta tradizionale con Savoiardi, crema al mascarpone, espresso e Marsala."
    },
    image: "https://plus.unsplash.com/premium_photo-1716152295675-595f7a5a1d54?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    badge: { en: "Best Seller", it: "Il più richiesto" }
  },
  {
    name: "Panna Cotta al Caramello",
    category: "Dolci",
    price: "$14",
    description: {
      en: "Silky vanilla cream with salted caramel drizzle & candied walnut.",
      it: "Crema alla vaniglia con caramello salato e noci candite."
    },
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
    badge: { en: "Vegetarian", it: "Vegetariano" }
  },
  {
    name: "Torta al Cioccolato",
    category: "Dolci",
    price: "$18",
    description: {
      en: "Warm dark chocolate fondant, Amedei couverture, served with vanilla gelato.",
      it: "Fondente al cioccolato fondente caldo, copertura Amedei, servito con gelato alla vaniglia."
    },
    image: "https://images.unsplash.com/photo-1617305855105-64b6b5c386c3?w=600&q=80",
    badge: { en: "", it: "" }
  }
];


// ============================================================
// SECTION 2: DYNAMIC COPYRIGHT YEAR
// ============================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ============================================================
// SECTION 3: NAVBAR – scroll class + active link highlighting
// ============================================================
const header = document.getElementById('site-header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navLinkEls = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Apply .scrolled class after 60px to trigger opaque background
  header.classList.toggle('scrolled', window.scrollY > 60);

  // Highlight the nav link matching the currently visible section
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // Run once on page load


// ============================================================
// SECTION 4: HAMBURGER MENU (mobile nav toggle)
// ============================================================
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when a nav link is tapped
navLinks.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }
});

// Close mobile menu with Escape key (accessibility)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }
});


// ============================================================
// SECTION 5: SCROLL REVEAL ANIMATION
// Uses IntersectionObserver to fade elements in as user scrolls.
// ============================================================
const revealTargetSelectors =
  '.about-grid, .dish-card, .contact-card, .section-header, .footer-top, ' +
  '.gallery-item, .contact-form-wrap';

const revealEls = document.querySelectorAll(revealTargetSelectors);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Animate once
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach(el => revealObserver.observe(el));

// Stagger card animations with CSS transition-delay
document.querySelectorAll('.dish-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.12}s`;
});
document.querySelectorAll('.contact-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.gallery-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.06}s`;
});


// ============================================================
// SECTION 6: DYNAMIC MENU RENDERING (menu.html only)
// Reads the menuItems array and builds the card grid.
// Called by lang.js whenever the language changes.
// ============================================================

const menuGrid = document.getElementById('menu-render-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

/**
 * Builds a single menu card element for a given dish.
 * Uses window.currentLang (set by lang.js) to pick the right
 * description and badge text.
 *
 * @param {Object} dish - A dish object from menuItems.
 * @returns {HTMLElement}
 */
function buildMenuCard(dish) {
  const lang = window.currentLang || 'en';
  const desc = typeof dish.description === 'object' ? dish.description[lang] : dish.description;
  const badge = typeof dish.badge === 'object' ? dish.badge[lang] : dish.badge;

  const article = document.createElement('article');
  article.className = 'menu-dyn-card';

  article.innerHTML = `
    <div class="menu-dyn-img-wrap">
      <img
        src="${dish.image}"
        alt="${dish.name}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80'"
      />
      ${badge ? `<span class="menu-dyn-badge">${badge}</span>` : ''}
    </div>
    <div class="menu-dyn-body">
      <div class="menu-dyn-header">
        <h3 class="menu-dyn-name">${dish.name}</h3>
        <span class="menu-dyn-price">${dish.price}</span>
      </div>
      <p class="menu-dyn-desc">${desc}</p>
      <span class="menu-dyn-tag">${dish.category}</span>
    </div>
  `;
  return article;
}

/**
 * Renders (or re-renders) menu cards for the given category filter.
 * Also called by lang.js on every language switch.
 * Exposed on window so lang.js can call it.
 *
 * @param {string} filter - Category name ('All' or a specific category)
 */
window.renderMenu = function (filter = 'All') {
  if (!menuGrid) return; // Only runs on menu.html

  const filtered = filter === 'All'
    ? menuItems
    : menuItems.filter(d => d.category === filter);

  // Fade out → rebuild → fade in
  menuGrid.style.opacity = '0';
  menuGrid.style.transform = 'translateY(12px)';

  setTimeout(() => {
    menuGrid.innerHTML = '';

    filtered.forEach(dish => {
      const card = buildMenuCard(dish);
      card.classList.add('reveal');
      menuGrid.appendChild(card);
    });

    // Stagger + trigger reveal
    menuGrid.querySelectorAll('.menu-dyn-card').forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.06}s`;
      setTimeout(() => card.classList.add('visible'), 50);
    });

    menuGrid.style.opacity = '1';
    menuGrid.style.transform = 'translateY(0)';
  }, 200);
};

// Wire up filter buttons
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.renderMenu(btn.dataset.filter);
  });
});

// Initial menu render (lang.js may also trigger this after language is applied)
window.renderMenu('All');


// ============================================================
// SECTION 7: CONTACT FORM VALIDATION (index.html only)
// Uses t() from lang.js to show errors in the active language.
// ============================================================

const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

/** Validates an email string. */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Marks a field as invalid with a translated error message. */
function setError(field, msgKey) {
  field.classList.add('input-error');
  const errorEl = document.getElementById(field.id + '-error');
  if (errorEl) errorEl.textContent = window.t(msgKey);
}

/** Clears the invalid state from a field. */
function clearError(field) {
  field.classList.remove('input-error');
  const errorEl = document.getElementById(field.id + '-error');
  if (errorEl) errorEl.textContent = '';
}

if (contactForm) {
  // Clear error styling as the user types (live feedback)
  contactForm.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => clearError(field));
  });

  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('cf-name');
    const email = document.getElementById('cf-email');
    const message = document.getElementById('cf-message');
    let valid = true;

    if (!name.value.trim()) { setError(name, 'errName'); valid = false; }
    if (!email.value.trim()) { setError(email, 'errEmailRequired'); valid = false; }
    else if (!isValidEmail(email.value)) { setError(email, 'errEmailInvalid'); valid = false; }
    if (!message.value.trim()) { setError(message, 'errMsg'); valid = false; }

    if (valid) {
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'flex';

      // Reset after 6 seconds
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'grid';
        if (formSuccess) formSuccess.style.display = 'none';
      }, 6000);
    }
  });
}
