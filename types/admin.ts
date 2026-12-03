import type { PaymentStatus } from "@/types/db";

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
