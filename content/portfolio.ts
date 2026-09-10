export const profile = {
  name: "Lucas Abreu Estrela",
  shortName: "Lucas Estrela",
  role: "Desenvolvedor Full Stack",
  location: "Cuiabá, MT · Brasil",
  email: "l1abreuestrela@gmail.com",
  github: "https://github.com/LucasEstrela-FullStack",
  linkedin: "https://www.linkedin.com/in/lucas-abreu-estrela/",
};

export const navigation = [
  { href: "/", label: "Início", icon: "home" },
  { href: "/projetos", label: "Projetos", icon: "projects" },
  { href: "/experiencia", label: "Experiência", icon: "experience" },
  { href: "/tecnologias", label: "Tecnologias", icon: "tools" },
  { href: "/sobre", label: "Sobre", icon: "about" },
  { href: "/contato", label: "Contato", icon: "contact" },
] as const;

export type Project = {
  slug: "airmetrics" | "agropulse" | "let-me-ask";
  name: string;
  category: string;
  description: string;
  technologies: string[];
  href: string;
};

export const projects: Project[] = [
  {
    slug: "airmetrics",
    name: "AirMetrics",
    category: "NASA Space Apps · 2025",
    description:
      "Qualidade do ar, mapas e comunidade em um aplicativo mobile. Protótipo com indicadores simulados, construído para o NASA Space Apps Challenge.",
    technologies: ["React Native", "Expo", "TypeScript"],
    href: `${profile.github}/AirMetrics`,
  },
  {
    slug: "agropulse",
    name: "AgroPulse",
    category: "CopernicusLAC Hackathon · 2026",
    description:
      "Dados de satélite e inteligência artificial para apoiar decisões no campo. Projeto em equipe desenvolvido no CopernicusLAC Panama Hackathon.",
    technologies: ["Next.js", "Mapbox", "TypeScript"],
    href: `${profile.github}/AgroPulse`,
  },
  {
    slug: "let-me-ask",
    name: "Let Me Ask",
    category: "Web · Perguntas e respostas",
    description:
      "Salas de perguntas com uma interface em React e uma API em Fastify. PostgreSQL e pgvector compõem a camada de dados.",
    technologies: ["React", "Fastify", "PostgreSQL"],
    href: `${profile.github}/Let-Me-Ask-BackEnd`,
  },
];

export const experience = [
  {
    period: "AGO 2026 — ATUAL",
    title: "Desenvolvedor Full Stack · WCOGEO",
    description:
      "Desenvolvimento de soluções internas, integrações e automações para geotecnologia e infraestrutura. APIs com Node.js e Fastify, dashboards em React e dados em PostgreSQL.",
  },
  {
    period: "ABR — JUL 2026",
    title: "Analista de Sistemas · oneinsight",
    description:
      "Validação funcional e de APIs REST, investigação de falhas e acompanhamento de correções entre homologação e produção, em colaboração com desenvolvimento e QA.",
  },
  {
    period: "NOV 2024 — MAR 2026",
    title: "Sistemas · Agro Amazônia",
    description:
      "Trajetória de Aprendiz em TI Sistemas a Assistente de Suporte a Sistemas. Sustentação do TOTVS Protheus, ADVPL, SQL, integrações e apoio a testes e entregas.",
  },
  {
    period: "OUT 2023 — DEZ 2024",
    title: "Líder de Eletrônica e Desenvolvedor · FIRST",
    description:
      "Programação de robôs em Java, integração de sensores e eletrônica, testes e documentação nas equipes MTech e TuiuTech.",
  },
];

export const toolGroups = [
  {
    title: "Interfaces",
    description: "Aplicações para navegador e celular.",
    tools: ["TypeScript", "React", "Next.js", "React Native", "Expo"],
  },
  {
    title: "APIs e integrações",
    description: "Regras de negócio e sistemas conectados.",
    tools: ["Node.js", "Fastify", "PHP / Laravel", "TOTVS Protheus", "ADVPL"],
  },
  {
    title: "Dados",
    description: "Modelagem, consultas e persistência.",
    tools: ["PostgreSQL", "MySQL", "SQL Server", "Prisma", "Supabase"],
  },
  {
    title: "Fluxo de trabalho",
    description: "Versionamento, validação e entrega.",
    tools: ["Git", "GitHub", "GitLab", "Postman", "Docker"],
  },
];
