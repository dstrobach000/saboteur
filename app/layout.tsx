import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saboteur - Stealth Playground Prototype",
  description: "Phase 1 stealth loop validation prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
