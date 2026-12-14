import { casarmt } from "./casarmt";
import { getProjectCaseStudy, type ProjectCaseStudy } from "./portfolio";

type CaseTranslation = Pick<
  ProjectCaseStudy,
  | "seoTitle"
  | "context"
  | "implementation"
  | "contribution"
  | "example"
  | "status"
> & {
  category: string;
  description: string;
  relatedLabel?: string;
  screenshotCaptions?: Record<string, string>;
};

const translations: Record<string, CaseTranslation> = {
  adia: {
    category: "Research · AI tutoring",
    description:
      "A research prototype that adjusts how much help an algebra tutor offers based on how a student performs with hints and on their own.",
    seoTitle: "ADIA Framework for adaptive AI tutoring",
    context:
      "ADIA Framework compares how students perform in guided practice and on challenges they complete without the tutor.",
    implementation:
      "The CognitiveLoop compares correct answers across the two activities and considers how confident the student feels. A deterministic rule sets the maximum level of help for the next cycle. Hints range from questions about the student's reasoning to worked examples of similar problems. The assessed problem's answer stays hidden.",
    contribution:
      "I created ADIA Framework to test how an algebra tutor can adapt its help to each student’s performance.",
    example: {
      title: "Hypothetical CognitiveLoop example",
      measurements: [
        { label: "Correct with help", value: "90%" },
        { label: "Correct without help", value: "80%" },
        { label: "Average confidence", value: "80%" },
      ],
      description:
        "With a gap of 10 percentage points and confidence matching the score without help, the rule lowers the maximum help for the next cycle by one level, down to the allowed minimum.",
    },
    status:
      "The prototype underwent automated tests and simulations. The research portal describes the student pilot as in preparation, with data collection yet to begin at that stage.",
    relatedLabel: "Visit the research portal",
  },
  "rag-orchestration": {
    category: "AI engineering · Local RAG",
    description:
      "A local pipeline that answers questions about PDFs, cites the file and page, and retries individual processing steps when they fail.",
    seoTitle: "RAG Orchestration for PDF questions with citations",
    context:
      "The project explores how to query PDFs locally, trace an answer back to its source, and see what happens at each processing step.",
    implementation:
      "Ingestion splits the PDF by page and stores vectors in Qdrant. When someone asks a question, retrieval selects relevant passages and Ollama generates a sourced answer. Inngest tracks each step and can retry the step that failed.",
    example: {
      title: "From PDF to answer",
      description:
        "Ask about a manual and the response points to the file and pages it used. If no passage clears the relevance threshold, the query stops before generating an answer.",
    },
  },
  sulco: {
    category: "NASA Space Apps Challenge · 2026 · 2nd place in Cuiabá",
    description:
      "The Data Beat team built Sulco to turn NASA temperature anomalies into audio.",
    seoTitle: "Sulco turns NASA climate data into audio",
    context:
      "Team Data Beat built Sulco for The Earth Information Jukebox challenge at the 2026 NASA Space Apps Challenge.",
    implementation:
      "The app reads temperature anomalies from NASA GISTEMP v4 and turns them into sound through the Web Audio API. The repository includes a copy of the dataset so playback can continue when the external source is unavailable.",
    status:
      "Second place in Cuiabá, according to the public account of the event.",
    relatedLabel: "Visit Data Beat's official team page",
  },
  airmetrics: {
    category: "NASA Space Apps · 2025",
    description:
      "A mobile prototype with maps, community features, and simulated air quality readings. The team placed second at NASA Space Apps in Cuiabá.",
    seoTitle: "AirMetrics at NASA Space Apps Cuiabá",
    context:
      "The team built AirMetrics at the 2025 NASA Space Apps Challenge in Cuiabá to explore how a mobile app could display air quality information.",
    implementation:
      "The prototype brings together maps and a community space. The app uses simulated air quality readings to demonstrate the experience.",
    status: "Second place at the 2025 NASA Space Apps Challenge in Cuiabá.",
    relatedLabel: "View the event recap and photos",
  },
  agropulse: {
    category: "CopernicusLAC Hackathon · 2026",
    description:
      "A team project from the CopernicusLAC Panama Hackathon that explores how satellite data and AI can support farm decisions.",
    seoTitle: "AgroPulse at the CopernicusLAC Panama Hackathon",
    context:
      "A Brazilian team proposed using Earth observation data to support decisions on large farms at the 2026 CopernicusLAC Panama Hackathon.",
    implementation:
      "The proposal combines data from Sentinel missions with thematic maps. Two examples are spotting areas with lower vegetation vigor and prioritizing sites for field inspection.",
    contribution:
      "I registered the team for the hackathon and helped develop the project.",
    status:
      "The team developed AgroPulse for the hackathon. The agricultural use cases describe what the proposal aims to support.",
  },
  microservices: {
    category: "Back end · Architecture",
    description:
      "An orders and billing demo with RabbitMQ messaging, Kong routing, and tracing through OpenTelemetry and Jaeger. Includes Pulumi infrastructure for AWS.",
    seoTitle: "Node.js microservices for orders and billing",
    context:
      "The project explores how orders and billing can evolve independently as separate services.",
    implementation:
      "When an order is created, the order service publishes an event to RabbitMQ. The billing service consumes it and stores the invoice. Kong routes API traffic, and OpenTelemetry and Jaeger trace operations across services.",
  },
  neurohook: {
    category: "Full stack · AI and developer tools",
    description:
      "A webhook inspector that shows incoming requests in real time and uses Google Gemini to generate TypeScript handlers from payloads.",
    seoTitle: "NeuroHook for inspecting webhooks and generating handlers",
    context:
      "When a webhook integration misbehaves, a developer needs to see which request arrived and what it contains. NeuroHook puts that information in one interface.",
    implementation:
      "The interface uses React and TanStack Query with a Fastify API. PostgreSQL and Drizzle store requests, and Zod validates the data. Gemini generates draft TypeScript handlers from the payloads, while Scalar presents the API documentation.",
    screenshotCaptions: {
      "/projects/neurohook/webhooks.png":
        "NeuroHook lists webhooks and displays the method, status, and headers of a selected request.",
      "/projects/neurohook/documentacao-api.png":
        "NeuroHook API documentation in Scalar, showing the webhook capture and handler generation endpoints.",
    },
  },
  streakfit: {
    category: "Full stack · Applied AI",
    description:
      "An AI workout planner for keeping track of training consistency. It pairs a Next.js front end with a Fastify API, PostgreSQL, Prisma, and Docker.",
    seoTitle: "StreakFiT workout plans with AI",
    context:
      "StreakFiT explores a web workflow for setting fitness goals, looking up workout plans, and chatting with an assistant while building a training routine.",
    implementation:
      "The interface uses Next.js, TypeScript, and Radix UI. React Hook Form and Zod handle forms, and the Vercel AI SDK connects the chat. The front end and Fastify API live in separate repositories. Prisma and PostgreSQL make up the data layer.",
    screenshotCaptions: {
      "/projects/streakfit/coach-ai.png":
        "StreakFiT in a mobile browser, showing the profile and Coach AI chat for building a workout plan.",
    },
  },
  aparatus: {
    category: "Web · Scheduling",
    description:
      "A booking app for barbershops with service and time slot selection, authentication, and PostgreSQL storage.",
    seoTitle: "Aparatus booking for barbershops",
    context:
      "Aparatus walks the customer through choosing a barbershop, service, date, and time before confirming the booking.",
    implementation:
      "The app uses Next.js and TypeScript, with Prisma and PostgreSQL for storage and BetterAuth for sign-in. Components built with shadcn/ui and Tailwind CSS display services and barbershops. A screenshot in the README also shows a conversational booking flow.",
    screenshotCaptions: {
      "/projects/aparatus/agendamento.png":
        "Aparatus chat with the scheduling assistant, showing a time slot and the booking button.",
    },
  },
  devroast: {
    category: "Full stack · Code review",
    description:
      "An AI code reviewer with a syntax-highlighted editor and a leaderboard, built with Next.js, tRPC, PostgreSQL, and Gemini.",
    seoTitle: "DevRoast AI code reviews",
    context:
      "DevRoast AI explores feedback on code snippets. It pairs technical comments with a humorous response mode and a leaderboard.",
    implementation:
      "Next.js serves the pages, and tRPC connects the interface to the API. Drizzle and PostgreSQL persist the reviews. Shiki highlights snippets, and the Vercel AI SDK connects Gemini. The repository also documents reusable components and images for sharing reviews.",
    screenshotCaptions: {
      "/projects/devroast/componentes.png":
        "The DevRoast AI component library shows button variants, sizes, and states.",
    },
  },
};

