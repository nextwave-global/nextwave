import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Resource Library | NextWave Global",
  description:
    "Access free PDF resources, guides, and books to help you learn, earn, and lead.",
};

export default function LibraryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
