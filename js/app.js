
/*
 * DIRETÓRIO DE CONTATOS
 * Gabinete Estadual da Ordem DeMolay do Ceará
 * Gestão Unidos pelo Propósito 2026/2027
 */

const CONFIG = {
  gestao: "Unidos pelo Propósito 2026/2027",
  pais: "55"
};

const membros = Array.isArray(MEMBROS) ? MEMBROS : [];

const elementos = {
  busca: document.getElementById("search"),
  limpar: document.getElementById("clear-btn"),
  filtroBotao: document.getElementById("filter-btn"),
  filtroPainel: document.getElementById("filter-panel"),
  filtroOpcoes: document.getElementById("filter-options"),
  filtroLimpar: document.getElementById("reset-filter"),
  filtroBadge: document.getElementById("filter-badge"),
  quantidade: document.getElementById("result-count"),
  navegacao: document.getElementById("quicknav"),
  diretorio: document.getElementById("directory-container"),
  totalContatos: document.getElementById("stat-contatos"),
  totalAreas: document.getElementById("stat-areas"),
  voltarTopo: document.getElementById("fab-top"),
  toast: document.getElementById("toast")
};

let areaSelecionada = "";
let termoBusca = "";
let toastTimeout;

/* NORMALIZAÇÃO */

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escaparHTML(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[caractere]);
}

function obterDigitos(membro) {
  return String(membro.digitos || membro.telefone || "")
    .replace(/\D/g, "");
}

function telefoneValido(membro) {
  const numero = obterDigitos(membro);
  return numero.length >= 10;
}

function iniciais(nome) {
  return String(nome || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(parte => parte[0] || "")
    .join("")
    .toUpperCase();
}

/* ORGANIZAÇÃO */

function obterAreas() {
  return [...new Set(membros.map(m => m.area).filter(Boolean))];
}

function membrosFiltrados() {
  return membros.filter(membro => {
    const correspondeArea =
      !areaSelecionada || membro.area === areaSelecionada;

    const conteudo = normalizar([
      membro.nome,
      membro.cargo,
      membro.area,
      membro.telefone
    ].join(" "));

    const correspondeBusca =
      !termoBusca || conteudo.includes(normalizar(termoBusca));

    return correspondeArea && correspondeBusca;
  });
}

function ordenarMembros(lista) {
  const prioridade = cargo => {
    const texto = normalizar(cargo);

    if (texto.includes("mestre conselheiro estadual adjunto")) return 1;
    if (texto.includes("mestre conselheiro estadual")) return 0;
    if (texto.includes("secretario geral")) return 2;

    return 3;
  };

  return [...lista].sort((a, b) => {
    return prioridade(a.cargo) - prioridade(b.cargo);
  });
}

/* CARTÕES */

function criarAcoes(membro) {
  if (!telefoneValido(membro)) {
    return `
      <div class="card-actions">
        <span class="card-action" style="cursor:default">
          Contato não informado
        </span>
      </div>
    `;
  }

  const numero = obterDigitos(membro);
  const numeroWhatsApp = numero.startsWith(CONFIG.pais)
    ? numero
    : CONFIG.pais + numero;

  const nome = escaparHTML(membro.nome);
  const telefone = escaparHTML(membro.telefone || numero);

  return `
    <div class="card-actions">
      <a
        class="card-action whatsapp"
        href="https://wa.me/${numeroWhatsApp}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com ${nome} pelo WhatsApp"
      >
        WhatsApp ↗
      </a>

      <a
        class="card-action"
        href="tel:${numero}"
        aria-label="Ligar para ${nome}"
      >
        Ligar
      </a>

      <button
        class="card-action"
        type="button"
        data-copy="${numero}"
        data-name="${nome}"
      >
        Copiar número
      </button>
    </div>
  `;
}

function criarCartao(membro, indice) {
  return `
    <article class="contact-card" style="animation-delay:${Math.min(indice * 35, 350)}ms">
      <div class="card-top">
        <div class="avatar">${escaparHTML(iniciais(membro.nome))}</div>

        <div class="card-info">
          <h3 class="card-name">${escaparHTML(membro.nome)}</h3>
          <p class="card-role">${escaparHTML(membro.cargo)}</p>
          <span class="card-area">${escaparHTML(membro.area)}</span>
        </div>
      </div>

      <div class="card-divider"></div>

      ${criarAcoes(membro)}
    </article>
  `;
}

/* RENDERIZAÇÃO */

function renderizarDiretorio() {
  const lista = membrosFiltrados();
  const areas = obterAreas();

  elementos.totalContatos.textContent = membros.length;
  elementos.totalAreas.textContent = areas.length;

  elementos.quantidade.textContent =
    `Exibindo ${lista.length} de ${membros.length} contatos`;

  elementos.filtroBadge.textContent =
    areaSelecionada ? `Filtro: ${areaSelecionada}` : "";

  if (lista.length === 0) {
    elementos.diretorio.innerHTML = `
      <div class="empty-state">
        <strong>Nenhum contato encontrado.</strong>
        <p>Tente pesquisar por outro nome, cargo ou região.</p>
      </div>
    `;
    return;
  }

  let html = "";

  const areasVisiveis = areaSelecionada
    ? [areaSelecionada]
    : areas;

  areasVisiveis.forEach((area, indice) => {
    const contatos = ordenarMembros(
      lista.filter(membro => membro.area === area)
    );

    if (!contatos.length) return;

    const id = `area-${indice}`;

    html += `
      <section class="directory-section" id="${id}">
        <div class="section-heading">
          <span class="section-number">
            ${String(indice + 1).padStart(2, "0")}
          </span>

          <h2 class="section-title">
            ${escaparHTML(area)}
            <span class="section-count">${contatos.length}</span>
          </h2>
        </div>

        <div class="contacts-grid">
          ${contatos.map((membro, i) => criarCartao(membro, i)).join("")}
        </div>
      </section>
    `;
  });

  elementos.diretorio.innerHTML = html;
}

/* NAVEGAÇÃO RÁPIDA */

function renderizarNavegacao() {
  const areas = obterAreas();

  elementos.navegacao.innerHTML = areas.map((area, indice) => `
    <a href="#area-${indice}">
      ${escaparHTML(area)}
    </a>
  `).join("");
}

/* FILTROS */

function renderizarFiltros() {
  const areas = obterAreas();

  elementos.filtroOpcoes.innerHTML = `
    <label class="filter-option">
      <input
        type="radio"
        name="area"
        value=""
        ${!areaSelecionada ? "checked" : ""}
      >
      Todas as áreas
    </label>

    ${areas.map(area => `
      <label class="filter-option">
        <input
          type="radio"
          name="area"
          value="${escaparHTML(area)}"
          ${areaSelecionada === area ? "checked" : ""}
        >
        ${escaparHTML(area)}
      </label>
    `).join("")}
  `;
}

function atualizarFiltro() {
  const opcoes = elementos.filtroOpcoes.querySelectorAll(
    'input[name="area"]'
  );

  opcoes.forEach(opcao => {
    opcao.addEventListener("change", () => {
      areaSelecionada = opcao.value;
      renderizarFiltros();
      renderizarDiretorio();

      elementos.filtroPainel.classList.remove("open");
      elementos.filtroBotao.setAttribute("aria-expanded", "false");
    });
  });
}

/* PESQUISA */

function atualizarBusca() {
  termoBusca = elementos.busca.value.trim();

  elementos.limpar.classList.toggle(
    "visible",
    elementos.busca.value.length > 0
  );

  renderizarDiretorio();
}

/* AVISOS */

function mostrarToast(mensagem) {
  elementos.toast.textContent = mensagem;
  elementos.toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    elementos.toast.classList.remove("show");
  }, 2300);
}

