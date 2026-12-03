import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Pillars from "@/components/sections/Pillars";
import Programs from "@/components/sections/Programs";
import Registration from "@/components/sections/Registration";
import Footer from "@/components/layout/Footer";
import { EventPopup } from "@/components/ui/EventPopup";
import { getAllEvents } from "@/lib/events-server";
import { pickFeaturedEvent } from "@/lib/events";
import type { DbEvent } from "@/types/db";

export const revalidate = 60;

export default async function Home() {
  let events: DbEvent[] = [];
  try {
    events = await getAllEvents();
  } catch (error) {
    console.error("Home: failed to load events", error);
  }
  const featured = pickFeaturedEvent(events);

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Story />
      <Pillars />
      <Programs />
      <Registration event={featured} />
      <Footer />
      <EventPopup event={featured} />
    </main>
  );
}
