import React from "react";
import { NavBar } from "@/layout/NavBar/NavBar";
import { Footer } from "@/layout/Footer/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
