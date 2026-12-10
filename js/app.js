
"use strict";

const $ = (selector) => document.querySelector(selector);

const CONFIG = {
  ddi: "55",
  organizacao: "Gabinete Estadual da Ordem DeMolay do Ceará",
  areaDestaque: "Mestres Conselheiros Estaduais"
};

let membros = [];
let areas = [];
let filtrosAtivos = new Set();
let termoBusca = "";
let toastTimer;

function normalizar(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function soDigitos(valor) {
  return String(valor || "").replace(/\D/g, "");
}

function escapar(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[caractere]);
}

function formatarTelefone(valor) {
  const numero = soDigitos(valor);

  if (numero.length === 11) {
    return `(${numero.slice(0, 2)}) ${numero.slice(2, 7)}-${numero.slice(7)}`;
  }

  if (numero.length === 10) {
    return `(${numero.slice(0, 2)}) ${numero.slice(2, 6)}-${numero.slice(6)}`;
  }

  return valor || "";
}

function prepararMembros() {
  const fonte = Array.isArray(window.MEMBROS)
    ? window.MEMBROS
    : [];

  membros = fonte.map((membro, indice) => {
    const digitos = soDigitos(membro.digitos || membro.telefone);

    return {
      ...membro,
      id: `contato-${indice + 1}`,
      digitos,
      telefone: formatarTelefone(membro.telefone || digitos),
      busca: normalizar([
        membro.nome,
        membro.cargo,
        membro.area,
        membro.telefone,
        digitos
      ].join(" "))
    };
  });

  areas = [...new Set(membros.map(membro => membro.area))];
}

function mostrarToast(mensagem) {
  const elemento = $("#toast");

  elemento.textContent = mensagem;
  elemento.classList.add("is-visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    elemento.classList.remove("is-visible");
  }, 2300);
}

async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    mostrarToast("Telefone copiado!");
  } catch {
    const campo = document.createElement("textarea");
    campo.value = texto;
    document.body.appendChild(campo);
    campo.select();
    document.execCommand("copy");
    campo.remove();
    mostrarToast("Telefone copiado!");
  }
}

function salvarContato(membro) {
  const conteudo = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${membro.nome}`,
    `ORG:${CONFIG.organizacao}`,
    `TITLE:${membro.cargo}`,
    `TEL;TYPE=CELL:+${CONFIG.ddi}${membro.digitos}`,
    "END:VCARD"
  ].join("\r\n");

  const arquivo = new Blob([conteudo], {
    type: "text/vcard;charset=utf-8"
  });

  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");

  link.href = url;
  link.download = membro.nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .toLowerCase() + ".vcf";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
  mostrarToast("Arquivo do contato gerado!");
}

function destacar(texto, busca) {
  const seguro = escapar(texto);
  const termos = normalizar(busca).split(/\s+/).filter(Boolean);

  if (!termos.length) return seguro;

  const padrao = termos
    .sort((a, b) => b.length - a.length)
    .map(termo => termo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  return seguro.replace(
    new RegExp(`(${padrao})`, "ig"),
    "<mark>$1</mark>"
  );
}

function iconeWhatsApp() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6A8.6 8.6 0 1 1 20.5 11.8Z"/>
      <path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9"/>
    </svg>
  `;
}

function criarCard(membro) {
  const destaque = membro.area === CONFIG.areaDestaque;

  return `
    <article class="card ${destaque ? "card--featured" : ""}">

      <div class="card-cargo">
        ${destacar(membro.cargo, termoBusca)}
      </div>

      <h3 class="card-nome">
        ${destacar(membro.nome, termoBusca)}
      </h3>

      <div class="card-phone">
        <span class="num">${escapar(membro.telefone)}</span>

        <button
          class="copy-btn"
          type="button"
          data-action="copy"
          data-id="${membro.id}">
          COPIAR
        </button>
      </div>

      <div class="card-actions">

        <a
          class="btn btn-wa"
          href="https://wa.me/${CONFIG.ddi}${escapar(membro.digitos)}"
          target="_blank"
          rel="noopener noreferrer">
          ${iconeWhatsApp()}
          WHATSAPP
        </a>

        <a
          class="btn btn-call"
          href="tel:+${CONFIG.ddi}${escapar(membro.digitos)}">
          LIGAR
        </a>

        <button
          class="btn btn-save"
          type="button"
          data-action="save"
          data-id="${membro.id}">
          SALVAR CONTATO
        </button>

      </div>

    </article>
  `;
}

function membroVisivel(membro) {
  const correspondeBusca =
    !termoBusca || membro.busca.includes(normalizar(termoBusca));

  const correspondeArea =
    filtrosAtivos.size === 0 || filtrosAtivos.has(membro.area);

  return correspondeBusca && correspondeArea;
}

