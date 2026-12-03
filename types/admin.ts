import type { PaymentStatus, TestimonialStatus} from "@/types/db";

export interface AdminRegistration {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: "confirmed" | "cancelled" | "waitlisted";
  payment_status: PaymentStatus;
  payment_reference: string | null;
  createdAt: string;
  event: { id?: string; title?: string; date?: string };
}

export interface AdminTestimonial {
  id: string;
  name: string;
  role: string | null;
  email: string;
  quote: string;
  rating: number;
  status: TestimonialStatus;
  isFeatured: boolean;
  createdAt: string;
  reviewedAt: string | null;
  eventTitle: string | null;
}
