
/* =====================================================
   DIRETÓRIO DE CONTATOS
   Gabinete Estadual DeMolay Ceará
   Gestão Unidos pelo Propósito 2026/2027
===================================================== */

const CONFIG = {
  gestao: "2026/2027",
  titulo: "Unidos pelo",
  subtitulo: "Propósito.",
  logo: "assets/emblema.webp",
  areaDestaque: "Mestres Conselheiros Estaduais",
  ddi: "55"
};

const $ = (id) => document.getElementById(id);

const elementos = {
  container: $("directory-container"),
  busca: $("search"),
  limpar: $("clear-btn"),
  filtro: $("filter-btn"),
  painel: $("filter-panel"),
  opcoes: $("filter-options"),
  indicador: document.querySelector(".filter-dot"),
  etiqueta: $("filter-badge"),
  resultado: $("result-count"),
  toast: $("toast")
};

const estado = {
  termo: "",
  area: "all"
};

const icones = {
  whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3.2-.3.6-1 .1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.7 4.3 3.8.6.3 1.1.4 1.4.5.6.2 1.1.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`,

  telefone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>`,

  copiar: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,

  salvar: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6m3-3h-6"/></svg>`
};

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

function somenteNumeros(valor) {
  return String(valor || "").replace(/\D/g, "");
}

function formatarTelefone(numero) {
  const n = somenteNumeros(numero);

  if (n.length === 11) {
    return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
  }

  if (n.length === 10) {
    return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  }

  return numero || "";
}

/* DADOS DOS MEMBROS */

const membros = (typeof MEMBROS !== "undefined" ? MEMBROS : [])
  .map((membro, indice) => {
    const ddi = somenteNumeros(membro.ddi || CONFIG.ddi);
    const digitos = somenteNumeros(membro.digitos || membro.telefone);
    const nacional = ddi === CONFIG.ddi;

    return {
      ...membro,
      nome: String(membro.nome || "").trim(),
      cargo: String(membro.cargo || "").trim(),
      area: String(membro.area || "Outros").trim(),
      ddi,
      digitos,
      telefone: nacional
        ? formatarTelefone(digitos)
        : String(membro.telefone || digitos),
      ordem: indice,
      busca: normalizar([
        membro.nome,
        membro.cargo,
        membro.area,
        membro.telefone,
        membro.detalhe
      ].join(" "))
    };
  });

const areas = [
  ...new Set(membros.map(membro => membro.area))
].sort((a, b) => {
  if (a === CONFIG.areaDestaque) return -1;
  if (b === CONFIG.areaDestaque) return 1;
  return 0;
});

/* CABEÇALHO */

function configurarCabecalho() {
  $("eyebrow").textContent = `ORDEM DeMolay · GESTÃO ${CONFIG.gestao}`;
  $("title").textContent = CONFIG.titulo;
  $("subtitle").textContent = CONFIG.subtitulo;
  $("logo").src = CONFIG.logo;

  $("footer-copy").textContent =
    `© ${CONFIG.gestao} Gabinete Estadual da Ordem DeMolay do Estado do Ceará.`;

  $("stat-contatos").textContent = membros.length;
  $("stat-areas").textContent = areas.length;
}

/* BUSCA */

function filtrarMembros() {
  const termos = normalizar(estado.termo)
    .split(/\s+/)
    .filter(Boolean);

  return membros.filter(membro => {
    const areaCorreta =
      estado.area === "all" || membro.area === estado.area;

    if (!areaCorreta) return false;

    return termos.every(termo => {
      const numero = somenteNumeros(termo);

      if (numero.length >= 3 && /^\d+$/.test(numero)) {
        return membro.digitos.includes(numero);
      }

      return membro.busca.includes(termo);
    });
  });
}

/* DESTAQUE DOS TERMOS PESQUISADOS */

