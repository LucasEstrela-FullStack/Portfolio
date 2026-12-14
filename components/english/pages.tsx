import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  GitBranch,
  Mail,
  MessageCircle,
} from "lucide-react";
import { EventEntry } from "@/components/events/event-entry";
import { Certifications } from "@/components/profile/certifications";
import { ProfilePhoto } from "@/components/profile/profile-photo";
import { TechnologyIcon } from "@/components/profile/technology-icon";
import { CaseFeature } from "@/components/projects/case-feature";
import { ProjectGrid } from "@/components/projects/project-grid";
import { ItemListSchema, PageSchema } from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";
import { HomeHero } from "@/components/profile/home-hero";
import {
  additionalProjects,
  eventProjects,
  featuredProjects,
  profile,
  projectCaseStudies,
} from "@/content/portfolio";
import {
  englishEvents,
  englishExperience,
  englishToolGroups,
  locationEnglish,
  serviceCoverageEnglish,
  translateProject,
} from "@/content/portfolio-en";
import {
  localizedPath,
  localizedProjectPath,
  type PageRoute,
} from "@/lib/localization";
import { EnglishServices, englishServicesMetadata } from "./services";

export type EnglishPageRoute = PageRoute;

export const englishPageMetadata = {
  home: {
    title: "Full-stack developer in Cuiabá, Brazil",
    description:
      "I build web and mobile applications, connect systems, and work with automation and applied AI.",
  },
  about: {
    title: "About, education, and Lattes CV",
    description:
      "Meet Lucas Abreu Estrela, a full-stack developer in Brazil. Explore his software engineering studies, projects, and Lattes CV.",
  },
  experience: {
    title: "Software development experience",
    description:
      "Lucas Estrela’s experience in full-stack development at WCOGEO, systems analysis, TOTVS Protheus support, and FIRST Robotics.",
  },
  projects: {
    title: "Software, AI, and robotics projects",
    description:
      "See Lucas Estrela’s work in software development, AI research, and hackathons, including CasarMT, ADIA, and AirMetrics.",
  },
  events: {
    title: "Technology events and hackathons",
    description:
      "Events and team projects from the SESI Experience Hackathon and NASA Space Apps to the Web Summit Lisbon delegation.",
  },
  technologies: {
    title: "Web and mobile development technologies",
    description:
      "The tools Lucas Estrela uses for web and mobile apps, APIs, integrations, data, and AI, including React, Next.js, Node.js, and Python.",
  },
  services: englishServicesMetadata,
  contact: {
    title: "Contact",
    description: `Contact Lucas Estrela on WhatsApp, by email, or on LinkedIn. ${serviceCoverageEnglish}`,
  },
} satisfies Record<PageRoute, { title: string; description: string }>;

const pageNames = {
  home: "Lucas Estrela",
  about: "About",
  experience: "Experience",
  projects: "Projects",
  events: "Events",
  technologies: "Technologies",
  services: "Services",
  contact: "Contact",
} satisfies Record<PageRoute, string>;

const pageTypes: Partial<
  Record<PageRoute, "ProfilePage" | "CollectionPage" | "ContactPage">
> = {
  about: "ProfilePage",
  projects: "CollectionPage",
  events: "CollectionPage",
  contact: "ContactPage",
};

const photoAlt = "Portrait of Lucas Estrela";

function EnglishHome() {
  const featuredId = "featured-projects";
  return (
    <>
      <HomeHero locale="en" featuredId={featuredId} />
      <section aria-labelledby={featuredId}>
        <div className="section-title">
          <h2 id={featuredId} tabIndex={-1}>
            Featured projects
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href={localizedPath("projects", "en")}>
              All projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <CaseFeature locale="en" />
        <ProjectGrid
          projects={featuredProjects.map(translateProject)}
          locale="en"
        />
      </section>
      <Link
        className="inline-link"
        href={`${localizedPath("about", "en")}#certificacoes`}
      >
        Browse my certifications <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <section className="home-note reveal">
        <span className="eyebrow">Outside work</span>
        <h2>Hackathons and robotics</h2>
        <p>
          Our team took <strong>second place</strong> with AirMetrics at the
          2025 NASA Space Apps Challenge in Cuiabá.
        </p>
        <Button asChild variant="outline">
          <Link href={localizedPath("events", "en")}>
            Event photos and notes <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </>
  );
}

