import { EventLanding } from "@/components/event-landing";

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Бизнес-бранч: План, как зарабатывать на нейросетях в 2027 году",
  startDate: "2026-12-19",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  isAccessibleForFree: true,
  description:
    "Презентация продуктов METABOX. Темы: как монетизировать умения в ИИ, какие инструменты использовать и как начинать новичку.",
  location: {
    "@type": "VirtualLocation",
    url: "https://mbpresent-asimo.vercel.app/",
  },
  organizer: {
    "@type": "Organization",
    name: "METABOX",
    url: "https://mbstart.com/",
  },
  performer: {
    "@type": "Person",
    name: "Кирилл Молодой",
    affiliation: "ASIMO.BY",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <EventLanding />
    </>
  );
}
