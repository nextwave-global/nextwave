import { AdminShell } from "@/components/admin/AdminShell";
import { RegistrationsTable } from "@/components/admin/RegistrationsTable";

export default function AdminDashboard() {
  return (
    <AdminShell
      title="Registrations"
      subtitle="Verify payments, manage attendees and free up slots."
    >
      <RegistrationsTable />
    </AdminShell>
  );
}
