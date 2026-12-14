export const serviceCoverage = "Atendo on-line em todo o Brasil e no exterior.";

export const educationInstitutions = {
  current: "UniSenai — Centro Universitário",
  technical: "Fatec Senai Mato Grosso",
} as const;

export const profile = {
  name: "Lucas Abreu Estrela",
  shortName: "Lucas Estrela",
  role: "Desenvolvedor Full Stack",
  location: "Cuiabá, MT · Brasil",
  email: "l1abreuestrela@gmail.com",
  phone: "+55 65 98135-1565",
  // Sem mensagem pronta: quem chama escreve o próprio texto.
  whatsapp: "https://wa.me/5565981351565",
  github: "https://github.com/LucasEstrela-FullStack",
  linkedin: "https://www.linkedin.com/in/lucas-abreu-estrela/",
  lattes: "https://lattes.cnpq.br/1736536373772473",
};

// inMoreMenu: no celular, o item sai da barra inferior e vai para o menu "Mais".
export const navigation = [
  { href: "/", label: "Início", icon: "home", inMoreMenu: false },
  { href: "/projetos", label: "Projetos", icon: "projects", inMoreMenu: false },
  {
    href: "/experiencia",
    label: "Experiência",
    icon: "experience",
    inMoreMenu: true,
  },
  {
    href: "/tecnologias",
    label: "Tecnologias",
    icon: "tools",
    inMoreMenu: true,
  },
  { href: "/sobre", label: "Sobre", icon: "about", inMoreMenu: false },
  { href: "/eventos", label: "Eventos", icon: "events", inMoreMenu: true },
  { href: "/contato", label: "Contato", icon: "contact", inMoreMenu: false },
] as const;

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  href: string;
  caseStudy?: ProjectCaseStudy;
};

export type ProjectCaseStudy = {
  /** Título para busca e compartilhamento; o H1 continua sendo o nome. */
  seoTitle: string;
  context: string;
  implementation: string;
  source: string;
  frontend?: string;
  contribution?: string;
  related?: { label: string; href: string };
  example?: { title: string; description: string };
  status?: string;
  screenshots?: { src: string; width: number; height: number; alt: string }[];
};

export const featuredProjects: Project[] = [
  {
    slug: "adia",
    name: "ADIA Framework",
    category: "Pesquisa · Tutoria com IA",
    description:
      "Protótipo de pesquisa que ajusta o nível de ajuda de um tutor de álgebra a partir do desempenho do estudante em atividades feitas com e sem apoio.",
    technologies: ["Python", "FastAPI", "React", "Ollama"],
    href: `${profile.github}/ADIA-Framework-IA`,
    caseStudy: {
      seoTitle: "ADIA Framework: tutoria adaptativa com IA",
      context:
        "O ADIA Framework compara o desempenho do estudante na prática com dicas e em desafios feitos sem o tutor.",
      implementation:
        "O CognitiveLoop compara os acertos com e sem ajuda e considera a confiança declarada pelo estudante. Uma regra determinística define o teto de ajuda no ciclo seguinte. As dicas vão de perguntas sobre o raciocínio até exemplos análogos resolvidos, sem revelar a resposta do exercício avaliado.",
      contribution:
        "Criei o ADIA Framework para testar como um tutor de álgebra pode ajustar a ajuda ao desempenho de cada estudante.",
      example: {
        title: "Exemplo ilustrativo do CognitiveLoop",
        description:
          "Imagine um estudante com 90% de acertos com ajuda, 80% sem ajuda e confiança média de 80%. A diferença é de 10 pontos percentuais e a confiança coincide com o desempenho independente. Nesse cenário, a regra reduz o teto de ajuda em um nível, respeitando o nível mínimo.",
      },
      status:
        "O protótipo foi verificado com testes automatizados e alunos simulados. O piloto com estudantes está em preparação, sem coleta realizada até o estágio descrito no portal.",
      source: `${profile.github}/ADIA-Framework-IA#readme`,
      related: {
        label: "Ver o portal da pesquisa",
        href: `${profile.github}/ADIA-Framework`,
      },
    },
  },
  {
    slug: "rag-orchestration",
    name: "RAG Orchestration",
    category: "Engenharia de IA · RAG local",
    description:
      "Pipeline local que responde perguntas sobre PDFs, cita arquivo e página e permite repetir individualmente etapas que falham.",
    technologies: ["Python", "Ollama", "Qdrant", "Inngest"],
    href: `${profile.github}/rag-orchestration`,
    caseStudy: {
      seoTitle: "RAG Orchestration: consulta a PDFs com citações",
      context:
        "Usei geração aumentada por recuperação (RAG, do inglês retrieval-augmented generation) para consultar arquivos PDF localmente e conferir a origem de cada resposta.",
      implementation:
        "A ingestão divide o PDF por página e grava os vetores no Qdrant. Na consulta, a busca seleciona trechos relevantes e o Ollama gera a resposta com as fontes. O Inngest registra cada etapa e pode repetir apenas a etapa que falhou.",
      example: {
        title: "Do PDF à resposta",
        description:
          "Ao perguntar sobre um manual, a resposta aponta para o arquivo e as páginas usadas. Quando a busca não encontra trechos acima do limiar de relevância, a consulta retorna sem gerar uma resposta baseada em trechos insuficientes.",
      },
      source: `${profile.github}/rag-orchestration#readme`,
    },
  },
];

