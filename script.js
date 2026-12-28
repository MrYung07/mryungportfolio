window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const mainContent = document.getElementById("main-content");

  // Tempo minimo preloader (1.5 secondi)
  setTimeout(() => {
    loader.classList.add("hidden");
    mainContent.classList.add("visible");
    document.body.style.overflow = "auto";
  }, 1500);

  // Generazione simboli dev/programmazione flottanti
  const container = document.getElementById("code-particles");
  const snippets = [
    "</>", "{}", "[]", "()", "=>", "const", "let", "function()",
    "return;", "git push", "npm", "HTML", "CSS", "JS", "0101", "&&", "||", "import"
  ];

  const totalParticles = 24;

  for (let i = 0; i < totalParticles; i++) {
    const el = document.createElement("span");
    el.className = "code-particle";
    el.textContent = snippets[Math.floor(Math.random() * snippets.length)];

    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (Math.random() * 10 + 12) + "px";
    el.style.animationDuration = (Math.random() * 12 + 10) + "s";
    el.style.animationDelay = (Math.random() * -20) + "s";

    container.appendChild(el);
  }
});