function destacar(texto) {
  const original = String(texto || "");
  const termos = normalizar(estado.termo)
    .split(/\s+/)
    .filter(termo => termo && !/^\d+$/.test(termo));

  if (!termos.length) return escapar(original);

  let resultado = escapar(original);

  termos.forEach(termo => {
    const seguro = termo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    resultado = resultado.replace(
      new RegExp(`(${seguro})`, "gi"),
      "<mark>$1</mark>"
    );
  });

  return resultado;
}

/* ORGANIZAÇÃO DOS CARGOS */

function prioridadeCargo(cargo) {
  const texto = normalizar(cargo);

  if (texto === "mestre conselheiro estadual") return 0;
  if (texto.includes("adjunto")) return 1;
  if (texto.startsWith("secretario")) return 2;

  return 3;
}

/* CARTÕES DE CONTATO */

function criarCartao(membro, destaque, indice) {
  const nome = escapar(membro.nome);
  const telefone = escapar(membro.telefone);
  const numeroCompleto = `${membro.ddi}${membro.digitos}`;

  const classes = ["card"];

  if (destaque) classes.push("card--featured");

  if (!destaque && prioridadeCargo(membro.cargo) <= 2) {
    classes.push("card--lead");
  }

  const botoes = membro.digitos
    ? `
      <div class="card-phone">
        <span class="num">${telefone}</span>

        <button
          type="button"
          class="copy-btn"
          data-copy="${telefone}"
          aria-label="Copiar telefone de ${nome}">
          ${icones.copiar}
          <span>Copiar</span>
        </button>
      </div>

      <div class="card-actions">
        <a
          class="btn btn-wa"
          href="https://wa.me/${numeroCompleto}"
          target="_blank"
          rel="noopener noreferrer">
          ${icones.whatsapp}
          <span>WhatsApp</span>
        </a>

        <a
          class="btn btn-call"
          href="tel:+${numeroCompleto}">
          ${icones.telefone}
          <span>Ligar</span>
        </a>

        <button
          type="button"
          class="btn btn-save"
          data-indice="${membro.ordem}">
          ${icones.salvar}
          <span>Salvar contato</span>
        </button>
      </div>
    `
    : `<p class="no-phone">Telefone não informado</p>`;

  return `
    <article class="${classes.join(" ")}" style="--i:${indice}">
      <p class="card-cargo">${destacar(membro.cargo)}</p>
      <h3 class="card-nome">${destacar(membro.nome)}</h3>

      ${membro.detalhe ? `
        <div class="card-tags">
          <span class="tag">${escapar(membro.detalhe)}</span>
        </div>
      ` : ""}

      ${botoes}
    </article>
  `;
}

/* DIRETÓRIO */

function renderizarDiretorio() {
  const encontrados = filtrarMembros();

  elementos.resultado.textContent =
    encontrados.length === 1
      ? "1 contato encontrado"
      : `${encontrados.length} contatos encontrados`;

  if (!encontrados.length) {
    elementos.container.innerHTML = `
      <div class="empty">
        <p>Nenhum contato encontrado.</p>

        <p class="empty-hint">
          Tente pesquisar por outro nome, cargo ou telefone.
        </p>

        <button type="button" class="btn btn-call" id="reset-btn">
          Limpar busca e filtros
        </button>
      </div>
    `;

    $("reset-btn").addEventListener("click", resetar);
    atualizarAtalhos();
    return;
  }

  let contador = 0;

  elementos.container.innerHTML = areas.map(area => {
    const lista = encontrados
      .filter(membro => membro.area === area)
      .sort((a, b) =>
        prioridadeCargo(a.cargo) - prioridadeCargo(b.cargo) ||
        a.ordem - b.ordem
      );

    if (!lista.length) return "";

    const destaque = area === CONFIG.areaDestaque;

    const id = `area-${normalizar(area).replace(/[^a-z0-9]+/g, "-")}`;

    const cartoes = lista.map(membro =>
      criarCartao(membro, destaque, contador++)
    ).join("");

    return `
      <section class="section" id="${id}">
        <div class="section-head">
          <p class="section-eyebrow">
            ${lista.length} ${lista.length === 1 ? "contato" : "contatos"}
          </p>

          <h2>${escapar(area)}</h2>
        </div>

        <div class="grid ${destaque ? "grid--featured" : ""}">
          ${cartoes}
        </div>
      </section>
    `;
  }).join("");

  atualizarAtalhos();
  revelarCartoes();
}