export const eventProjects: Project[] = [
  {
    slug: "gapwise",
    name: "GapWise",
    category: "Hackathon SESI Experience · 1º lugar em equipe",
    description:
      "Contribuí com a API de integração do protótipo da FiveWise para analisar afastamentos no trabalho. A equipe ficou em 1º lugar no Hackathon SESI Experience 2026.",
    technologies: [],
    href: "/eventos#hackathon-sesi-experience",
  },
  {
    slug: "sulco",
    name: "Sulco (Data Beat)",
    category: "NASA Space Apps Challenge · 2026 · 2º lugar em Cuiabá",
    description:
      "Projeto da equipe Data Beat que transforma anomalias de temperatura da NASA em áudio.",
    technologies: ["Next.js", "React", "TypeScript", "Web Audio API"],
    href: "https://github.com/KauaMarques-js/sulco",
    caseStudy: {
      seoTitle: "Sulco: dados climáticos em áudio no NASA Space Apps",
      context:
        "A equipe Data Beat desenvolveu o Sulco para o desafio The Earth Information Jukebox do NASA Space Apps Challenge 2026.",
      implementation:
        "A aplicação lê as anomalias de temperatura do NASA GISTEMP v4 e as transforma em áudio com a Web Audio API. O repositório mantém uma cópia dos dados para que a reprodução funcione quando a fonte externa estiver indisponível.",
      status:
        "Segundo lugar na classificação local de Cuiabá, conforme o relato público da participação.",
      source: "https://github.com/KauaMarques-js/sulco#readme",
      related: {
        label: "Ver a página oficial da equipe Data Beat",
        href: "https://www.spaceappschallenge.org/2026/find-a-team/data-beat/",
      },
    },
  },
  {
    slug: "hackalucas-sicredi",
    name: "Acompanhamento de pendências contábeis",
    category: "HackaLucas · Desafio Sicredi",
    description:
      "Protótipo que ficou em quarto lugar no HackStars Batch #4, voltado ao acompanhamento de pendências contábeis.",
    technologies: [],
    href: "/eventos#hackalucas",
  },
  {
    slug: "airmetrics",
    name: "AirMetrics",
    category: "NASA Space Apps · 2025",
    description:
      "Qualidade do ar, mapas e comunidade em um aplicativo mobile. Protótipo com indicadores simulados, 2º lugar da NASA Space Apps Cuiabá.",
    technologies: ["React Native", "Expo", "TypeScript"],
    href: `${profile.github}/AirMetrics`,
    caseStudy: {
      seoTitle: "AirMetrics: qualidade do ar no NASA Space Apps",
      context:
        "A equipe criou o AirMetrics no NASA Space Apps Challenge Cuiabá 2025 para explorar como apresentar informações sobre qualidade do ar em um aplicativo mobile.",
      implementation:
        "O protótipo reúne mapas e um espaço para a comunidade. Os indicadores de qualidade do ar são simulados para demonstrar a experiência do aplicativo.",
      status: "Segundo lugar no NASA Space Apps Challenge Cuiabá 2025.",
      source: `${profile.github}/AirMetrics`,
      related: {
        label: "Ver o relato e as fotos do evento",
        href: "/eventos#nasa-space-apps",
      },
    },
  },
  {
    slug: "agropulse",
    name: "AgroPulse",
    category: "CopernicusLAC Hackathon · 2026",
    description:
      "Dados de satélite e inteligência artificial para apoiar decisões no campo. Projeto em equipe desenvolvido no CopernicusLAC Panama Hackathon.",
    technologies: ["Next.js", "Mapbox", "TypeScript"],
    href: `${profile.github}/AgroPulse`,
    caseStudy: {
      seoTitle: "AgroPulse: dados de satélite no CopernicusLAC Hackathon",
      context:
        "Uma equipe brasileira propôs usar dados de observação da Terra para apoiar decisões de grandes produtores no CopernicusLAC Panama Hackathon 2026.",
      implementation:
        "A proposta combina dados de missões Sentinel com mapas temáticos. Entre os cenários descritos estão a identificação de áreas com menor vigor da vegetação e a priorização de pontos que precisam de inspeção em campo.",
      contribution:
        "Inscrevi a equipe no hackathon e participei do desenvolvimento do projeto.",
      status:
        "Projeto de equipe desenvolvido para o hackathon. Os benefícios agrícolas descritos fazem parte da proposta.",
      source: `${profile.github}/AgroPulse#readme`,
    },
  },
  {
    slug: "biolog",
    name: "BioLOG",
    category: "HackStars Batch #2 · 2026",
    description:
      "Protótipo de equipe para organizar a logística de entregas e malotes de uma farmácia de manipulação.",
    technologies: [],
    href: "/eventos#hackstars",
  },
  {
    slug: "hacker-hero-mobile",
    name: "Vaultix Security",
    category: "Hacker Hero · 2026",
    description:
      "Protótipo mobile construído em equipe, com foco em prevenção, educação e privacidade.",
    technologies: ["React Native", "Expo", "TypeScript"],
    href: `${profile.github}/Vaultix-Security`,
  },
  {
    slug: "frc",
    name: "FIRST Robotics",
    category: "Robótica · Java",
    description:
      "Programação para FIRST Robotics Competition, explorando navegação autônoma, trajetórias e controle com WPILib, PathPlanner e sensores.",
    technologies: ["Java", "WPILib", "PathPlanner"],
    href: `${profile.github}/FRC`,
  },
];

