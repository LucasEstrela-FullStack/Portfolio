import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PortfolioEvent } from "@/content/events";
import type { Locale } from "@/lib/localization";

export function EventEntry({
  event,
  locale = "pt-BR",
}: {
  event: PortfolioEvent;
  locale?: Locale;
}) {
  const english = locale === "en";
  return (
    <article
      className="event-entry"
      id={event.slug}
      tabIndex={-1}
      aria-labelledby={`${event.slug}-title`}
    >
      <header className="reveal">
        <p className="eyebrow">
          {event.year} · {event.category}
        </p>
        <h2 id={`${event.slug}-title`}>{event.name}</h2>
        <p className="section-intro">{event.description}</p>
      </header>
      {event.photos.length > 0 && (
        <div className="event-gallery">
          {event.photos.map((photo) => (
            <figure key={photo.src}>
              <a
                href={photo.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`${english ? "Enlarge" : "Ampliar"}: ${photo.alt}`}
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
      )}
      {event.takeaway && <p className="event-takeaway">{event.takeaway}</p>}
      <Button asChild variant="outline">
        <a href={event.source} target="_blank" rel="noreferrer">
          {event.sourceLabel ?? (english ? "View post" : "Ver publicação")}
          <span className="sr-only">
            {english ? " about " : " sobre "}
            {event.name}
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Button>
    </article>
  );
}
