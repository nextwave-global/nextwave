import { AdminShell } from "@/components/admin/AdminShell";
import { ApplicationsManager } from "@/components/admin/ApplicationsManager";

export default function AdminApplicationsPage() {
  return (
    <AdminShell
      title="Applications"
      subtitle="Review people applying to join the team. Changing a status doesn't email the applicant."
    >
      <ApplicationsManager />
    </AdminShell>
  );
}