export const additionalProjects: Project[] = [
  {
    slug: "microservices",
    name: "Node.js Microservices",
    category: "Back-end · Arquitetura",
    description:
      "Projeto de pedidos e faturas com mensageria RabbitMQ, gateway Kong e rastreamento com OpenTelemetry e Jaeger. Inclui infraestrutura em Pulumi para AWS.",
    technologies: ["Fastify", "RabbitMQ", "OpenTelemetry", "Pulumi"],
    href: `${profile.github}/node-microservices-platform`,
    caseStudy: {
      seoTitle: "Node.js Microservices: pedidos, faturas e rastreamento",
      context:
        "O projeto explora como dividir pedidos e faturamento em serviços que podem evoluir de forma independente.",
      implementation:
        "Ao criar um pedido, o serviço publica um evento no RabbitMQ. O serviço de faturamento consome a mensagem e persiste a fatura. O Kong roteia as APIs e o OpenTelemetry com Jaeger permite acompanhar uma operação entre os serviços.",
      source: `${profile.github}/node-microservices-platform#readme`,
    },
  },
  {
    slug: "askdocs",
    name: "AskDocs",
    category: "Python · Ferramenta de terminal",
    description:
      "Consulta local a PDFs pelo terminal, com respostas que citam arquivo e página. A indexação recalcula apenas os trechos alterados.",
    technologies: ["Python", "Ollama", "ChromaDB", "LangChain"],
    href: `${profile.github}/Askdocs`,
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
  {
    slug: "neurohook",
    name: "NeuroHook",
    category: "Full Stack · IA e ferramentas",
    description:
      "Inspeção de webhooks em tempo real, visualização de payloads e geração de handlers TypeScript com Google Gemini. Integra React, Fastify e PostgreSQL.",
    technologies: ["React", "Fastify", "Drizzle", "Gemini"],
    href: "https://github.com/LucasEstrela-FullStack/NeuroHook",
    caseStudy: {
      seoTitle: "NeuroHook: inspeção de webhooks com IA",
      context:
        "Uma integração por webhook precisa de visibilidade: qual requisição chegou, o que ela contém e como tratá-la. O NeuroHook reúne essa inspeção em uma interface para desenvolvimento.",
      implementation:
        "O projeto combina React e TanStack Query na interface com uma API Fastify. PostgreSQL e Drizzle armazenam as requisições; Zod valida os dados. A integração com Gemini explora a geração de handlers TypeScript a partir dos payloads, enquanto Scalar apresenta a documentação da API.",
      source: "https://github.com/LucasEstrela-FullStack/NeuroHook#readme",
      screenshots: [
        {
          src: "/projects/neurohook/webhooks.png",
          width: 1895,
          height: 904,
          alt: "NeuroHook: lista de webhooks e inspeção do método, status e cabeçalhos de uma requisição.",
        },
        {
          src: "/projects/neurohook/documentacao-api.png",
          width: 1892,
          height: 900,
          alt: "Documentação da API NeuroHook no Scalar, com endpoints de captura e geração de handlers.",
        },
      ],
    },
  },
  {
    slug: "streakfit",
    name: "StreakFiT",
    category: "Full Stack · IA aplicada",
    description:
      "Projeto de geração de treinos com IA e acompanhamento de consistência. Front-end em Next.js e API em Fastify, com PostgreSQL, Prisma e Docker.",
    technologies: ["Next.js", "Fastify", "Prisma", "Docker"],
    href: "https://github.com/LucasEstrela-FullStack/StreakFiT-BackEnd",
    caseStudy: {
      seoTitle: "StreakFiT: planos de treino com IA",
      context:
        "O StreakFiT explora uma experiência web para organizar planos de treino e acompanhar a consistência. O fluxo inclui cadastro de objetivos, consulta de planos e um assistente conversacional com IA.",
      implementation:
        "A interface usa Next.js, TypeScript e componentes Radix UI. React Hook Form e Zod organizam os formulários; o Vercel AI SDK conecta a experiência de chat. O front-end e a API Fastify têm repositórios separados, com Prisma e PostgreSQL na camada de dados.",
      source:
        "https://github.com/LucasEstrela-FullStack/StreakFiT-FrontEnd#readme",
      frontend: "https://github.com/LucasEstrela-FullStack/StreakFiT-FrontEnd",
      screenshots: [
        {
          src: "/projects/streakfit/coach-ai.png",
          width: 327,
          height: 607,
          alt: "StreakFiT no navegador mobile: perfil e janela do Coach AI com campo de mensagem para montar um plano de treino.",
        },
      ],
    },
  },
  {
    slug: "newsflow",
    name: "NewsFlow AI",
    category: "Python · Automação",
    description:
      "Agregador de notícias com coleta de conteúdo, classificação e resumos por modelos de linguagem. Explora persistência em PostgreSQL e automação de entregas por e-mail.",
    technologies: ["Python", "OpenAI", "PostgreSQL", "Docker"],
    href: "https://github.com/LucasEstrela-FullStack/NewsFlow-AI",
  },
  {
    slug: "detector-img",
    name: "Detector de imagens geradas por IA",
    category: "IA · Visão computacional",
    description:
      "Experimento com Vision Transformer, PyTorch e API Flask. Treinado no CIFAKE com imagens de 32×32; os resultados são limitados a esse domínio de dados.",
    technologies: ["Python", "PyTorch", "Flask", "React"],
    href: "https://github.com/LucasEstrela-FullStack/Detector-IMG-IA",
  },
  {
    slug: "aparatus",
    name: "Aparatus",
    category: "Web · Agendamentos",
    description:
      "Aplicação para agendamento em barbearias, com seleção de serviços e horários, autenticação e persistência em PostgreSQL.",
    technologies: ["Next.js", "TypeScript", "Prisma", "BetterAuth"],
    href: "https://github.com/LucasEstrela-FullStack/Aparatus",
    caseStudy: {
      seoTitle: "Aparatus: agendamento para barbearias",
      context:
        "O Aparatus explora o agendamento de serviços em barbearias. A jornada reúne escolha do estabelecimento, serviço, data e horário até a confirmação da reserva.",
      implementation:
        "Next.js e TypeScript estruturam a aplicação. Prisma e PostgreSQL compõem a persistência; BetterAuth integra a autenticação. A interface utiliza shadcn/ui e Tailwind CSS, com componentes para serviços e barbearias. A captura publicada no README também apresenta um fluxo de conversa para agendamento.",
      source: "https://github.com/LucasEstrela-FullStack/Aparatus#readme",
      screenshots: [
        {
          src: "/projects/aparatus/agendamento.png",
          width: 347,
          height: 694,
          alt: "Aparatus: conversa com assistente de agendamento, seleção de horário e botão para reservar.",
        },
      ],
    },
  },
  {
    slug: "devroast",
    name: "DevRoast AI",
    category: "Full Stack · Análise de código",
    description:
      "Análise de trechos de código com IA, editor com destaque de sintaxe e ranking de avaliações. Integra Next.js, tRPC, PostgreSQL e Gemini.",
    technologies: ["Next.js", "tRPC", "Drizzle", "Gemini"],
    href: "https://github.com/LucasEstrela-FullStack/DevRoast-AI",
    caseStudy: {
      seoTitle: "DevRoast AI: análise de código com IA",
      context:
        "O DevRoast AI explora análise de trechos de código com inteligência artificial. A proposta combina feedback técnico com um modo de resposta bem-humorado e um ranking de avaliações.",
      implementation:
        "Next.js organiza as páginas e tRPC conecta a interface à camada de API. Drizzle e PostgreSQL persistem os dados. Shiki destaca a sintaxe dos trechos, enquanto o Vercel AI SDK integra o Gemini. O repositório também documenta componentes reutilizáveis e imagens de compartilhamento para as avaliações.",
      source: "https://github.com/LucasEstrela-FullStack/DevRoast-AI#readme",
      screenshots: [
        {
          src: "/projects/devroast/componentes.png",
          width: 1354,
          height: 650,
          alt: "Biblioteca de componentes do DevRoast AI mostrando variantes, tamanhos e estados dos botões.",
        },
      ],
    },
  },
];

export type ProjectWithCaseStudy = Project & {
  caseStudy: ProjectCaseStudy;
};

export const projectCaseStudies = [
  ...featuredProjects,
  ...eventProjects,
  ...additionalProjects,
].filter((project): project is ProjectWithCaseStudy =>
  Boolean(project.caseStudy),
);

export function getProjectCaseStudy(slug: string) {
  return projectCaseStudies.find((project) => project.slug === slug);
}

export const experience = [
  {
    period: "AGO 2026 — ATUAL",
    title: "Desenvolvedor Full Stack · WCOGEO",
    description:
      "Desenvolvi APIs em Node.js e Fastify, painéis em React e automações para fluxos de dados geoespaciais com PostgreSQL. Também trabalhei em integrações de sistemas internos para geotecnologia e infraestrutura.",
  },
  {
    period: "ABR — JUL 2026",
    title: "Analista de Sistemas · oneinsight",
    description:
      "Validei funcionalidades e APIs REST, investiguei falhas e acompanhei correções da homologação à produção com desenvolvimento e garantia da qualidade (QA).",
  },
  {
    period: "NOV 2024 — MAR 2026",
    title: "Sistemas · Agro Amazônia",
    description:
      "Passei de aprendiz em tecnologia da informação (TI) a assistente de suporte a sistemas. Atuei na sustentação do ERP TOTVS Protheus, um sistema de gestão empresarial, com ADVPL e SQL. Também trabalhei com integrações, testes e entregas.",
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
    title: "Linguagens",
    description:
      "Linguagens usadas em aplicações web, automações, robótica e sistemas empresariais.",
    tools: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "ADVPL"],
  },
  {
    title: "Interfaces",
    description: "Front-end para aplicações web e mobile.",
    tools: ["React", "Next.js", "React Native", "Expo"],
  },
  {
    title: "APIs e integrações",
    description:
      "Back-end para regras de negócio, APIs REST e integrações entre sistemas.",
    tools: ["Node.js", "Fastify", "FastAPI", "PHP / Laravel", "TOTVS Protheus"],
  },
  {
    title: "IA e automação",
    description:
      "Modelos de linguagem de grande porte (LLMs), busca em documentos com RAG e visão computacional.",
    tools: [
      "Ollama",
      "Qdrant",
      "Inngest",
      "Gemini",
      "Vercel AI SDK",
      "PyTorch",
    ],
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
