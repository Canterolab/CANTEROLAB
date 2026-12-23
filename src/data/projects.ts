export type ProjectStatus = "planejado" | "em-andamento" | "concluido";

export type ProjectStep = { label: "Problema" | "Abordagem" | "Resultado"; text: string };

export type Project = {
  slug: string;
  title: string;
  /** Tipo do estudo de caso (ex.: "Inventário de TI"). Vazio = ainda sem descrição. */
  kind?: string;
  description?: string;
  steps: ProjectStep[];
  status?: ProjectStatus;
  stack: string[];
  /** Imagem padronizada 16:10 em public/images/projects/<slug>@1x|@2x.(webp|avif). */
  image: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "atlas",
    title: "Atlas",
    kind: "Inventário de TI",
    description:
      "Portal para controlar o parque de equipamentos de TI, da requisição à entrega com termo de responsabilidade assinado.",
    steps: [
      {
        label: "Problema",
        text: "Controle do parque de equipamentos de TI espalhado em planilhas e e-mails.",
      },
      {
        label: "Abordagem",
        text: "Portal com requisição, aprovação e entrega com termo de responsabilidade assinado.",
      },
    ],
    status: "em-andamento",
    stack: ["SQL Server", "Python", "Flask"],
    image: "atlas",
  },
  {
    slug: "zenvik",
    title: "Zenvik",
    kind: "Dashboard de Suporte",
    description:
      "Dashboard em Flask que integra Excel, SQL Server e a API do TomTicket para acompanhar a operação de suporte.",
    steps: [
      {
        label: "Abordagem",
        text: "Dashboard em Flask que integra Excel, SQL Server e a API do TomTicket para acompanhar a operação de suporte.",
      },
    ],
    status: "em-andamento",
    stack: ["Python", "Flask", "SQL Server", "Excel"],
    image: "zenvik",
  },
  {
    slug: "orbitcx",
    title: "OrbitCX",
    // TODO(Alef): completar com problema, abordagem e stack reais do OrbitCX.
    // Não há descrição deste projeto no repositório hoje (só nome e capa);
    // o texto abaixo é um placeholder genérico e não deve ir ao ar como fato.
    description:
      "Projeto do Lab em definição — problema, abordagem e stack ainda a confirmar.",
    steps: [
      {
        label: "Abordagem",
        text: "Projeto do Lab em definição — problema, abordagem e stack ainda a confirmar pelo Alef.",
      },
    ],
    status: "planejado",
    stack: [],
    image: "orbitcx",
  },
  {
    slug: "argos-security",
    title: "Argos Security",
    kind: "Segurança",
    description:
      "Auditoria de segurança e integridade de projetos Python, SQL Server e IA antes do deploy.",
    steps: [
      {
        label: "Problema",
        text: "Código e scripts SQL indo para produção sem uma revisão de segurança padronizada.",
      },
      {
        label: "Abordagem",
        text: "Auditoria automática de projetos Python, SQL Server e IA antes do deploy.",
      },
    ],
    status: "em-andamento",
    stack: ["Python", "SQL Server", "IA"],
    image: "argos-security",
  },
  {
    slug: "canterolab-office",
    title: "CanteroLab Office",
    kind: "Agentes de IA",
    description: "Escritório virtual local com dois agentes de IA, Python, SQLite e Slack, com missões identificadas e validação humana.",
    steps: [
      { label: "Problema", text: "Copiar conversas entre assistentes e perder o registro das missões." },
      { label: "Abordagem", text: "Interface local HD-2D, fila em SQLite e transporte pelo Slack, com resposta na thread e ID." },
    ],
    status: "em-andamento",
    stack: ["Python", "SQLite", "Slack", "IA"],
    image: "canterolab-office",
    href: "/artigos/ia/escritorio-virtual-dois-agentes",
  },
  {
    slug: "orbita-51",
    title: "Órbita 51",
    kind: "Estudo SQL, Python e IA",
    description: "Projeto de estudo com PostgreSQL, Python e IA usando dados astronômicos reais.",
    steps: [
      { label: "Problema", text: "Praticar SQL, Python e IA num domínio real, fora do ERP." },
      { label: "Abordagem", text: "Modelagem PostgreSQL, ETL Python e Text-to-SQL com dados astronômicos." },
    ],
    status: "em-andamento",
    stack: ["PostgreSQL", "Python", "IA"],
    image: "orbita-51",
  },
];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  planejado: "Planejado",
  "em-andamento": "Em andamento",
  concluido: "Concluído",
};
