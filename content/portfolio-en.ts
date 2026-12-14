import { certifications } from "./certifications";
import { events, type PortfolioEvent } from "./events";
import { getEnglishProjectCase } from "./project-cases-en";
import { toolGroups, type Project } from "./portfolio";

export const serviceCoverageEnglish =
  "I work remotely with clients across Brazil and internationally.";
export const locationEnglish = "Cuiabá, MT · Brazil";

export const englishExperience = [
  {
    period: "Aug 2026 – present",
    title: "Full-stack developer · WCOGEO",
    description:
      "I’ve built Node.js and Fastify APIs, React dashboards, and automations for geospatial data workflows in PostgreSQL. I’ve also integrated internal systems used for geotechnology and infrastructure.",
  },
  {
    period: "Apr – Jul 2026",
    title: "Systems analyst · oneinsight",
    description:
      "I tested features and REST APIs, investigated defects, and tracked fixes from staging to production with developers and QA.",
  },
  {
    period: "Nov 2024 – Mar 2026",
    title: "Systems support · Agro Amazônia",
    description:
      "I moved from IT apprentice to systems support assistant. I supported TOTVS Protheus in production with ADVPL and SQL, worked on integrations, and helped test and release changes.",
  },
  {
    period: "Oct 2023 – Dec 2024",
    title: "Electronics lead and developer · FIRST",
    description:
      "I programmed robots in Java, integrated sensors and electronics, and worked on testing and documentation with MTech and TuiuTech.",
  },
];

const toolCopy: Record<string, [string, string]> = {
  Linguagens: [
    "Languages",
    "Programming and query languages for web apps, automation, robotics, and enterprise systems.",
  ],
  Interfaces: ["Interfaces", "Browser and mobile applications."],
  "APIs e integrações": [
    "APIs and integrations",
    "Business logic and communication between systems.",
  ],
  "IA e automação": [
    "AI and automation",
    "Language models, document retrieval, and computer vision.",
  ],
  Dados: ["Data", "Data modeling, queries, and storage."],
  "Fluxo de trabalho": [
    "Development workflow",
    "Version control, validation, and delivery.",
  ],
};

export const englishToolGroups = toolGroups.map((group) => {
  const [title, description] = toolCopy[group.title] ?? [
    group.title,
    group.description,
  ];
  return { ...group, title, description };
});

const projectCopy: Record<
  string,
  Pick<Project, "category" | "description"> & Partial<Pick<Project, "name">>
> = {
  gapwise: {
    category: "Hackathon SESI Experience · Team first place",
    description:
      "I contributed the integration API for FiveWise’s prototype for analyzing workplace absences. The team took first place at the 2026 Hackathon SESI Experience.",
  },
  "hackalucas-sicredi": {
    name: "Open accounting tasks tracker",
    category: "HackaLucas · Sicredi challenge",
    description:
      "A prototype for tracking open accounting tasks that took fourth place at HackStars Batch #4.",
  },
  biolog: {
    category: "HackStars Batch #2 · 2026",
    description:
      "Team prototype for coordinating deliveries and package transfers for a compounding pharmacy.",
  },
  "hacker-hero-mobile": {
    category: "Hacker Hero · 2026",
    description:
      "Mobile prototype built as a team, with a focus on prevention, education, and privacy.",
  },
  frc: {
    category: "Robotics · Java",
    description:
      "FIRST Robotics Competition software exploring autonomous navigation, trajectories, and control with WPILib, PathPlanner, and sensors.",
  },
  askdocs: {
    category: "Python · Command-line tool",
    description:
      "Local PDF search from the terminal. Answers cite the source file and page, and indexing recalculates only the chunks that changed.",
  },
  "let-me-ask": {
    category: "Web · Questions and answers",
    description:
      "Q&A rooms with a React frontend and a Fastify API. The data layer uses PostgreSQL and pgvector.",
  },
  newsflow: {
    category: "Python · Automation",
    description:
      "News aggregator that collects articles and uses language models to classify and summarize them. It explores PostgreSQL storage and automated email delivery.",
  },
  "detector-img": {
    name: "AI-generated image detector",
    category: "AI · Computer vision",
    description:
      "Vision Transformer experiment with PyTorch and a Flask API. The model was trained on 32×32 CIFAKE images, so its results are limited to that data domain.",
  },
};

