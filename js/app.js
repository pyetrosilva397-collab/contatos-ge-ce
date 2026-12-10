
/* Diretório de contatos — GE-CE */
"use strict";

const CONFIG = {
  gestao: "Gestão 2026/2027",
  linhaSuperior: "DeMolay Ceará",
  titulo: "Gabinete Estadual",
  subtitulo: "Unidos pelo Propósito.",
  logo: "ativos/emblema.webp",
  areaDestaque: "Mestres Conselheiros Estaduais",
  ddi: "55",
  organizacao: "Gabinete Estadual da Ordem DeMolay do Ceará"
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const soDigitos = value => String(value || "").replace(/\D/g, "");
const normalizar = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;"
}[char]));

function titleCase(value) {
  const text = String(value || "").trim();

  if (!text || text !== text.toLocaleUpperCase("pt-BR")) {
    return text;
  }

  const keepLower = new Set(["de", "da", "do", "das", "dos", "e"]);

  return text.toLocaleLowerCase("pt-BR").split(" ").map((word, index) => {
    if (index > 0 && keepLower.has(word)) return word;

    return word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1);
  }).join(" ");
}

function formatarTelefone(raw) {
  const digits = soDigitos(raw);

  if (digits.length === 11) {
    return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
  }

  if (digits.length === 10) {
    return `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`;
  }

  return raw || "";
}

const ICONS = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6A8.6 8.6 0 1 1 20.5 11.8Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.3-.8 1.7-.5.4-1.2.6-2 .4-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.3-2.3-3.3-.3-.9 0-1.8.4-2.4Z"/></svg>',

  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z"/></svg>',

  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/></svg>',

  save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/></svg>'
};

let membros = [];
let areas = [];
let filtrosAtivos = new Set();
let termoBusca = "";
let toastTimer;

function prepararMembros() {
  const source = Array.isArray(window.MEMBROS) ? window.MEMBROS : [];

  membros = source.map((member, index) => {
    const nome = titleCase(member.nome);
    const telefone = member.telefone || "";
    const digits = soDigitos(member.digitos || telefone);

    return {
      ...member,
      id: `contato-${index + 1}`,
      nome,
      telefone: formatarTelefone(telefone || digits),
      digitos: digits,
      busca: normalizar([
        nome,
        member.cargo,
        member.area,
        member.detalhe,
        telefone,
        digits
      ].join(" "))
    };
  });

  areas = [...new Set(membros.map(member => member.area))];
}

function prioridadeCargo(member) {
  const cargo = normalizar(member.cargo);

  if (cargo.includes("mestre conselheiro estadual adj")) return 2;
  if (cargo.includes("mestre conselheiro estadual")) return 1;
  if (cargo.includes("secretario geral")) return 3;
  if (cargo.startsWith("secretario")) return 4;

  return 10;
}

function isDestaque(member) {
  return member.area === CONFIG.areaDestaque;
}

function makeVCard(member) {
  const phone = member.digitos;
  const ddi = member.ddi || CONFIG.ddi;
  const fullPhone = phone ? `+${ddi}${phone}` : "";

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${member.nome}`,
    `N:${member.nome.split(" ").reverse().join(";")}`,
    `ORG:${CONFIG.organizacao}`,
    `TITLE:${member.cargo}`,
    fullPhone ? `TEL;TYPE=CELL:${fullPhone}` : "",
    "END:VCARD"
  ].filter(Boolean).join("\r\n");
}

function toast(message) {
  const element = $("#toast");

  element.textContent = message;
  element.classList.add("is-visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    element.classList.remove("is-visible");
  }, 2300);
}

async function copiarTelefone(number) {
  try {
    await navigator.clipboard.writeText(number);
    toast("Telefone copiado!");
  } catch {
    const field = document.createElement("textarea");

    field.value = number;
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    field.remove();

    toast("Telefone copiado!");
  }
}

function salvarContato(member) {
  const blob = new Blob(
    [makeVCard(member)],
    { type: "text/vcard;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;

  link.download = `${member.nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .toLowerCase()}.vcf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  toast("Contato preparado para salvar.");
}

function realce(text, query) {
  const safe = escapeHtml(text);

  if (!query.trim()) return safe;

  const tokens = query.trim().split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length);

  if (!tokens.length) return safe;

  const pattern = tokens.map(token =>
    token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  ).join("|");

  return safe.replace(
    new RegExp(`(${pattern})`, "ig"),
    "<mark>$1</mark>"
  );
}