function EnglishAbout() {
  const eventsPath = localizedPath("events", "en");

  return (
    <>
      <PageHeading
        eyebrow="About me"
        title={profile.name}
        description="I study software engineering and build web and mobile applications."
      />
      <div className="about-portrait">
        <ProfilePhoto size={180} aboveFold alt={photoAlt} />
      </div>
      <div className="prose">
        <p>
          I came to software development through robotics and enterprise systems
          support. Programming robots, investigating ERP bugs, and connecting
          APIs taught me to look at how people use a system, how its data moves,
          and what needs to keep working after release.
        </p>
        <h2>What I build</h2>
        <p>
          I connect React and Next.js interfaces to Node.js APIs and databases.
          For mobile, I use React Native and Expo. My enterprise systems work
          includes SQL, TOTVS Protheus, and integrations.
        </p>
        <p>
          I enjoy working with AI, training models, and testing ideas for
          problems I encounter in my projects. In{" "}
          <Link href={localizedProjectPath("neurohook", "en")}>NeuroHook</Link>,
          AI inspects webhook payloads and generates TypeScript handlers.{" "}
          <Link href={localizedProjectPath("streakfit", "en")}>StreakFiT</Link>{" "}
          generates workout plans, and NewsFlow AI collects, classifies, and
          summarizes news. I also experiment with computer vision in Python and
          PyTorch.
        </p>
        <p>
          I use types, data validation, version control, and tests in my work.
          My Node.js microservices project explores architecture, monitoring
          with OpenTelemetry, messaging with RabbitMQ, and delivery automation.
        </p>
        <h2>Education</h2>
        <div className="education">
          <span className="eyebrow">2026–2030 · In progress</span>
          <h3>Software engineering</h3>
          <p>UniSenai – Centro Universitário. Expected graduation in 2030.</p>
        </div>
        <div className="education">
          <span className="eyebrow">2022–2024 · Completed</span>
          <h3>Technical program in systems development</h3>
          <p>Fatec Senai Mato Grosso.</p>
        </div>
        <p>
          <a href={profile.lattes}>View my Lattes CV on CNPq</a>
        </p>
        <h2>Team awards</h2>
        <ul>
          <li>
            <Link href={`${eventsPath}#hackathon-sesi-experience`}>
              GapWise
            </Link>{" "}
            · First place at Hackathon SESI Experience 2026.
          </li>
          <li>
            <Link href={localizedProjectPath("airmetrics", "en")}>
              AirMetrics
            </Link>{" "}
            · Second place at NASA Space Apps Challenge Cuiabá 2025.
          </li>
          <li>
            <Link href={localizedProjectPath("sulco", "en")}>
              Sulco (Data Beat)
            </Link>{" "}
            · Second place at NASA Space Apps Challenge Cuiabá 2026.
          </li>
          <li>
            <Link href={`${eventsPath}#hackalucas`}>HackaLucas</Link> · Fourth
            place in the Sicredi challenge at HackStars Batch #4 in 2026.
          </li>
          <li>
            TuiuTech #9604 · Autonomous Award at the 2024 SESI Off-Season
            Robotics Festival.
          </li>
        </ul>
        <h2>Robotics and community</h2>
        <p>
          I led electronics and programmed robots in Java with the FIRST teams
          MTech and TuiuTech, including sensor integration.
        </p>
        <p>
          In 2026, I attended{" "}
          <Link href={`${eventsPath}#web-summit-lisboa`}>
            Web Summit Lisbon
          </Link>{" "}
          with FiveWise as part of Sebrae Mato Grosso’s technical delegation. At
          hackathons, my teams worked on logistics, Earth observation, and
          children’s online safety.
        </p>
        <p>
          <Link href={eventsPath}>See event photos and notes.</Link>
        </p>
        <a
          className="inline-link"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          My experience on LinkedIn{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <Certifications locale="en" />
    </>
  );
}

function EnglishExperience() {
  return (
    <>
      <PageHeading
        eyebrow="Career"
        title="Experience"
        description="What I worked on in robotics, ERP support, systems analysis, and full-stack development."
      />
      <div className="timeline">
        {englishExperience.map((job) => (
          <article key={job.title}>
            <span className="timeline-point" />
            <p className="eyebrow">{job.period}</p>
            <h2>{job.title}</h2>
            <p>{job.description}</p>
          </article>
        ))}
      </div>
      <p className="section-intro">
        <a className="inline-link" href={profile.lattes}>
          View my academic and professional history on Lattes
        </a>
      </p>
      <p className="section-intro">
        <Link href={localizedPath("services", "en")}>
          Explore my web, mobile, and systems analysis services.
        </Link>
      </p>
    </>
  );
}

const projectGroups = [
  {
    title: "Featured projects",
    id: "featured-projects",
    projects: featuredProjects,
  },
  {
    title: "Hackathons and robotics",
    id: "hackathons-and-robotics",
    projects: eventProjects,
  },
  {
    title: "Applications and engineering",
    id: "applications-and-engineering",
    projects: additionalProjects,
  },
];

function EnglishProjects() {
  return (
    <>
      <ItemListSchema
        name="Software case studies by Lucas Estrela"
        items={[
          { name: "CasarMT", path: localizedProjectPath("casarmt", "en") },
          ...projectCaseStudies.map((project) => ({
            name: project.name,
            path: localizedProjectPath(project.slug, "en"),
          })),
        ]}
      />
      <PageHeading
        eyebrow="Selected work"
        title="Projects"
        description="Live applications, AI research, engineering experiments, and team projects."
      />
      <nav className="event-index" aria-label="Project sections">
        {projectGroups.map(({ title, id }) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>
      {projectGroups.map(({ title, id, projects }, index) => (
        <section key={id} className="profile-section" aria-labelledby={id}>
          <h2 id={id} tabIndex={-1}>
            {title}
          </h2>
          {index === 0 && <CaseFeature locale="en" />}
          <ProjectGrid projects={projects.map(translateProject)} locale="en" />
        </section>
      ))}
      <p className="section-intro">
        <Link href={localizedPath("services", "en")}>
          Explore my web and mobile development services.
        </Link>
      </p>
    </>
  );
}

function EnglishEvents() {
  const eventsPath = localizedPath("events", "en");
  return (
    <>
      <ItemListSchema
        name="Technology events and hackathons"
        items={englishEvents.map((event) => ({
          name: event.name,
          path: `${eventsPath}#${event.slug}`,
        }))}
      />
      <PageHeading
        eyebrow="Community"
        title="Events"
        description="Photos, team projects, and notes from the hackathons and technology events I’ve attended."
      />
      <nav className="event-index" aria-label="Events on this page">
        {englishEvents.map((event) => (
          <a key={event.slug} href={`#${event.slug}`}>
            {event.name}
          </a>
        ))}
      </nav>
      <div>
        {englishEvents.map((event) => (
          <EventEntry key={event.slug} event={event} locale="en" />
        ))}
      </div>
    </>
  );
}

function EnglishTechnologies() {
  return (
    <>
      <PageHeading
        eyebrow="Tools"
        title="My stack"
        description="The technologies I use to build applications and keep systems running."
      />
      <div className="tool-groups">
        {englishToolGroups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <p>{group.description}</p>
            <ul className="tool-list" role="list">
              {group.tools.map((tool) => (
                <li key={tool}>
                  <span className="tool-mark" aria-hidden="true">
                    <TechnologyIcon name={tool} />
                  </span>
                  <span className="tool-name">{tool}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <aside className="learning-note">
        <span className="status-dot" />
        <p>
          I’m studying DevOps, AWS, and Google Cloud and applying what I learn
          in projects.
        </p>
      </aside>
      <p className="section-intro">
        See how I use these tools in my{" "}
        <Link href={localizedPath("projects", "en")}>projects</Link> or browse
        my{" "}
        <Link href={localizedPath("services", "en")}>development services</Link>
        .
      </p>
    </>
  );
}

function EnglishContact() {
  const options = [
    {
      label: "WhatsApp",
      value: profile.phone,
      href: profile.whatsapp,
      icon: MessageCircle,
    },
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: profile.name,
      href: profile.linkedin,
      icon: BriefcaseBusiness,
    },
    {
      label: "GitHub",
      value: "LucasEstrela-FullStack",
      href: profile.github,
      icon: GitBranch,
    },
  ];

  return (
    <>
      <PageHeading
        eyebrow="Contact"
        title="Get in touch"
        description="Have a project or role in mind? Reach out wherever you prefer."
      />
      <div className="contact-options">
        {options.map(({ label, value, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={label === "Email" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <Icon size={23} aria-hidden="true" />
            <span>
              <small>{label}</small>
              <strong>{value}</strong>
            </span>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        ))}
      </div>
      <p className="location-note">{locationEnglish}</p>
      <p className="section-intro">
        <Link href={localizedPath("services", "en")}>
          See the websites, apps, and systems I build.
        </Link>
      </p>
    </>
  );
}

const pageComponents = {
  home: EnglishHome,
  about: EnglishAbout,
  experience: EnglishExperience,
  projects: EnglishProjects,
  events: EnglishEvents,
  technologies: EnglishTechnologies,
  services: EnglishServices,
  contact: EnglishContact,
} satisfies Record<PageRoute, React.ComponentType>;

export function EnglishPage({ route }: { route: PageRoute }) {
  const Content = pageComponents[route];
  return (
    <>
      <PageSchema
        name={pageNames[route]}
        path={localizedPath(route, "en")}
        type={pageTypes[route] ?? "WebPage"}
        locale="en"
      />
      <Content />
    </>
  );
}
