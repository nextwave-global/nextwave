import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login | NextWave Global",
  description: "Admin dashboard login",
  robots: { index: false, follow: false },
};

export default function AdminLoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
