import "server-only";
import { revalidatePath } from "next/cache";

export function revalidateEventPages(slug?: string | null) {
  revalidatePath("/");
  revalidatePath("/events");
  if (slug) revalidatePath(`/events/${slug}`);
}

export function revalidateTestimonials() {
  revalidatePath("/");
}
