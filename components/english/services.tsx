import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { StructuredData } from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";
import { profile } from "@/content/portfolio";
import { serviceCoverageEnglish } from "@/content/portfolio-en";
import { localizedPath, localizedProjectPath } from "@/lib/localization";
import { siteUrl } from "@/lib/site";

const title = "Website, app, and system development";
const description = `Custom websites, mobile apps, business systems, and automation. ${serviceCoverageEnglish}`;

export const englishServicesMetadata = { title, description };

const services = [
  {
    title: "Websites and landing pages",
    description:
      "Introduce your business and give visitors a clear way to reach you.",
  },
  {
    title: "Web applications",
    description:
      "Build admin panels, dashboards, and workflows around how your team works.",
  },
  {
    title: "Mobile apps",
    description:
      "Build Android and iOS apps around the tasks your customers or team need to complete.",
  },
  {
    title: "Integrations and automation",
    description: "Connect APIs and databases and automate repetitive tasks.",
  },
  {
    title: "AI solutions",
    description:
      "Apply AI to specific tasks such as analysis, content, and document search.",
  },
  {
    title: "Website maintenance and improvements",
    description:
      "Improve performance, usability, accessibility, and technical SEO on your existing site.",
  },
];

const frequentlyAskedQuestions = [
  {
    question: "Can we work together if I’m in another city or country?",
    answer:
      "Yes. We can agree on the scope and follow the project remotely from anywhere in Brazil or abroad.",
  },
  {
    question: "Do you build websites for businesses?",
    answer:
      "Yes. I can build a site for your company, create a landing page for a service, or improve an existing website. We’ll work out what the site needs based on what you want visitors to do.",
  },
  {
    question: "How do I get started with an app idea?",
    answer:
      "Tell me who will use the app and what they need to do with it. That gives us enough to plan a first version and decide whether to start on the web, Android, or iOS.",
  },
  {
    question: "Can a custom system replace my spreadsheets?",
    answer: (
      <>
        We can start with the spreadsheet that creates the most manual work,
        such as a customer list, a schedule, or an event registration sheet. For{" "}
        <Link href={localizedProjectPath("casarmt", "en")}>CasarMT</Link>, we
        moved sign-ups into a system and used QR codes to check people in.
      </>
    ),
  },
  {
    question: "Can you connect my website to a system I already use?",
    answer:
      "It depends on what the existing system supports. An API integration can keep your team from entering the same information twice. I start by identifying what data needs to move and what integrations are available.",
  },
  {
    question: "Do you build dashboards and reports for businesses?",
    answer:
      "Yes. We start with the metrics you need to track. Then I check whether the data can come from a database, an API, or the spreadsheets your team already uses.",
  },
  {
    question: "Can I automate a manual task with AI?",
    answer:
      "I can review the workflow and help decide what to automate. AI can help search documents or summarize text. Fixed rules can handle predictable steps.",
  },
  {
    question: "How much does it cost to build a website or app?",
    answer:
      "The estimate depends on what the first version needs to do. Tell me what you want to achieve, what you already have, and any dates I should plan around.",
  },
];

export function EnglishServices() {
  const contactPath = localizedPath("contact", "en");
  const whatsapp = new URL(profile.whatsapp);
  whatsapp.searchParams.set(
    "text",
    "Hi Lucas! I’d like to talk about a project.",
  );

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description,
          serviceType:
            "Website and app development, systems integration, and automation",
          areaServed: [
            { "@type": "Country", name: "Brazil" },
            "International remote services",
          ],
          provider: {
            "@type": "Person",
            name: profile.name,
            ...(siteUrl ? { "@id": siteUrl + "/#person" } : {}),
          },
          ...(siteUrl
            ? {
                url: new URL(localizedPath("services", "en"), siteUrl).href,
                availableChannel: {
                  "@type": "ServiceChannel",
                  name: "Remote consultation",
                  serviceUrl: new URL(contactPath, siteUrl).href,
                },
              }
            : {}),
        }}
      />
      <PageHeading eyebrow="Services" title={title} description={description} />
      <div className="service-copy">
        <div className="project-actions">
          <Button asChild>
            <a href={whatsapp.href} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href={contactPath}>Other ways to get in touch</Link>
          </Button>
        </div>
        <section>
          <h2>Where we start</h2>
          <p>
            I start by asking what’s getting in the way. It might be a slow
            website, a task someone repeats by hand, or two systems that can’t
            share data. That gives us a clear goal for the first version.
          </p>
        </section>
        <section>
          <h2>How I can help</h2>
          <ul>
            {services.map((service) => (
              <li key={service.title}>
                <strong>{service.title}.</strong> {service.description}
              </li>
            ))}
          </ul>
          <p>
            We’ll agree on which devices and platforms the project needs to
            support.
          </p>
        </section>
        <section aria-labelledby="project-questions">
          <h2 id="project-questions">
            Questions about websites, apps, and systems
          </h2>
          <dl className="service-questions">
            {frequentlyAskedQuestions.map(({ question, answer }) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>What to send when you get in touch</h2>
          <p>
            Tell me what you’d like to build, improve, or automate. If you
            already have a site or system, send a link. Include your city or
            country and any important dates.
          </p>
        </section>
        <section>
          <h2>Development and systems analysis</h2>
          <p>
            Alongside frontend and backend development, I review workflows,
            data, and integrations. For web projects, I also structure titles,
            content, and pages for search engines and check load times,
            accessibility, and navigation.
          </p>
        </section>
        <section>
          <h2>Work examples</h2>
          <ul>
            <li>
              <Link href={localizedProjectPath("casarmt", "en")}>
                CasarMT’s QR code registration system
              </Link>{" "}
              sped up event check-in. According to my project partner, it took
              seconds where it had previously taken minutes.
            </li>
            <li>
              <Link href={localizedProjectPath("neurohook", "en")}>
                NeuroHook
              </Link>{" "}
              inspects webhook requests and helps generate the code that handles
              them.
            </li>
            <li>
              <Link href={localizedProjectPath("rag-orchestration", "en")}>
                RAG Orchestration
              </Link>{" "}
              answers questions about PDFs and cites the relevant pages.
            </li>
          </ul>
          <p>
            <Link href={localizedPath("projects", "en")}>
              Browse more projects.
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}