function cardHTML(member) {
  const featured = isDestaque(member);

  const classes = [
    "card",
    featured ? "card--featured" : "",
    prioridadeCargo(member) <= 3 ? "card--lead" : ""
  ].filter(Boolean).join(" ");

  const phone = member.digitos;
  const ddi = member.ddi || CONFIG.ddi;
  const phoneDisplay = member.telefone || "Telefone não informado";

  const tags = member.detalhe
    ? `<span class="tag ${member.ddi ? "tag--intl" : ""}">${escapeHtml(member.detalhe)}</span>`
    : "";

  const actions = phone
    ? `
      <div class="card-actions">
        <a class="btn btn-wa" href="https://wa.me/${escapeHtml(ddi + phone)}" target="_blank" rel="noopener noreferrer">
          ${ICONS.wa}<span>WhatsApp</span>
        </a>

        <a class="btn btn-call" href="tel:+${escapeHtml(ddi + phone)}">
          ${ICONS.call}<span>Ligar</span>
        </a>

        <button type="button" class="btn btn-save" data-action="save" data-id="${member.id}">
          ${ICONS.save}<span>Salvar contato</span>
        </button>
      </div>
    `
    : `<div class="no-phone">Telefone não informado</div>`;

  return `
    <article class="${classes}" data-card-id="${member.id}">
      <div class="card-cargo">${realce(member.cargo, termoBusca)}</div>

      <h3 class="card-nome">${realce(member.nome, termoBusca)}</h3>

      <div class="card-tags">${tags}</div>

      <div class="card-phone">
        <span class="num">${escapeHtml(phoneDisplay)}</span>

        ${phone ? `
          <button type="button" class="copy-btn" data-action="copy" data-id="${member.id}" aria-label="Copiar telefone">
            ${ICONS.copy}<span>Copiar</span>
          </button>
        ` : ""}
      </div>

      ${actions}
    </article>
  `;
}

function membroVisivel(member) {
  const matchSearch =
    !termoBusca || member.busca.includes(normalizar(termoBusca));

  const matchArea =
    filtrosAtivos.size === 0 || filtrosAtivos.has(member.area);

  return matchSearch && matchArea;
}

function renderQuicknav() {
  $("#quicknav").innerHTML = areas.map((area, index) =>
    `<a href="#area-${index}" data-area-link="${escapeHtml(area)}">${escapeHtml(area)}</a>`
  ).join("");
}

function renderFiltros() {
  $("#filter-options").innerHTML = areas.map(area => `
    <button
      type="button"
      class="filter-option ${filtrosAtivos.has(area) ? "is-active" : ""}"
      data-filter="${escapeHtml(area)}"
      aria-pressed="${filtrosAtivos.has(area)}"
    >
      ${escapeHtml(area)}
    </button>
  `).join("");

  const badge = $("#filter-badge");

  badge.hidden = filtrosAtivos.size === 0;
  badge.textContent = filtrosAtivos.size;
}

function renderDiretorio() {
  const container = $("#directory-container");
  const visible = membros.filter(membroVisivel);

  $("#result-count").textContent =
    `${visible.length} de ${membros.length} contatos`;

  $("#empty-state").hidden = visible.length !== 0;
  container.hidden = visible.length === 0;

  const visibleAreas = areas.filter(area =>
    visible.some(member => member.area === area)
  );

  container.innerHTML = visibleAreas.map(area => {
    const index = areas.indexOf(area);

    let list = visible.filter(member => member.area === area);

    list = list.sort((a, b) =>
      prioridadeCargo(a) - prioridadeCargo(b)
    );

    const featuredGrid = area === CONFIG.areaDestaque;

    return `
      <section
        class="section"
        id="area-${index}"
        data-section-area="${escapeHtml(area)}"
      >
        <div class="section-head">
          <span class="section-index">${String(index + 1).padStart(2, "0")}</span>

          <div class="section-title-wrap">
            <span class="section-eyebrow">Gabinete Estadual · Ceará</span>
            <h2 class="section-title">${escapeHtml(area)}</h2>
          </div>

          <span class="section-line"></span>
        </div>

        <div class="grid ${featuredGrid ? "grid--featured" : ""}">
          ${list.map(cardHTML).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function atualizar() {
  renderFiltros();
  renderDiretorio();

  $("#clear-btn").hidden = !termoBusca;
}

function configurarEventos() {
  $("#search").addEventListener("input", event => {
    termoBusca = event.target.value;
    atualizar();
  });

  $("#clear-btn").addEventListener("click", () => {
    termoBusca = "";
    $("#search").value = "";

    atualizar();
    $("#search").focus();
  });

  $("#filter-btn").addEventListener("click", () => {
    const panel = $("#filter-panel");
    const opening = panel.hidden;

    panel.hidden = !opening;

    $("#filter-btn").setAttribute(
      "aria-expanded",
      String(opening)
    );
  });

  $("#filter-options").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");

    if (!button) return;

    const area = button.dataset.filter;

    if (filtrosAtivos.has(area)) {
      filtrosAtivos.delete(area);
    } else {
      filtrosAtivos.add(area);
    }

    atualizar();
  });

  const reset = () => {
    termoBusca = "";
    filtrosAtivos.clear();
    $("#search").value = "";

    atualizar();
  };

  $("#reset-filters").addEventListener("click", reset);
  $("#empty-reset").addEventListener("click", reset);

  $("#directory-container").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const member = membros.find(
      item => item.id === button.dataset.id
    );

    if (!member) return;

    if (button.dataset.action === "copy") {
      copiarTelefone(member.telefone);
    }

    if (button.dataset.action === "save") {
      salvarContato(member);
    }
  });

  $("#fab-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    $("#fab-top").classList.toggle(
      "is-shown",
      window.scrollY > 450
    );
  }, { passive: true });
}

function iniciar() {
  prepararMembros();

  $("#stat-contatos").textContent = membros.length;
  $("#stat-areas").textContent = areas.length;

  renderQuicknav();
  atualizar();
  configurarEventos();
}

document.addEventListener("DOMContentLoaded", iniciar);
