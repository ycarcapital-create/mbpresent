import { EventLanding } from "@/components/event-landing";

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Бизнес-бранч: План, как зарабатывать на нейросетях в 2027 году",
  startDate: "2026-12-19",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  description:
    "Презентация продуктов METABOX. Темы: как монетизировать умения в ИИ, какие инструменты использовать и как начинать новичку.",
  location: {
    "@type": "Place",
    name: "Минск",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Минск",
      addressCountry: "BY",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "METABOX",
    url: "https://mbstart.com/",
    email: "info@mbstart.com",
  },
  performer: {
    "@type": "Person",
    name: "Кирилл Молодой",
    affiliation: "ASIMO.BY",
  },
  offers: {
    "@type": "Offer",
    price: "25",
    priceCurrency: "BYN",
    availability: "https://schema.org/InStock",
    description: "25 BYN для первых 50 участников. Обычная цена 175 BYN.",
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