const casarmtCopy = {
  name: casarmt.name,
  seoTitle: "CasarMT registration and QR check-in",
  description:
    "A registration and QR check-in system for the CasarMT sales event, developed with Nerison Silva.",
};

export const englishCasarmt = {
  ...casarmtCopy,
  source: casarmt.source,
  results: [
    { value: "1,500+", label: "Accesses in less than a month" },
    {
      value: "Seconds",
      label: "For registration steps that previously took minutes",
    },
  ],
  photos: casarmt.photos.map((photo, index) => ({
    ...photo,
    alt: [
      "CasarMT's welcome screen with links to events and the participant account.",
      "The development partners at the CasarMT event.",
      "The team at the CasarMT sales event.",
      "Behind-the-scenes selfie at the CasarMT event.",
    ][index],
  })),
};

export function getEnglishProjectCase(slug: string) {
  const project = getProjectCaseStudy(slug);
  const translation = translations[slug];
  if (!project || !translation) return undefined;

  const { category, description, relatedLabel, screenshotCaptions, ...copy } =
    translation;
  const { caseStudy } = project;

  return {
    ...project,
    category,
    description,
    caseStudy: {
      ...caseStudy,
      ...copy,
      related: caseStudy.related && {
        label: relatedLabel ?? caseStudy.related.label,
        href: caseStudy.related.href,
      },
      screenshots: caseStudy.screenshots?.map((shot) => ({
        ...shot,
        alt: screenshotCaptions?.[shot.src] ?? shot.alt,
      })),
    },
  };
}

export function getEnglishCase(slug: string) {
  if (slug === "casarmt") return casarmtCopy;
  const project = getEnglishProjectCase(slug);
  if (!project) return undefined;

  return {
    name: project.name,
    description: project.description,
    seoTitle: project.caseStudy.seoTitle,
  };
}