/* COPIAR TELEFONE */

async function copiarTexto(texto) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
    } else {
      const campo = document.createElement("textarea");
      campo.value = texto;
      campo.style.position = "fixed";
      campo.style.opacity = "0";

      document.body.appendChild(campo);
      campo.select();

      const sucesso = document.execCommand("copy");
      campo.remove();

      if (!sucesso) throw new Error("Falha ao copiar");
    }

    mostrarToast("Número copiado!");
  } catch (erro) {
    mostrarToast("Não foi possível copiar o número.");
  }
}

/* EVENTOS */

elementos.busca.addEventListener("input", atualizarBusca);

elementos.limpar.addEventListener("click", () => {
  elementos.busca.value = "";
  termoBusca = "";
  atualizarBusca();
  elementos.busca.focus();
});

elementos.filtroBotao.addEventListener("click", () => {
  const aberto = elementos.filtroPainel.classList.toggle("open");

  elementos.filtroBotao.setAttribute(
    "aria-expanded",
    String(aberto)
  );
});

elementos.filtroLimpar.addEventListener("click", () => {
  areaSelecionada = "";
  renderizarFiltros();
  atualizarFiltro();
  renderizarDiretorio();
});

elementos.filtroOpcoes.addEventListener("change", atualizarFiltro);

elementos.diretorio.addEventListener("click", event => {
  const botao = event.target.closest("[data-copy]");

  if (!botao) return;

  copiarTexto(botao.dataset.copy);
});

document.addEventListener("click", event => {
  const clicouDentro =
    elementos.filtroPainel.contains(event.target) ||
    elementos.filtroBotao.contains(event.target);

  if (!clicouDentro) {
    elementos.filtroPainel.classList.remove("open");
    elementos.filtroBotao.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    elementos.filtroPainel.classList.remove("open");
    elementos.filtroBotao.setAttribute("aria-expanded", "false");
  }

  if (
    event.key === "/" &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();
    elementos.busca.focus();
  }
});

/* VOLTAR AO TOPO */

window.addEventListener("scroll", () => {
  const mostrar = window.scrollY > 350;

  elementos.voltarTopo.classList.toggle("is-shown", mostrar);
});

elementos.voltarTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* INICIALIZAÇÃO */

renderizarNavegacao();
renderizarFiltros();
atualizarFiltro();
renderizarDiretorio();
