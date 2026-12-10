const CONFIG = {
  ddi: "55"
};

const $ = (id) => document.getElementById(id);

const elementos = {
  busca: $("search"),
  limpar: $("clear-btn"),
  navegacao: $("category-nav"),
  container: $("directory-container"),
  contador: $("result-count"),
  total: $("stat-contatos"),
  voltarTopo: $("fab-top"),
  toast: $("toast")
};

let filtroAtual = "Todas";
let termoAtual = "";

const ICON = {
  whatsapp: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-3.9Z"/>
      <path d="M8.5 8.2c.3-.7.6-.7.9-.7h.4c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.8c-.2.2-.2.4-.1.6.4.7 1.1 1.5 2 2 .3.2.5.2.7 0l.8-.9c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.3.4.5 0 .3-.1 1.1-.7 1.6-.5.5-1.3.7-2.1.5-1-.2-2.3-.8-3.6-2-1.2-1.1-2-2.5-2.2-3.5-.2-.8 0-1.5.4-1.9Z"/>
    </svg>
  `,

  phone: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>
    </svg>
  `,

  copy: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  `
};

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapar(texto) {
  return String(texto || "").replace(/[&<>"']/g, (caractere) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

function apenasNumeros(valor) {
  return String(valor || "").replace(/\D/g, "");
}

function formatarTelefone(numero) {
  const d = apenasNumeros(numero);

  if (d.length === 11) {
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }

  if (d.length === 10) {
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  }

  return numero || "";
}

function iniciais(nome) {
  return String(nome)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0])
    .join("")
    .toUpperCase();
}

function obterMembros() {
  if (typeof MEMBROS === "undefined" || !Array.isArray(MEMBROS)) {
    return [];
  }

  return MEMBROS.map((membro) => {
    const telefone = membro.telefone || "";
    const digitos = apenasNumeros(membro.digitos || telefone);

    return {
      ...membro,
      digitos,
      telefone: formatarTelefone(telefone || digitos),
      busca: normalizar([
        membro.nome,
        membro.cargo,
        membro.area,
        membro.detalhe,
        telefone,
        digitos
      ].join(" "))
    };
  });
}

const membros = obterMembros();

function contarPorArea() {
  const contagem = {};

  membros.forEach((membro) => {
    contagem[membro.area] = (contagem[membro.area] || 0) + 1;
  });

  return contagem;
}

function renderizarNavegacao() {
  const contagem = contarPorArea();

  const areas = [
    "Todas",
    ...Object.keys(contagem)
  ];

  elementos.navegacao.innerHTML = areas.map((area) => {
    const quantidade = area === "Todas"
      ? membros.length
      : contagem[area];

    return `
      <button
        type="button"
        class="filter-chip ${filtroAtual === area ? "active" : ""}"
        data-area="${escapar(area)}"
      >
        ${escapar(area)}
        <small>${quantidade}</small>
      </button>
    `;
  }).join("");

  elementos.navegacao.querySelectorAll(".filter-chip").forEach((botao) => {
    botao.addEventListener("click", () => {
      filtroAtual = botao.dataset.area;
      renderizarNavegacao();
      renderizarDiretorio();
    });
  });
}

function cardHtml(membro) {
  const nome = escapar(membro.nome);
  const cargo = escapar(membro.cargo);
  const detalhe = escapar(membro.detalhe || "");
  const telefone = escapar(membro.telefone);
  const digitos = membro.digitos;

  let acoes = `
    <span class="person">
      <strong>${nome}</strong>
      <span>${cargo}</span>
      ${detalhe ? `<small>${detalhe}</small>` : ""}
    </span>
  `;

  if (digitos) {
    const numeroWhatsApp = CONFIG.ddi + digitos;

    acoes += `
      <div class="actions">

        <a
          class="action whatsapp"
          href="https://wa.me/${numeroWhatsApp}"
          target="_blank"
          rel="noopener noreferrer"
          title="Conversar pelo WhatsApp"
          aria-label="WhatsApp de ${nome}"
        >
          ${ICON.whatsapp}
        </a>

        <a
          class="action phone"
          href="tel:+${numeroWhatsApp}"
          title="Ligar"
          aria-label="Ligar para ${nome}"
        >
          ${ICON.phone}
        </a>

        <button
          class="action copy"
          type="button"
          data-copy="${escapar(digitos)}"
          title="Copiar telefone"
          aria-label="Copiar telefone de ${nome}"
        >
          ${ICON.copy}
        </button>

      </div>
    `;
  } else {
    acoes += `
      <span class="person">
        <small>Contato não informado</small>
      </span>
    `;
  }

  return `
    <article class="contact-card">

      <div class="avatar">
        ${escapar(iniciais(membro.nome))}
      </div>

      ${acoes}

    </article>
  `;
}

function renderizarDiretorio() {
  const filtrados = membros.filter((membro) => {
    const areaCorreta =
      filtroAtual === "Todas" || membro.area === filtroAtual;

    const termoCorreto =
      !termoAtual || membro.busca.includes(normalizar(termoAtual));

    return areaCorreta && termoCorreto;
  });

  elementos.total.textContent = membros.length;

  elementos.contador.textContent =
    `${filtrados.length} contato${filtrados.length !== 1 ? "s" : ""} encontrado${filtrados.length !== 1 ? "s" : ""}`;

  if (!filtrados.length) {
    elementos.container.innerHTML = `
      <div class="empty-state">
        <span>⌕</span>
        <strong>Nenhum contato encontrado</strong>
        <p>Tente pesquisar por outro nome, cargo ou setor.</p>
      </div>
    `;
    return;
  }

  const areas = [...new Set(filtrados.map(m => m.area))];

  elementos.container.innerHTML = areas.map((area, index) => {
    const contatos = filtrados.filter(m => m.area === area);

    return `
      <section class="category-section" id="area-${index}">

        <div class="category-heading">

          <span class="number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <h3>${escapar(area)}</h3>

          <span class="count">
            ${contatos.length} ${contatos.length === 1 ? "integrante" : "integrantes"}
          </span>

        </div>

        <div class="contact-grid">
          ${contatos.map(cardHtml).join("")}
        </div>

      </section>
    `;
  }).join("");
}

function mostrarToast(mensagem) {
  elementos.toast.textContent = mensagem;
  elementos.toast.classList.add("show");

  clearTimeout(window.toastTimeout);

  window.toastTimeout = setTimeout(() => {
    elementos.toast.classList.remove("show");
  }, 2200);
}

elementos.busca.addEventListener("input", (evento) => {
  termoAtual = evento.target.value;
  renderizarDiretorio();
});

elementos.limpar.addEventListener("click", () => {
  elementos.busca.value = "";
  termoAtual = "";
  filtroAtual = "Todas";

  renderizarNavegacao();
  renderizarDiretorio();

  elementos.busca.focus();
});

elementos.container.addEventListener("click", async (evento) => {
  const botao = evento.target.closest("[data-copy]");

  if (!botao) return;

  const numero = botao.dataset.copy;

  try {
    await navigator.clipboard.writeText(formatarTelefone(numero));
    mostrarToast("Telefone copiado!");
  } catch {
    mostrarToast("Não foi possível copiar o telefone.");
  }
});

window.addEventListener("scroll", () => {
  elementos.voltarTopo.classList.toggle(
    "visible",
    window.scrollY > 400
  );
});

elementos.voltarTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

document.addEventListener("keydown", (evento) => {
  if (
    evento.key === "/" &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    evento.preventDefault();
    elementos.busca.focus();
  }

  if (evento.key === "Escape") {
    elementos.busca.value = "";
    termoAtual = "";
    renderizarDiretorio();
  }
});

renderizarNavegacao();
renderizarDiretorio();
