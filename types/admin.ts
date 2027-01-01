import type { Scores } from "@/lib/scoring";
import type {
  ApplicationStatus,
  PaymentStatus,
  TestimonialStatus,
} from "@/types/db";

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

export interface AdminApplication {
  id: string;
  roleSlug: string;
  fullName: string;
  email: string;
  phone: string;
  university: string;
  course: string;
  level: string;
  experience: string | null;
  motivation: string;
  assessment: string;
  portfolio: string | null;
  availability: string;
  status: ApplicationStatus;
  interviewAt: string | null;
  interviewSentAt: string | null;
  scores: Scores;
  reviewNote: string | null;
  createdAt: string;
}