function renderizarNavegacao() {
  $("#quicknav").innerHTML = areas.map((area, indice) => `
    <a href="#area-${indice}">
      ${escapar(area)}
    </a>
  `).join("");
}

function renderizarFiltros() {
  $("#filter-options").innerHTML = areas.map(area => `
    <button
      type="button"
      class="filter-option ${filtrosAtivos.has(area) ? "is-active" : ""}"
      data-filter="${escapar(area)}"
      aria-pressed="${filtrosAtivos.has(area)}">
      ${escapar(area)}
    </button>
  `).join("");

  const badge = $("#filter-badge");
  badge.hidden = filtrosAtivos.size === 0;
  badge.textContent = filtrosAtivos.size;
}

function renderizarDiretorio() {
  const container = $("#directory-container");
  const visiveis = membros.filter(membroVisivel);

  $("#result-count").textContent =
    `${visiveis.length} CONTATOS ENCONTRADOS`;

  $("#empty-state").hidden = visiveis.length > 0;
  container.hidden = visiveis.length === 0;

  const areasVisiveis = areas.filter(area =>
    visiveis.some(membro => membro.area === area)
  );

  container.innerHTML = areasVisiveis.map(area => {
    const indice = areas.indexOf(area);

    const lista = visiveis.filter(
      membro => membro.area === area
    );

    return `
      <section class="section" id="area-${indice}">

        <div class="section-head">

          <span class="section-index">
            ${String(indice + 1).padStart(2, "0")}
          </span>

          <div class="section-title-wrap">
            <span class="section-eyebrow">
              GABINETE ESTADUAL · CEARÁ
            </span>

            <h2 class="section-title">
              ${escapar(area)}
            </h2>
          </div>

          <span class="section-line"></span>

        </div>

        <div class="grid">
          ${lista.map(criarCard).join("")}
        </div>

      </section>
    `;
  }).join("");
}

function atualizar() {
  renderizarFiltros();
  renderizarDiretorio();

  $("#clear-btn").hidden = !termoBusca;
}

function limparTudo() {
  termoBusca = "";
  filtrosAtivos.clear();

  $("#search").value = "";
  $("#filter-panel").hidden = true;

  $("#filter-btn").setAttribute(
    "aria-expanded",
    "false"
  );

  atualizar();
}

function configurarEventos() {
  $("#search").addEventListener("input", evento => {
    termoBusca = evento.target.value;
    atualizar();
  });

  $("#clear-btn").addEventListener("click", () => {
    termoBusca = "";
    $("#search").value = "";
    atualizar();
    $("#search").focus();
  });

  $("#filter-btn").addEventListener("click", () => {
    const painel = $("#filter-panel");
    painel.hidden = !painel.hidden;

    $("#filter-btn").setAttribute(
      "aria-expanded",
      String(!painel.hidden)
    );
  });

  $("#filter-options").addEventListener("click", evento => {
    const botao = evento.target.closest("[data-filter]");
    if (!botao) return;

    const area = botao.dataset.filter;

    if (filtrosAtivos.has(area)) {
      filtrosAtivos.delete(area);
    } else {
      filtrosAtivos.add(area);
    }

    atualizar();
  });

  $("#reset-filters").addEventListener("click", limparTudo);
  $("#empty-reset").addEventListener("click", limparTudo);

  $("#directory-container").addEventListener("click", evento => {
    const botao = evento.target.closest("[data-action]");
    if (!botao) return;

    const membro = membros.find(
      item => item.id === botao.dataset.id
    );

    if (!membro) return;

    if (botao.dataset.action === "copy") {
      copiarTexto(membro.telefone);
    }

    if (botao.dataset.action === "save") {
      salvarContato(membro);
    }
  });

  $("#fab-top").addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", () => {
    $("#fab-top").classList.toggle(
      "is-shown",
      window.scrollY > 400
    );
  }, { passive: true });

  const menuToggle = $("#menu-toggle");
  const menu = $("#main-nav");

  menuToggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(aberto));
    menuToggle.setAttribute(
      "aria-label",
      aberto ? "Fechar menu" : "Abrir menu"
    );
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

function iniciar() {
  prepararMembros();

  $("#stat-contatos").textContent = membros.length;
  $("#stat-areas").textContent = areas.length;

  if (membros.length === 0) {
    $("#directory-container").innerHTML = "";
    $("#directory-container").hidden = true;
    $("#empty-state").hidden = false;
    $("#result-count").textContent = "0 CONTATOS";
    return;
  }

  renderizarNavegacao();
  atualizar();
  configurarEventos();
}

document.addEventListener("DOMContentLoaded", iniciar);
