
/*
 * DIRETÓRIO DE CONTATOS
 * Gabinete Estadual da Ordem DeMolay do Ceará
 * Gestão Unidos pelo Propósito 2026/2027
 *
 * Para atualizar um contato, altere os campos:
 * nome, cargo, area, telefone e digitos.
 *
 * telefone: número formatado para exibição.
 * digitos: DDD + número, somente números.
 *
 * Se o telefone não estiver preenchido, os botões
 * de WhatsApp, ligação e cópia não serão exibidos.
 */

const MEMBROS = [

  // MESTRES CONSELHEIROS ESTADUAIS

  {
    nome: "Salomão Freitas Torres de Melo",
    cargo: "Mestre Conselheiro Estadual",
    area: "Mestres Conselheiros Estaduais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Enzo Hariel Ferreira Gaspar",
    cargo: "Mestre Conselheiro Estadual Adjunto",
    area: "Mestres Conselheiros Estaduais",
    telefone: "",
    digitos: ""
  },

  // SECRETARIA GERAL

  {
    nome: "Erick de Oliveira Moura",
    cargo: "Secretário Geral",
    area: "Secretaria Geral",
    telefone: "",
    digitos: ""
  },

  // SECRETARIA DE PROJETOS

  {
    nome: "Davi Alves Moreira",
    cargo: "Secretário de Projetos",
    area: "Secretaria de Projetos",
    telefone: "",
    digitos: ""
  },
  {
    nome: "João Manoel Viana Vasconcelos",
    cargo: "Secretário de Projetos",
    area: "Secretaria de Projetos",
    telefone: "",
    digitos: ""
  },

  // SECRETARIA DE RITUALÍSTICA

  {
    nome: "Iuly Kaik Carvalho de Oliveira",
    cargo: "Secretário de Ritualística",
    area: "Secretaria de Ritualística",
    telefone: "",
    digitos: ""
  },
  {
    nome: "José Enzo Soares Rosa de Carvalho",
    cargo: "Secretário de Ritualística",
    area: "Secretaria de Ritualística",
    telefone: "",
    digitos: ""
  },

  // ORGANIZAÇÕES AFILIADAS

  {
    nome: "Gabriel Leite Medeiros",
    cargo: "Secretário de Organizações Afiliadas",
    area: "Organizações Afiliadas",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Pedro Cauã Mota Sales",
    cargo: "Secretário de Organizações Afiliadas",
    area: "Organizações Afiliadas",
    telefone: "",
    digitos: ""
  },

  // AÇÃO SOCIAL

  {
    nome: "Ayslan de Araújo Ferreira",
    cargo: "Secretário de Ação Social",
    area: "Ação Social",
    telefone: "",
    digitos: ""
  },
  {
    nome: "João Felipe Freitas Melo",
    cargo: "Secretário de Ação Social",
    area: "Ação Social",
    telefone: "",
    digitos: ""
  },

  // COMUNICAÇÃO E MARKETING

  {
    nome: "Erick Sousa das Virgens",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Ibrahim de Matos Souza",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "",
    digitos: ""
  },
  {
    nome: "João Pedro Ferreira Dias",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Wallace de Araújo Lima",
    cargo: "Secretário de Comunicação e Marketing",
    area: "Comunicação e Marketing",
    telefone: "",
    digitos: ""
  },

  // ADMINISTRAÇÃO DE OURO

  {
    nome: "José Jocélio da Silva Oliveira",
    cargo: "Coordenador da ADM de Ouro",
    area: "ADM de Ouro",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Mario Henrique da Silva Araújo",
    cargo: "Coordenador da ADM de Ouro",
    area: "ADM de Ouro",
    telefone: "",
    digitos: ""
  },

  // CERTIFICADO DE REFERÊNCIA ESTADUAL

  {
    nome: "Antônio Carlos da Silva Prudente",
    cargo: "Coordenador dos CREs",
    area: "Certificado de Referência Estadual",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Kauã da Silva Moreira de Moura",
    cargo: "Coordenador dos CREs",
    area: "Certificado de Referência Estadual",
    telefone: "",
    digitos: ""
  },

  // CAMPANHAS NACIONAIS

  {
    nome: "Gabriel Silva Oliveira",
    cargo: "Assessor das Campanhas Nacionais",
    area: "Campanhas Nacionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Kalil Gonçalves Figueirôa",
    cargo: "Assessor das Campanhas Nacionais",
    area: "Campanhas Nacionais",
    telefone: "",
    digitos: ""
  },

  // MESTRES CONSELHEIROS REGIONAIS
  // Mantidos ao final do diretório.

  {
    nome: "João Kalleb Luna da Silva",
    cargo: "Mestre Conselheiro Regional — 1ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Tiago Renan Uchôa",
    cargo: "Mestre Conselheiro Regional — 2ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Pyêtro Silva Santana",
    cargo: "Mestre Conselheiro Regional — 3ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Davi Nikadson Ridla",
    cargo: "Mestre Conselheiro Regional — 4ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Rômulo Eduardo Cardeal Chaves Maia",
    cargo: "Mestre Conselheiro Regional — 5ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Murilo Enzo Rodrigues Pinto",
    cargo: "Mestre Conselheiro Regional — 6ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  },
  {
    nome: "Ian Oliveira de Lima",
    cargo: "Mestre Conselheiro Regional — 7ª Região",
    area: "Mestres Conselheiros Regionais",
    telefone: "",
    digitos: ""
  }

];