export function translateProject(project: Project): Project {
  const translatedCase = project.caseStudy
    ? getEnglishProjectCase(project.slug)
    : undefined;
  if (translatedCase) return translatedCase;

  const portugueseEventsPath = localizedPath("events", "pt-BR");
  const href = project.href.startsWith(`${portugueseEventsPath}#`)
    ? localizedPath("events", "en") +
      project.href.slice(portugueseEventsPath.length)
    : project.href;

  return { ...project, ...projectCopy[project.slug], href };
}

const eventCopy: Record<
  string,
  Pick<
    PortfolioEvent,
    "category" | "description" | "takeaway" | "sourceLabel"
  > & { name?: string }
> = {
  "hackathon-sesi-experience": {
    category: "Hackathon · GapWise · Team first place",
    description:
      "FiveWise took first place with GapWise, a prototype for analyzing workplace absences by department, role, and cause.",
    takeaway:
      "I worked on the integration API the prototype used to organize absence data.",
    sourceLabel: "Read the result and interview at SESI MT",
  },
  "web-summit-lisboa": {
    name: "Web Summit Lisbon",
    category: "Conference · Technical delegation",
    description:
      "I attended Web Summit in Lisbon with FiveWise as part of Sebrae Mato Grosso’s technical delegation.",
    sourceLabel: "View the Lattes record",
  },
  hackalucas: {
    category: "Hackathon · Sicredi challenge · Team fourth place",
    description:
      "My team took fourth place in Sicredi’s challenge with a prototype for tracking open accounting tasks.",
    sourceLabel: "View the Lattes record",
  },
  "nasa-space-apps-2026": {
    category: "Hackathon · Sulco (Data Beat) · Second place in Cuiabá",
    description:
      "My team, Data Beat, placed second in Cuiabá with Sulco, which turns NASA temperature anomalies into sound.",
    sourceLabel: "View the official NASA team page",
  },
  hackstars: {
    category: "Hackathon · BioLOG",
    description:
      "In 48 hours, our team built BioLOG to coordinate deliveries and package transfers for Biológica Farmácia de Manipulação, a compounding pharmacy.",
    takeaway:
      "Feedback from mentors and other participants helped me narrow the scope. I also learned how to build with teammates who came from different backgrounds.",
  },
  "sebrae-hacking": {
    category: "Technology · Entrepreneurship",
    description:
      "I attended talks and discussions on AI, entrepreneurship, and careers in technology. The event introduced me to professionals working on business problems.",
    takeaway:
      "I came away with ideas about how to turn technical skills into practical tools. UniSenai Mato Grosso encouraged me to attend.",
  },
  "hacker-hero": {
    category: "Hackathon · Mobile development",
    description:
      "Over 48 hours, my team worked on a mobile prototype focused on the online safety of children and teens. The challenge combined software development, UX/UI, and architecture, with attention to prevention, education, and privacy.",
    takeaway:
      "Testing ideas and getting feedback from mentors helped us focus the prototype on the challenge.",
  },
  "nasa-space-apps": {
    category: "Second place at NASA Space Apps Cuiabá",
    description:
      "Our team built AirMetrics, a mobile air-quality prototype with maps and a community space. The indicators are simulated.",
    takeaway:
      "The team earned a visit to the Mato Grosso Technology Park. Working together and getting guidance from our mentor made the result possible.",
  },
};

