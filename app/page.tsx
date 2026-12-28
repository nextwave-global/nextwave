import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import StartHere from "@/components/sections/StartHere";
import About from "@/components/sections/About";
import Events from "@/components/sections/Events";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/layout/Footer";
import { getAllEvents, getRegistrationCount } from "@/lib/events-server";
import { getApprovedTestimonials } from "@/lib/testimonials-server";
import { computedStatus, pickFeaturedEvent } from "@/lib/events";
import { SITE } from "@/lib/site";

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
  const [events, testimonials, students] = await Promise.all([
    safe("events", getAllEvents, []),
    safe("testimonials", () => getApprovedTestimonials(), []),
    safe("registration count", getRegistrationCount, 0),
  ]);

  const featured = pickFeaturedEvent(events);
  const otherEvents = featured
    ? events.filter((e) => e.id !== featured.id)
    : events;
  const eventsHosted = events.filter(
    (e) => computedStatus(e) === "past",
  ).length;
  // Only events people could have attended
  const attendedEvents = events
    .filter((e) => ["past", "live"].includes(computedStatus(e)))
    .map(({ id, title }) => ({ id, title }));

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    sameAs: Object.values(SITE.socials),
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE.email,
      contactType: "customer support",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
        <Navbar />
        <Hero event={featured} stats={{ eventsHosted, students }} />
        <StartHere />
        <About />
        <Events events={otherEvents} hasFeatured={!!featured} />
        <Testimonials testimonials={testimonials} events={attendedEvents} />
        <Footer />
      </main>
    </>
  );
}
