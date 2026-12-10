
/*
 * Diretório de contatos — Gabinete Estadual da Ordem DeMolay do Ceará
 * Gestão Unidos pelo Propósito 2026/2027
 *
 * nome      → nome completo
 * cargo     → cargo exibido no card
 * area      → seção do diretório
 * detalhe   → etiqueta opcional
 * telefone  → telefone formatado
 * digitos   → DDD + número, somente números
 */

const MEMBROS = [
  // Mestres Conselheiros Estaduais
  {
    nome: "Salomão Freitas Torres de Melo",
    cargo: "Mestre Conselheiro Estadual",
    area: "Mestres Conselheiros Estaduais",
    telefone: "(88) 8127-1269",
    digitos: "8881271269"
  },
  {
    nome: "Enzo Hariel Ferreira Gaspar",
    cargo: "Mestre Conselheiro Estadual Adjunto",
    area: "Mestres Conselheiros Estaduais",
    telefone: "(88) 9799-7491",
    digitos: "8897997491"
  },

  // Secretaria Geral
  {
    nome: "Erick de Oliveira Moura",
    cargo: "Secretário Geral",
    area: "Secretaria Geral",
    telefone: "(88) 9708-0342",
    digitos: "8897080342"
  },

  // Secretaria de Projetos
  {
    nome: "Davi Alves Moreira",
    cargo: "Secretário de Projetos",
    area: "Secretaria de Projetos",
    telefone: "(88) 9718-5427",
    digitos: "8897185427"
  },
  {
    nome: "João Manoel Viana Vasconcelos",
    cargo: "Secretário de Projetos",
    area: "Secretaria de Projetos",
    telefone: "(88) 8149-5593",
    digitos: "8881495593"
  },

  // Secretaria de Ritualística
  {
    nome: "Iuly Kaik Carvalho de Oliveira",
    cargo: "Secretário de Ritualística",
    area: "Secretaria de Ritualística",
    telefone: "(88) 92158-1232",
    digitos: "88921581232"
  },
  {
    nome: "José Enzo Soares Rosa de Carvalho",
    cargo: "Secretário de Ritualística",
    area: "Secretaria de Ritualística",
    telefone: "(88) 8169-6218",
    digitos: "8881696218"
  },

  // Organizações Afiliadas
  {
    nome: "Gabriel Leite Medeiros",
    cargo: "Secretário de Organizações Afiliadas",
    area: "Organizações Afiliadas",
    telefone: "(88) 8185-0656",
    digitos: "8881850656"
  },
  {
    nome: "Pedro Cauã Mota Sales",
    cargo: "Secretário de Organizações Afiliadas",
    area: "Organizações Afiliadas",
    telefone: "(85) 9634-5334",
    digitos: "8596345334"
  },

  // Ação Social
  {
    nome: "Ayslan de Araújo Ferreira",
    cargo: "Secretário de Ação Social",
    area: "Ação Social",
    telefone: "(88) 9279-8770",
    digitos: "8892798770"
  },
  {
    nome: "João Felipe Freitas Melo",
    cargo: "Secretário de Ação Social",
    area: "Ação Social",
    telefone: "(88) 9694-4516",
    digitos: "8896944516"
  },

  // Comunicação e Marketing
  {
    nome: "Erick Sousa das Virgens",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "(88) 8848-0652",
    digitos: "8888480652"
  },
  {
    nome: "Ibrahim de Matos Souza",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "(88) 9714-8948",
    digitos: "8897148948"
  },
  {
    nome: "João Pedro Ferreira Dias",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "(88) 8882-5809",
    digitos: "8888825809"
  },
  {
    nome: "Wallace de Araújo Lima",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "(88) 8178-8667",
    digitos: "8881788667"
  },

  // ADM de Ouro
  {
    nome: "José Jocélio da Silva Oliveira",
    cargo: "Coordenador da ADM de Ouro",
    area: "ADM de Ouro",
    telefone: "(88) 9236-6150",
    digitos: "8892366150"
  },
  {
    nome: "Mario Henrique da Silva Araújo",
    cargo: "Coordenador da ADM de Ouro",
    area: "ADM de Ouro",
    telefone: "(88) 9688-0108",
    digitos: "8896880108"
  },

  // Certificado de Referência Estadual
  {
    nome: "Antônio Carlos da Silva Prudente",
    cargo: "Coordenador dos CREs",
    area: "Certificado de Referência Estadual",
    telefone: "(88) 8227-2644",
    digitos: "8882272644"
  },
  {
    nome: "Kauã da Silva Moreira de Moura",
    cargo: "Coordenador dos CREs",
    area: "Certificado de Referência Estadual",
    telefone: "(88) 9996-7353",
    digitos: "8899967353"
  },

  // Campanhas Nacionais
  {
    nome: "Gabriel Silva Oliveira",
    cargo: "Assessor das Campanhas Nacionais",
    area: "Campanhas Nacionais",
    telefone: "(88) 9660-2319",
    digitos: "8896602319"
  },
  {
    nome: "Kalil Gonçalves Figueirôa",
    cargo: "Assessor das Campanhas Nacionais",
    area: "Campanhas Nacionais",
    telefone: "(88) 9645-0751",
    digitos: "8896450751"
  },

  // Mestres Conselheiros Regionais — manter esta seção por último
  {
    nome: "João Kalleb Luna da Silva",
    cargo: "Mestre Conselheiro Regional — 1ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(85) 8124-1385",
    digitos: "8581241385"
  },
  {
    nome: "Tiago Renan Uchôa",
    cargo: "Mestre Conselheiro Regional — 2ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(88) 9848-4150",
    digitos: "8898484150"
  },
  {
    nome: "Pyêtro Silva Santana",
    cargo: "Mestre Conselheiro Regional — 3ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(88) 9717-7363",
    digitos: "8897177363"
  },
  {
    nome: "Davi Nikadson Ridla",
    cargo: "Mestre Conselheiro Regional — 4ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(88) 8818-2969",
    digitos: "8888182969"
  },
  {
    nome: "Rômulo Eduardo Cardeal Chaves Maia",
    cargo: "Mestre Conselheiro Regional — 5ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(88) 9748-2945",
    digitos: "8897482945"
  },
  {
    nome: "Murilo Enzo Rodrigues Pinto",
    cargo: "Mestre Conselheiro Regional — 6ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(88) 8843-9347",
    digitos: "8888439347"
  },
  {
    nome: "Ian Oliveira de Lima",
    cargo: "Mestre Conselheiro Regional — 7ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "(88) 9938-0543",
    digitos: "8899380543"
  }
];