const photoAlt: Record<string, string> = {
  "/events/hackstars-1.jpg": "Group photo at HackStars Batch #2.",
  "/events/hackstars-3.jpg": "Selfie with participants backstage at HackStars.",
  "/events/hackstars-2.jpg":
    "Screen from BioLOG, the team’s logistics prototype at HackStars.",
  "/events/sebrae-hacking-1.jpg": "Stage and audience at Sebrae Hacking 2026.",
  "/events/sebrae-hacking-2.jpg":
    "Speaker talking with the audience at Sebrae Hacking.",
  "/events/sebrae-hacking-3.jpg":
    "Sebrae Hacking presentation on branding, products, and customer retention.",
  "/events/hacker-hero-3.jpg": "Team selfie at Hacker Hero 2026.",
  "/events/hacker-hero-2.jpg":
    "Participants gathered in front of the Hacker Hero stage.",
  "/events/hacker-hero-1.jpg": "Yumit Hub common area during Hacker Hero.",
  "/events/nasa-space-apps-1.jpg":
    "AirMetrics team selfie at night during NASA Space Apps Challenge Cuiabá.",
  "/events/nasa-space-apps-laboratorio.jpg":
    "AirMetrics teammates working in the lab wearing NASA Space Apps badges.",
};

export const englishEvents = events.map((event) => ({
  ...event,
  ...eventCopy[event.slug],
  photos: event.photos.map((photo) => ({
    ...photo,
    alt: photoAlt[photo.src] ?? photo.alt,
  })),
}));

const certificateNames: Record<string, string> = {
  "Formação React": "React training program",
  "Desafio Full Stack com IA": "Full-stack AI challenge",
  "NLW Agents - Avançado": "NLW Agents – Advanced",
  "Tech Lead: Liderança Técnica": "Tech Lead: Technical leadership",
  "Imersão DevOps - Google Cloud": "Google Cloud DevOps intensive",
  "Bootcamp E-commerce Full Stack": "Full-stack e-commerce bootcamp",
  "Ferramentas do ofício: Linux e SQL": "Tools of the Trade: Linux and SQL",
  "Liderança Técnica": "Technical leadership",
  "Curso Online de PHP": "Online PHP course",
  "Faça perguntas para tomar decisões baseadas em dados":
    "Ask Questions to Make Data-Driven Decisions",
  "Conceitos básicos: dados, dados em todos os lugares":
    "Foundations: Data, Data, Everywhere",
  "Conectar e proteger: Redes de computadores e segurança de rede":
    "Connect and Protect: Networks and Network Security",
  "Fundamentos da segurança cibernética": "Foundations of Cybersecurity",
  "Mantenha a segurança: Gerenciamento de riscos":
    "Play It Safe: Manage Security Risks",
  "Os bits e bytes das redes de computadores":
    "The Bits and Bytes of Computer Networking",
  "Fundamentos do Suporte Técnico": "Technical Support Fundamentals",
  "NASA Space Apps Challenge - Certificado de Participação":
    "NASA Space Apps Challenge – Certificate of participation",
};

const certificateDescriptions: Record<string, string> = {
  "Formação React":
    "Interfaces, hooks, working with APIs, and data validation.",
  "Desafio Full Stack com IA":
    "Webhook inspection with Fastify, React, and AI.",
  "NLW Pocket: Mobile - React Native":
    "Mobile development with React Native and SQLite.",
  "NLW Agents - Avançado": "Agent applications, APIs, and data modeling.",
  "Tech Lead: Liderança Técnica":
    "Architecture, DevOps, technical decisions, and collaboration.",
  "Google AI Essentials":
    "AI fundamentals and applications of language models.",
  "Imersão DevOps - Google Cloud":
    "CI/CD practices, automation, and infrastructure.",
  "Bootcamp E-commerce Full Stack":
    "React, Next.js, TypeScript, Node.js, and Stripe integration.",
};

const monthNames: Record<string, string> = {
  "jan.": "Jan",
  "fev.": "Feb",
  "mar.": "Mar",
  "abr.": "Apr",
  "mai.": "May",
  "jul.": "Jul",
  "ago.": "Aug",
  "set.": "Sep",
  "out.": "Oct",
  "nov.": "Nov",
  "dez.": "Dec",
};

export const englishCertifications = certifications.map((certificate) => {
  const [month, year] = certificate.issued.split(" ");
  return {
    ...certificate,
    name: certificateNames[certificate.name] ?? certificate.name,
    issued: `${monthNames[month] ?? month} ${year}`,
    description: certificateDescriptions[certificate.name],
    linkLabel:
      certificate.linkLabel === "Ver no LinkedIn"
        ? "View on LinkedIn"
        : "View credential",
  };
});
import { localizedPath } from "@/lib/localization";
