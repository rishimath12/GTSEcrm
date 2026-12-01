import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GTSE CRM", template: "%s | GTSE CRM" },
  description:
    "A connected workspace for GTSE sales, reservations, and team reporting.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
