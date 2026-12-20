import Image from "next/image";
import Link from "next/link";
import { Icon, PageSection, PageTitle, SectionTitle } from "@/components/ui";

export const metadata = {
  title: "Events & Activities",
  description: "Upcoming and past events and activities by Northern Youth Initiative in Moyale.",
};

// Add new events here. `endDate` (YYYY-MM-DD) decides whether an event is
// listed as upcoming or past; the split is recalculated on every build/deploy.
const EVENTS = [
  {
    title: "16 Days of Activism",
    date: "November 25 - December 10, 2025",
    endDate: "2025-12-10",
    location: "Moyale Community Centers",
    image: "https://ucarecdn.com/d68129c1-f3c7-423d-94b9-2301d7028981/-/format/auto/",
    description:
      "Campaign against gender-based violence featuring workshops, community dialogues, and youth-led advocacy initiatives.",
  },
];

function EventCard({ event }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-2xl mx-auto">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={event.image}
          alt={`${event.title} event at Northern Youth Initiative`}
          fill
          sizes="(max-width: 672px) 100vw, 672px"
          className="object-cover transform hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 font-montserrat text-brand-gold">{event.title}</h3>
        <div className="flex items-center mb-2 text-brand-gold">
          <Icon style="far" name="fa-calendar-days" className="mr-2" />
          <p className="font-raleway text-sm">{event.date}</p>
        </div>
        <div className="flex items-center mb-4 text-brand-gold">
          <Icon name="fa-location-dot" className="mr-2" />
          <p className="font-raleway text-sm">{event.location}</p>
        </div>
        <p className="text-gray-600 font-raleway text-sm">{event.description}</p>
      </div>
    </div>
  );
}

export default function EventsPage() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = EVENTS.filter((e) => e.endDate >= today);
  const past = EVENTS.filter((e) => e.endDate < today);

  return (
    <PageSection className="bg-brand-light">
      <PageTitle>Events &amp; Activities</PageTitle>

      <SectionTitle>Upcoming Events</SectionTitle>
      {upcoming.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 mb-16">
          {upcoming.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 font-raleway mb-16 max-w-xl mx-auto">
          No upcoming events are scheduled right now. Follow us on social media
          or{" "}
          <Link href="/#contact" className="text-brand-gold hover:text-brand-gold-dark underline">
            get in touch
          </Link>{" "}
          to hear about our next activities.
        </p>
      )}

      {past.length > 0 && (
        <>
          <SectionTitle>Past Events</SectionTitle>
          <div className="grid grid-cols-1 gap-8">
            {past.map((event) => (
              <EventCard key={event.title} event={event} />
            ))}
          </div>
        </>
      )}
    </PageSection>
  );
}
