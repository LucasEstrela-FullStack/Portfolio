import { profile } from "./profile";

export type EventPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};
export type PortfolioEvent = {
  slug: string;
  name: string;
  year: string;
  category: string;
  description: string;
  takeaway?: string;
  source: string;
  sourceLabel?: string;
  photos: EventPhoto[];
};

// Relatos e imagens das publicações do próprio Lucas no LinkedIn, consultados em 11/09/2026.
// O ano identifica a edição; não representa uma data exata inferida da publicação.
export const events: PortfolioEvent[] = [
  {
    slug: "hackathon-sesi-experience",
    name: "Hackathon SESI Experience",
    year: "2026",
    category: "Hackathon · GapWise · 1º lugar em equipe",
    description:
      "A FiveWise conquistou o primeiro lugar com o GapWise, um protótipo para analisar afastamentos no trabalho por setor, cargo e causa.",
    takeaway:
      "Minha contribuição foi na API de integração usada pelo protótipo para organizar os dados de afastamento.",
    source:
      "https://sesimt.ind.br/noticias/6737/time-vencedor-do-hackathon-sesi-experience-garante-vaga-em-missao-tecnica-internacional-para-lisboa",
    sourceLabel: "Ver resultado e depoimento no SESI MT",
    photos: [],
  },
  {
    slug: "web-summit-lisboa",
    name: "Web Summit Lisboa",
    year: "2026",
    category: "Conferência · Missão técnica",
    description:
      "Participei presencialmente do Web Summit em Lisboa como integrante da equipe FiveWise na missão técnica do Sebrae Mato Grosso.",
    source: profile.lattes,
    sourceLabel: "Consultar registro no Lattes",
    photos: [],
  },
  {
    slug: "hackalucas",
    name: "HackaLucas · HackStars Batch #4",
    year: "2026",
    category: "Hackathon · Desafio Sicredi · 4º lugar em equipe",
    description:
      "Meu time ficou em quarto lugar com um protótipo para acompanhar pendências contábeis no desafio proposto pelo Sicredi.",
    source: profile.lattes,
    sourceLabel: "Consultar registro no Lattes",
    photos: [],
  },
  {
    slug: "nasa-space-apps-2026",
    name: "NASA Space Apps Challenge 2026",
    year: "2026",
    category: "Hackathon · Sulco (Data Beat) · 2º lugar em Cuiabá",
    description:
      "Minha equipe, Data Beat, ficou em segundo lugar em Cuiabá com o Sulco, que transforma anomalias de temperatura da NASA em áudio.",
    source: "https://www.spaceappschallenge.org/2026/find-a-team/data-beat/",
    sourceLabel: "Ver página oficial da equipe na NASA",
    photos: [],
  },
  {
    slug: "hackstars",
    name: "HackStars Batch #2",
    year: "2026",
    category: "Hackathon · BioLOG",
    description:
      "Em 48 horas, nossa equipe desenvolveu o BioLOG: uma solução para a logística de entregas e malotes da Biológica Farmácia de Manipulação. Foi uma oportunidade de transformar uma necessidade real em um protótipo, com decisões rápidas e trabalho em equipe.",
    takeaway:
      "As conversas com mentores e participantes foram tão importantes quanto o código. Aprendi a ajustar o escopo, ouvir feedback e construir junto com pessoas de experiências diferentes.",
    source:
      "https://www.linkedin.com/feed/update/urn:li:activity:7487605236669358080/",
    photos: [
      {
        src: "/events/hackstars-1.jpg",
        width: 800,
        height: 600,
        alt: "Registro em grupo durante o HackStars Batch #2.",
      },
      {
        src: "/events/hackstars-3.jpg",
        width: 800,
        height: 600,
        alt: "Selfie com participantes do HackStars nos bastidores do evento.",
      },
      {
        src: "/events/hackstars-2.jpg",
        width: 800,
        height: 384,
        alt: "Tela do BioLOG, projeto de logística desenvolvido pela equipe no HackStars.",
      },
    ],
  },
  {
    slug: "sebrae-hacking",
    name: "Sebrae Hacking",
    year: "2026",
    category: "Tecnologia · Empreendedorismo",
    description:
      "Participei de palestras e conversas sobre inovação, inteligência artificial, carreira e empreendedorismo. O evento ampliou meu contato com profissionais e ideias que conectam tecnologia às necessidades dos negócios.",
    takeaway:
      "Voltei com novas perspectivas sobre o mercado e sobre como transformar conhecimento técnico em soluções úteis. A participação teve o incentivo do UniSenai Mato Grosso.",
    source:
      "https://www.linkedin.com/feed/update/urn:li:activity:7464797451468763136/",
    photos: [
      {
        src: "/events/sebrae-hacking-1.jpg",
        width: 800,
        height: 1422,
        alt: "Palco e plateia durante a programação do Sebrae Hacking 2026.",
      },
      {
        src: "/events/sebrae-hacking-2.jpg",
        width: 800,
        height: 1422,
        alt: "Palestrante conversando com a plateia no Sebrae Hacking.",
      },
      {
        src: "/events/sebrae-hacking-3.jpg",
        width: 800,
        height: 1422,
        alt: "Apresentação sobre marca, produto e retenção de clientes no Sebrae Hacking.",
      },
    ],
  },
  {
    slug: "hacker-hero",
    name: "Hacker Hero",
    year: "2026",
    category: "Hackathon · Desenvolvimento mobile",
    description:
      "Durante 48 horas, trabalhei com minha equipe em um protótipo mobile voltado à proteção de crianças e adolescentes no ambiente digital. O desafio reuniu desenvolvimento, UX/UI e arquitetura, com atenção à prevenção, educação e privacidade.",
    takeaway:
      "Foi uma experiência de colaboração e decisões sob pressão. O principal aprendizado veio de testar ideias, receber orientação dos mentores e ajustar a solução ao propósito do desafio.",
    source:
      "https://www.linkedin.com/feed/update/urn:li:activity:7462283384606629888/",
    photos: [
      {
        src: "/events/hacker-hero-3.jpg",
        width: 800,
        height: 1066,
        alt: "Selfie da equipe durante o Hacker Hero 2026.",
      },
      {
        src: "/events/hacker-hero-2.jpg",
        width: 720,
        height: 1280,
        alt: "Participantes reunidos diante do palco do Hacker Hero.",
      },
      {
        src: "/events/hacker-hero-1.jpg",
        width: 720,
        height: 1280,
        alt: "Espaço de convivência do Yumit Hub durante o Hacker Hero.",
      },
    ],
  },
  {
    slug: "nasa-space-apps",
    name: "NASA Space Apps Challenge Cuiabá",
    year: "2025",
    category: "2º lugar da NASA Space Apps Cuiabá",
    description:
      "Nossa equipe desenvolveu o AirMetrics, um protótipo de aplicativo mobile sobre qualidade do ar, com mapas e espaço para a comunidade. Os indicadores do protótipo são simulados.",
    takeaway:
      "Como reconhecimento, a equipe ganhou uma visita ao Parque Tecnológico de Mato Grosso. Para mim, o resultado veio do trabalho em equipe e da orientação do nosso mentor durante o desafio.",
    source:
      "https://www.linkedin.com/feed/update/urn:li:activity:7387680880934236160/",
    photos: [
      {
        src: "/events/nasa-space-apps-1.jpg",
        width: 480,
        height: 273,
        alt: "Selfie da equipe do AirMetrics à noite, durante o NASA Space Apps Challenge Cuiabá.",
      },
      {
        src: "/events/nasa-space-apps-laboratorio.jpg",
        width: 600,
        height: 800,
        alt: "Integrantes da equipe do AirMetrics no laboratório, com crachás do NASA Space Apps, durante o desenvolvimento.",
      },
    ],
  },
];
