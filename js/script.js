/* ================================================================
   PORTFOLIO — Script principal
   1. Typing effect (hero)
   2. Navbar au scroll
   3. Menu mobile
   4. Projets : carrousel simple par page (1, 2 ou 3 projets)
   5. Formulaire de contact (Formspree)
   6. Année dynamique
   ================================================================ */

(function () {
  "use strict";

  // ---------- 1. Typing effect ----------
  const typeTarget = document.getElementById("typewriter");
  const phrases = [
    "Kozer, un site pour discuter avec des inconnus partout en France",
    "Une application type Réseau Social",
    "Un site Web type Forum",
    "Une application mobile mêlant jeux et réalité",
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  // Réserve la hauteur de la phrase la plus longue : le texte en dessous ne saute plus
  // quand une phrase passe sur deux lignes. Recalculé si la fenêtre change de taille.
  const typeBox = typeTarget ? typeTarget.closest(".hero-type") : null;
  function reserveTypeHeight() {
    if (!typeBox) return;
    const keep = typeTarget.textContent;
    typeBox.style.minHeight = "";
    let max = 0;
    for (const p of phrases) {
      typeTarget.textContent = p;
      max = Math.max(max, typeBox.offsetHeight);
    }
    typeTarget.textContent = keep;
    typeBox.style.minHeight = max + "px";
  }
  reserveTypeHeight();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserveTypeHeight);
  let resizeTimer;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(reserveTypeHeight, 150); });

  function type() {
    if (!typeTarget) return;
    const current = phrases[phraseIndex];

    if (deleting) {
      typeTarget.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typeTarget.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!deleting && charIndex === current.length) {
      deleting = true;
      setTimeout(type, 1400);
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 400);
    } else {
      setTimeout(type, deleting ? 30 : 70);
    }
  }

  // ---------- 2. Navbar ----------
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  });

  // ---------- 3. Menu mobile ----------
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });

    // Toucher à côté du menu le ferme
    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") && !navbar.contains(e.target)) toggle.click();
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- 4. Projets : carrousel simple par page ----------
  const projectGrid = document.querySelector('.project-grid');
  const projPrev = document.querySelector('.proj-prev');
  const projNext = document.querySelector('.proj-next');
  const projDots = document.getElementById('projDots');

  if (projectGrid && projPrev && projNext) {
    let autoScrollInterval;
    let currentPage = 0;
    let totalPages = 1;

    // Sur téléphone, une page = une carte. Sinon, une page = la largeur visible.
    const phone = window.matchMedia('(max-width: 640px)');
    function pageStep() {
      const cards = projectGrid.children;
      if (phone.matches && cards.length > 1) return cards[1].offsetLeft - cards[0].offsetLeft;
      return projectGrid.clientWidth || 1;
    }

    function updateMetrics() {
      totalPages = phone.matches ? projectGrid.children.length
        : Math.ceil(projectGrid.scrollWidth / pageStep()) || 1;
      if (currentPage >= totalPages) currentPage = totalPages - 1;
      if (currentPage < 0) currentPage = 0;
    }

    function goToPage(pageIndex) {
      if (pageIndex < 0) pageIndex = totalPages - 1;
      if (pageIndex >= totalPages) pageIndex = 0;
      currentPage = pageIndex;

      projectGrid.scrollTo({
        left: currentPage * pageStep(),
        behavior: 'smooth'
      });
      updateDots();
    }

    function scrollNext() {
      goToPage(currentPage + 1);
    }

    function scrollPrev() {
      goToPage(currentPage - 1);
    }

    function updateDots() {
      if (!projDots) return;
      projDots.innerHTML = '';
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('button');
        dot.className = 'proj-dot' + (i === currentPage ? ' active' : '');
        dot.setAttribute('aria-label', 'Page ' + (i + 1));
        dot.addEventListener('click', () => goToPage(i));
        projDots.appendChild(dot);
      }
    }

    projNext.addEventListener('click', scrollNext);
    projPrev.addEventListener('click', scrollPrev);

    projectGrid.addEventListener('scroll', () => {
      const page = Math.round(projectGrid.scrollLeft / pageStep());
      if (page !== currentPage && page >= 0 && page < totalPages) {
        currentPage = page;
        updateDots();
      }
    });

    // Sur téléphone, la barre d'adresse qui se cache change la hauteur : on ne réagit qu'à la largeur
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      updateMetrics();
      updateDots();
      goToPage(currentPage);
    });

    window.addEventListener('load', () => {
      updateMetrics();
      updateDots();
      goToPage(0);
    });

    // ---------- Auto-scroll toutes les 10 secondes ----------
    let touched = false; // dès qu'on touche les projets, ils ne défilent plus tout seuls
    function startAutoScroll() {
      if (touched) return;
      if (autoScrollInterval) clearInterval(autoScrollInterval);
      autoScrollInterval = setInterval(scrollNext, 10000);
    }

    function stopAutoScroll() {
      if (autoScrollInterval) clearInterval(autoScrollInterval);
    }

    projectGrid.addEventListener('mouseenter', stopAutoScroll);
    projectGrid.addEventListener('mouseleave', startAutoScroll);
    projPrev.addEventListener('mouseenter', stopAutoScroll);
    projPrev.addEventListener('mouseleave', startAutoScroll);
    projNext.addEventListener('mouseenter', stopAutoScroll);
    projNext.addEventListener('mouseleave', startAutoScroll);

    projectGrid.addEventListener('touchstart', () => { touched = true; stopAutoScroll(); }, { passive: true });

    startAutoScroll();
  }

  // ---------- 5. Formulaire de contact (Formspree) ----------
  const form = document.getElementById("contactForm");
  const btn = document.getElementById("cf-submit");
  const msg = document.getElementById("cf-msg");

  // ⚠️ REMPLACE par ton URL Formspree : https://formspree.io/f/TON_ID
  const FORMSPREE_URL = "https://formspree.io/f/xdeajjpe";

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const original = btn.textContent;
      btn.textContent = "Envoi en cours…";
      btn.disabled = true;
      msg.textContent = "";

      try {
        const response = await fetch(FORMSPREE_URL, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          msg.textContent = "Message envoyé ! Je vous recontacte rapidement.";
          msg.style.color = "#22c55e";
          form.reset();
        } else {
          throw new Error("Erreur d'envoi");
        }
      } catch (err) {
        msg.textContent = "Erreur lors de l'envoi. Réessayez plus tard.";
        msg.style.color = "#b91c1c";
      }

      btn.textContent = original;
      btn.disabled = false;
    });
  }

  // ---------- 6. Année ----------
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- Démarrage ----------
  type();
})();
// ---------- CV : agrandir sur la même page ----------
(function () {
  const box = document.getElementById("cv-lightbox");
  if (!box) return;
  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.classList.add("no-scroll");
    box.querySelector("[data-cv-close]").focus();
  };
  const close = () => {
    box.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  };
  document.querySelectorAll("[data-cv-open]").forEach((b) => b.addEventListener("click", open));
  box.querySelector("[data-cv-close]").addEventListener("click", close);
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });
})();
