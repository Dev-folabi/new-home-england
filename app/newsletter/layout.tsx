"use client";

import { MainNav } from "@/components/layout/MainNav";

export default function NewsletterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-warm-white">
      <MainNav />
      {children}
    </div>
  );
}
