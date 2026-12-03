export type EventStatus = "draft" | "upcoming" | "live" | "past" | "cancelled";

export interface Speaker {
  name: string;
  title?: string;
  bio?: string;
  photo?: string | null;
  socials?: {
    linkedin?: string;
    x?: string;
    whatsapp?: string;
    website?: string;
  };
}

export interface DbEvent {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  description: string;
  category: string;

  // legacy human-readable (kept for emails and old clients)
  date: string;
  time: string;

  venue: string;
  price: string;
  status: string; // legacy
  image: string | null;

  capacity: number;
  registered: number;
  created_at: string;
  updated_at: string;

  // automated fields
  starts_at: string | null;
  ends_at: string | null;
  timezone: string | null;

  flyer_url: string | null;
  flyers: string[];
  speakers: string[]; // legacy: names only
  speakers_data: Speaker[]; // new: structured

  is_featured: boolean;
  override_status: EventStatus | null;
  registration_open: boolean;
  tags: string[];
  whatsapp_url: string | null;
  updated_by: string | null;

  // from view
  computed_status: EventStatus;

  // Payment fields
  payment_required?: boolean;
  payment_bank_name?: string | null;
  payment_account_name?: string | null;
  payment_account_number?: string | null;
  payment_amount?: number | null;
  payment_currency?: string | null;
  payment_instructions?: string | null;

  // Meeting fields
  meeting_url?: string | null;
  meeting_notes?: string | null;
}

export type PaymentInfo = {
  required: boolean;
  bankName: string | null;
  accountName: string | null;
  accountNumber: string | null;
  amount: number | null;
  currency: string;
  instructions: string | null;
};

export interface DbRegistration {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  event_id: string;
  status: "confirmed" | "cancelled" | "waitlisted";
  created_at: string;
  updated_at: string;
  payment_status: "not_required" | "pending" | "verified" | "rejected";
  payment_reference: string | null;
  payment_verified_at: string | null;
  meeting_access_token: string | null;
}

export function getPaymentInfo(e: DbEvent): PaymentInfo {
  return {
    required: !!e.payment_required,
    bankName: e.payment_bank_name ?? null,
    accountName: e.payment_account_name ?? null,
    accountNumber: e.payment_account_number ?? null,
    amount: e.payment_amount ?? null,
    currency: e.payment_currency ?? "NGN",
    instructions: e.payment_instructions ?? null,
  };
}

export type PaymentStatus =
  | "not_required"
  | "pending"
  | "verified"
  | "rejected";

export function regIsPaid(
  status: PaymentStatus | string | null | undefined,
): boolean {
  return status === "not_required" || status === "verified";
}

export type TestimonialStatus = "pending" | "approved" | "rejected";

export interface DbTestimonial {
  id: string;
  name: string;
  role: string | null;
  email: string;
  quote: string;
  rating: number;
  event_id: string | null;
  status: TestimonialStatus;
  is_featured: boolean;
  reviewed_at: string | null;
  reviewed_by: string | null;
  created_at: string;
  updated_at: string;
}

/** What visitors see: never includes the email. */
export interface PublicTestimonial {
  id: string;
  name: string;
  role: string | null;
  quote: string;
  rating: number;
  isFeatured: boolean;
  eventTitle: string | null;
}