/* FILTROS */

function renderizarFiltros() {
  const opcoes = [
    ["all", "Todas as áreas", membros.length],
    ...areas.map(area => [
      area,
      area,
      membros.filter(m => m.area === area).length
    ])
  ];

  elementos.opcoes.innerHTML = opcoes.map(([valor, nome, total]) => `
    <button
      type="button"
      role="radio"
      class="filter-option ${estado.area === valor ? "active" : ""}"
      data-area="${escapar(valor)}"
      aria-checked="${estado.area === valor}">
      <span>${escapar(nome)}</span>
      <span class="count">${total}</span>
    </button>
  `).join("");

  const ativo = estado.area !== "all";

  elementos.etiqueta.textContent = ativo ? estado.area : "Todas";
  elementos.indicador.hidden = !ativo;

  elementos.filtro.setAttribute(
    "aria-label",
    ativo ? `Filtro atual: ${estado.area}` : "Filtrar por área"
  );
}

function abrirFiltro(abrir) {
  elementos.painel.hidden = !abrir;

  elementos.filtro.setAttribute(
    "aria-expanded",
    String(abrir)
  );

  if (abrir) {
    elementos.opcoes
      .querySelector('[aria-checked="true"]')
      ?.focus();
  }
}

/* ATALHOS DE ÁREA */

function atualizarAtalhos() {
  const nav = $("quicknav");

  const secoes = [
    ...elementos.container.querySelectorAll(".section")
  ];

  nav.hidden = secoes.length < 2;

  nav.innerHTML = secoes.map(secao => {
    const titulo = secao.querySelector("h2").textContent;
    const total = secao.querySelectorAll(".card").length;

    return `
      <a href="#${secao.id}" class="chip" data-alvo="${secao.id}">
        ${escapar(titulo)}
        <span>${total}</span>
      </a>
    `;
  }).join("");
}

/* ANIMAÇÃO DOS CARTÕES */

function revelarCartoes() {
  const cartoes = elementos.container.querySelectorAll(".card");

  if (!("IntersectionObserver" in window)) {
    cartoes.forEach(cartao => cartao.classList.add("is-visible"));
    return;
  }

  const observador = new IntersectionObserver((entradas, observer) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.08 });

  cartoes.forEach(cartao => observador.observe(cartao));
}

/* COPIAR TELEFONE */

async function copiarTelefone(numero) {
  try {
    await navigator.clipboard.writeText(numero);
    return true;
  } catch {
    const campo = document.createElement("textarea");

    campo.value = numero;
    campo.style.position = "fixed";
    campo.style.opacity = "0";

    document.body.appendChild(campo);
    campo.select();

    let sucesso = false;

    try {
      sucesso = document.execCommand("copy");
    } catch {
      sucesso = false;
    }

    campo.remove();

    return sucesso;
  }
}

/* SALVAR CONTATO */

