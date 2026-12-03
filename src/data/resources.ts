export type ResourceCategory =
  | "Curso"
  | "Livro"
  | "Site"
  | "Ferramenta"
  | "Documentação"
  | "Canal"
  | "Comunidade";

export type Resource = {
  name: string;
  category: ResourceCategory;
  description: string;
  reason: string;
  href: string;
  tags: string[];
};

export const resources: Resource[] = [
  {
    name: "Gravar consultas avançadas do Transact-SQL",
    category: "Curso",
    description:
      "Roteiro da Microsoft Learn sobre objetos temporários, operadores de conjunto, funções de janela e transformação de dados.",
    reason:
      "organiza recursos avançados de T-SQL em módulos curtos e aplicáveis a consultas do dia a dia.",
    href: "https://learn.microsoft.com/pt-br/training/paths/write-advanced-transact-sql-queries/",
    tags: ["SQL Server", "T-SQL", "Avançado"],
  },
  {
    name: "Tutorial oficial do Python",
    category: "Documentação",
    description:
      "Introdução prática à linguagem, passando por estruturas de dados, módulos, entrada e saída, erros e classes.",
    reason:
      "é uma referência direta da linguagem e funciona bem tanto como trilha inicial quanto para consultas posteriores.",
    href: "https://docs.python.org/pt-br/3/tutorial/",
    tags: ["Python", "Fundamentos", "Referência"],
  },
  {
    name: "Introdução aos aplicativos e agentes de IA no Azure",
    category: "Curso",
    description:
      "Roteiro da Microsoft Learn sobre IA e agentes generativos no Azure, incluindo análise de texto, fala, visão computacional, extração de informações e recuperação de conhecimento.",
    reason:
      "introduz IA e agentes com módulos curtos e aplicáveis, do básico ao uso de agentes no Microsoft Foundry.",
    href: "https://learn.microsoft.com/pt-br/training/paths/get-started-with-artificial-intelligence-on-azure/",
    tags: ["IA", "Azure", "Iniciante"],
  },
];
