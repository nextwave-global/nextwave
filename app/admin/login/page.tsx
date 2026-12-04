import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-session";
import { LoginForm } from "./LoginForm";
import { SignedInPanel } from "./SignedInPanel";

export default async function AdminLoginPage() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  const signedIn = await verifyAdminSession(token);

  return (
    <main className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4 py-10">
      {signedIn ? <SignedInPanel /> : <LoginForm />}
    </main>
  );
}
