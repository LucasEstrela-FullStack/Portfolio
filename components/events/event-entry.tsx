import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { PortfolioEvent } from "@/content/events";

export function EventEntry({ event }: { event: PortfolioEvent }) {
  return (
    <article
      className="event-entry"
      id={event.slug}
      aria-labelledby={`${event.slug}-title`}
    >
      <Reveal>
        <header>
          <p className="eyebrow">
            {event.year} · {event.category}
          </p>
          <h2 id={`${event.slug}-title`}>{event.name}</h2>
          <p className="section-intro">{event.description}</p>
        </header>
      </Reveal>
      <div className="event-gallery">
        {event.photos.map((photo) => (
          <figure key={photo.src}>
            <a
              href={photo.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ampliar: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 600px) 90vw, 370px"
              />
            </a>
            <figcaption>{photo.alt}</figcaption>
          </figure>
        ))}
      </div>
      <p className="event-takeaway">{event.takeaway}</p>
      <Button asChild variant="outline">
        <a href={event.source} target="_blank" rel="noreferrer">
          Ver publicação <span className="sr-only">sobre {event.name}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Button>
    </article>
  );
}
