// ============================================================================
// MrYung_ — Portfolio / Link-in-bio
// Preloader + particelle di codice fluttuanti (vanilla JS, no librerie)
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------------------------- */
  /* Preloader: avatar fermo + anello che ruota per ~1.5s              */
  /* ---------------------------------------------------------------- */
  const preloader = document.getElementById("preloader");

  const hidePreloader = () => {
    if (!preloader) return;
    setTimeout(() => {
      preloader.classList.add("is-hidden");
      setTimeout(() => preloader.remove(), 650);
    }, 1500);
  };

  if (document.readyState === "complete") {
    hidePreloader();
  } else {
    window.addEventListener("load", hidePreloader);
    // Fallback nel caso l'evento "load" tardi (immagini mancanti, ecc.)
    setTimeout(hidePreloader, 2500);
  }

  /* ---------------------------------------------------------------- */
  /* Particelle: simboli/parole di sviluppo che salgono dal basso      */
  /* ---------------------------------------------------------------- */
  const container = document.getElementById("particles");
  if (!container) return;

  const SYMBOLS = [
    "</>", "{}", "[]", "=>", "const", "let",
    "HTML", "CSS", "JS", "0101", "git push",
    "function()", "&&", "===", "npm run",
  ];

  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MAX_PARTICLES = isMobile ? 10 : 22;
  const SPAWN_INTERVAL_MS = 900;

  let activeCount = 0;

  function spawnParticle() {
    if (activeCount >= MAX_PARTICLES) return;
    activeCount++;

    const el = document.createElement("span");
    el.className = "particle";
    el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    const left = Math.random() * 100;
    const duration = 12 + Math.random() * 10; // 12–22s
    const size = 0.75 + Math.random() * 0.85; // rem
    const opacity = (0.18 + Math.random() * 0.3).toFixed(2);
    const drift = Math.round((Math.random() - 0.5) * 120); // px

    el.style.left = left + "vw";
    el.style.fontSize = size + "rem";
    el.style.setProperty("--p-opacity", opacity);
    el.style.setProperty("--drift", drift + "px");
    el.style.animationDuration = duration + "s";

    container.appendChild(el);

    window.setTimeout(() => {
      el.remove();
      activeCount--;
    }, duration * 1000 + 200);
  }

  if (!reducedMotion) {
    // Popolamento iniziale scaglionato, poi spawn continuo
    for (let i = 0; i < MAX_PARTICLES; i++) {
      window.setTimeout(spawnParticle, i * 450);
    }
    window.setInterval(spawnParticle, SPAWN_INTERVAL_MS);
  }
});
