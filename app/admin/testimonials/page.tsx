import { AdminShell } from "@/components/admin/AdminShell";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";

export default function AdminTestimonialsPage() {
  return (
    <AdminShell
      title="Testimonials"
      subtitle="Approve what appears on the site. Only approved testimonials are public."
    >
      <TestimonialsManager />
    </AdminShell>
  );
}
