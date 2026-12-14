import { events } from "@/content/events";
import { EventEntry } from "@/components/events/event-entry";
import { PageHeading } from "@/components/ui/page-heading";
import { ItemListSchema, PageSchema } from "@/components/seo/structured-data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Eventos e hackathons",
  "Eventos e projetos de Lucas Estrela, do Hackathon SESI Experience e NASA Space Apps à missão técnica no Web Summit Lisboa.",
  "/eventos",
);
export default function EventsPage() {
  return (
    <>
      <PageSchema
        name="Eventos e hackathons"
        path="/eventos"
        type="CollectionPage"
      />
      <ItemListSchema
        name="Eventos e hackathons de Lucas Estrela"
        items={events.map((event) => ({
          name: event.name,
          path: `/eventos#${event.slug}`,
        }))}
      />
      <PageHeading
        eyebrow="Encontros e experiências"
        title="Eventos"
        description="Pessoas, ideias e projetos que fazem parte da minha trajetória. Registros dos hackathons e encontros de tecnologia de que participei."
      />
      <nav className="event-index" aria-label="Eventos nesta página">
        {events.map((event) => (
          <a key={event.slug} href={`#${event.slug}`}>
            {event.name}
          </a>
        ))}
      </nav>
      <div>
        {events.map((event) => (
          <EventEntry key={event.slug} event={event} />
        ))}
      </div>
    </>
  );
}
