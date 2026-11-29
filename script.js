// ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// menu mobile
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".primary-nav");

if (toggle && nav) {
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setOpen(false);
  });
}

// formulário de contato: monta a mensagem e abre o WhatsApp
const form = document.getElementById("form-contato");

if (form) {
  const erro = document.getElementById("form-erro");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const tipo = form.tipo.value;
    const mensagem = form.mensagem.value.trim();

    if (!nome || !mensagem) {
      erro.hidden = false;
      (!nome ? form.nome : form.mensagem).focus();
      return;
    }

    erro.hidden = true;

    const texto =
      `Olá Jefferson, vim pelo seu site.\n\n` +
      `Nome: ${nome}\n` +
      `Tipo de projeto: ${tipo}\n\n` +
      `${mensagem}`;

    window.open(
      `https://wa.me/5561996885766?text=${encodeURIComponent(texto)}`,
      "_blank",
      "noopener",
    );
  });
}
