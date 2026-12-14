import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCaseDetail } from "@/components/projects/project-case-detail";
import {
  PageSchema,
  PortfolioWorkSchema,
} from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";
import {
  englishCasarmt,
  getEnglishProjectCase,
} from "@/content/project-cases-en";
import { localizedPath, localizedProjectPath } from "@/lib/routes";

export function EnglishCasePage({ slug }: { slug: string }) {
  if (slug === "casarmt") return <EnglishCasarmt />;

  const project = getEnglishProjectCase(slug);
  if (!project) notFound();

  return <ProjectCaseDetail project={project} locale="en" />;
}

function EnglishCasarmt() {
  const { name, description, photos, results, source } = englishCasarmt;
  const path = localizedProjectPath("casarmt", "en");

  return (
    <>
      <PageSchema
        name={name}
        path={path}
        parents={[{ name: "Projects", path: localizedPath("projects", "en") }]}
        locale="en"
      />
      <PortfolioWorkSchema
        name={name}
        description={description}
        path={path}
        source={source}
        contributors={["Nerison Silva"]}
        locale="en"
      />
      <PageHeading
        eyebrow="Case study · Collaborative development"
        title={name}
        description={description}
      />
      <dl className="case-results">
        {results.map((result) => (
          <div key={result.value}>
            <dt>{result.label}</dt>
            <dd>{result.value}</dd>
          </div>
        ))}
      </dl>
      <p className="case-source">
        These figures come from{" "}
        <a href={source} target="_blank" rel="noreferrer">
          Nerison Silva’s public account
        </a>{" "}
        of the April 12 event. The access figure measures overall activity.
        Unique visitors, registrations, and sales are separate measures.
      </p>
      <div className="prose">
        <h2>The check-in problem</h2>
        <p>
          The CasarMT sales event needed a faster way to register and check in
          participants. In previous editions, each registration took several
          minutes, according to Silva’s account.
        </p>
        <h2>My contribution</h2>
        <p>
          I developed the system with Nerison Silva. We connected online
          registration to QR code scanning so the event team could look up each
          registration and check the participant in.
        </p>
        <h2>How check-in works</h2>
        <ol className="case-flow">
          <li>
            <strong>Registration.</strong> Participants sign up for the event
            through CasarMT’s website.
          </li>
          <li>
            <strong>QR code scan.</strong> At the event, the team scans the code
            to identify the corresponding registration.
          </li>
          <li>
            <strong>Check-in.</strong> The team confirms the participant and
            records their arrival.
          </li>
        </ol>
        <h2>Photos and interface</h2>
        <p>Silva shared these images in his public account of the project.</p>
      </div>
      <div className="event-gallery">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <a
              href={photo.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Enlarge image: ${photo.alt}`}
            >
              <Image
                {...photo}
                alt={photo.alt}
                sizes="(max-width: 600px) 90vw, 370px"
              />
            </a>
            <figcaption>{photo.alt}</figcaption>
          </figure>
        ))}
      </div>
      <div className="project-actions">
        <Button asChild variant="outline">
          <a href={source} target="_blank" rel="noreferrer">
            Read Silva’s account in Portuguese
          </a>
        </Button>
        <Button asChild>
          <Link href={localizedPath("services", "en")}>View my services</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href={localizedPath("contact", "en")}>Discuss a project</Link>
        </Button>
      </div>
    </>
  );
}
