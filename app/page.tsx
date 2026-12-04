import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Pillars from "@/components/sections/Pillars";
import Programs from "@/components/sections/Programs";
import Registration from "@/components/sections/Registration";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/layout/Footer";
import { EventPopup } from "@/components/ui/EventPopup";
import { getAllEvents } from "@/lib/events-server";
import { getApprovedTestimonials } from "@/lib/testimonials-server";
import { computedStatus, pickFeaturedEvent } from "@/lib/events";

export const revalidate = 60;

async function safe<T>(label: string, load: () => Promise<T>, fallback: T) {
  try {
    return await load();
  } catch (error) {
    console.error(`Home: failed to load ${label}`, error);
    return fallback;
  }
}

export default async function Home() {
  const [events, testimonials] = await Promise.all([
    safe("events", getAllEvents, []),
    safe("testimonials", () => getApprovedTestimonials(), []),
  ]);

  const featured = pickFeaturedEvent(events);
  // Only events people could have attended
  const attendedEvents = events
    .filter((e) => ["past", "live"].includes(computedStatus(e)))
    .map(({ id, title }) => ({ id, title }));

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <Hero
        featured={
          featured
            ? {
                title: featured.title,
                date: featured.date,
                slug: featured.slug,
              }
            : null
        }
      />
      <Story />
      <Pillars />
      <Programs events={events} />
      <Registration event={featured} />
      <Testimonials testimonials={testimonials} events={attendedEvents} />
      <Footer />
      <EventPopup event={featured} />
    </main>
  );
}