function gerarVcard(membro) {
  const partes = membro.nome.split(" ");
  const sobrenome = partes.pop();
  const nomes = partes.join(" ");

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${sobrenome};${nomes};;;`,
    `FN:${membro.nome}`,
    "ORG:Gabinete Estadual DeMolay Ceará",
    `TITLE:${membro.cargo}`,
    `TEL;TYPE=CELL:+${membro.ddi}${membro.digitos}`,
    `NOTE:${membro.area} - Gestão ${CONFIG.gestao}`,
    "END:VCARD"
  ].join("\r\n");
}

function salvarContato(membro) {
  if (!membro) return;

  const arquivo = new Blob(
    [gerarVcard(membro)],
    { type: "text/vcard;charset=utf-8" }
  );

  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${membro.nome}.vcf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 3000);

  mostrarToast(
    `Contato de ${membro.nome.split(" ")[0]} preparado.`
  );
}

/* AVISOS */

let temporizadorToast;

function mostrarToast(mensagem) {
  elementos.toast.textContent = mensagem;
  elementos.toast.classList.add("show");

  clearTimeout(temporizadorToast);

  temporizadorToast = setTimeout(() => {
    elementos.toast.classList.remove("show");
  }, 2200);
}

/* LIMPAR BUSCA E FILTROS */

function resetar() {
  estado.termo = "";
  estado.area = "all";

  elementos.busca.value = "";
  elementos.limpar.hidden = true;

  renderizarFiltros();
  renderizarDiretorio();

  elementos.busca.focus();
}

/* EVENTOS DA BUSCA */

elementos.busca.addEventListener("input", () => {
  estado.termo = elementos.busca.value;
  elementos.limpar.hidden = !estado.termo;

  renderizarDiretorio();
});

elementos.busca.addEventListener("keydown", evento => {
  if (evento.key === "Escape") resetar();

  if (evento.key === "Enter") {
    elementos.busca.blur();
  }
});

elementos.limpar.addEventListener("click", resetar);

/* EVENTOS DOS FILTROS */

elementos.filtro.addEventListener("click", evento => {
  evento.stopPropagation();
  abrirFiltro(elementos.painel.hidden);
});

elementos.opcoes.addEventListener("click", evento => {
  const botao = evento.target.closest(".filter-option");

  if (!botao) return;

  estado.area = botao.dataset.area;

  renderizarFiltros();
  renderizarDiretorio();
  abrirFiltro(false);
});

document.addEventListener("click", evento => {
  if (
    !elementos.painel.hidden &&
    !evento.target.closest(".search-wrap")
  ) {
    abrirFiltro(false);
  }
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && !elementos.painel.hidden) {
    abrirFiltro(false);
  }

  const digitando = /INPUT|TEXTAREA|SELECT/.test(
    document.activeElement?.tagName || ""
  );

  if (evento.key === "/" && !digitando) {
    evento.preventDefault();
    elementos.busca.focus();

    $("controls").scrollIntoView({
      behavior: "smooth"
    });
  }
});

/* AÇÕES DOS CARTÕES */

elementos.container.addEventListener("click", async evento => {
  const botaoCopiar = evento.target.closest(".copy-btn");

  if (botaoCopiar) {
    const sucesso = await copiarTelefone(
      botaoCopiar.dataset.copy
    );

    if (sucesso) {
      botaoCopiar.querySelector("span").textContent = "Copiado!";
      botaoCopiar.classList.add("copied");

      mostrarToast("Número copiado!");

      setTimeout(() => {
        botaoCopiar.querySelector("span").textContent = "Copiar";
        botaoCopiar.classList.remove("copied");
      }, 1800);
    } else {
      mostrarToast("Não foi possível copiar o número.");
    }

    return;
  }

  const botaoSalvar = evento.target.closest(".btn-save");

  if (botaoSalvar) {
    const membro = membros[
      Number(botaoSalvar.dataset.indice)
    ];

    salvarContato(membro);
  }
});

/* NAVEGAÇÃO ENTRE ÁREAS */

$("quicknav").addEventListener("click", evento => {
  const atalho = evento.target.closest(".chip");

  if (!atalho) return;

  evento.preventDefault();

  document.getElementById(atalho.dataset.alvo)?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* VOLTAR AO TOPO E BARRA DE BUSCA */

const botaoTopo = $("fab-top");
const controles = $("controls");

window.addEventListener("scroll", () => {
  const mostrar = window.scrollY > 300;

  /* Classe compatível com o CSS */
  botaoTopo.classList.toggle("visible", mostrar);

  controles.classList.toggle(
    "is-stuck",
    window.scrollY > 100
  );
}, { passive: true });

botaoTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* INICIALIZAÇÃO */

configurarCabecalho();
renderizarFiltros();
renderizarDiretorio();
