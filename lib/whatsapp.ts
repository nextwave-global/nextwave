import { SITE } from "@/lib/site";

export function whatsappLink(text: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Prefilled "I've paid, here's my receipt" message for the admin's WhatsApp. */
export function whatsappReceiptUrl(o: {
  fullName?: string | null;
  eventTitle: string;
  reference?: string | null;
  amount?: string | null;
}): string {
  const lines = [`Hi NextWave Global, I've paid for ${o.eventTitle}.`];
  if (o.fullName) lines.push(`Name: ${o.fullName}`);
  if (o.amount) lines.push(`Amount: ${o.amount}`);
  if (o.reference) lines.push(`Reference: ${o.reference}`);
  lines.push("My receipt is attached.");
  return whatsappLink(lines.join("\n"));
}
