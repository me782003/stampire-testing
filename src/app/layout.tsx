import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stampire — Collect the World, One Stamp at a Time",
  description:
    "Discover iconic places, collect rare digital stamps, and share your adventures with a global community of explorers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#080d1a] text-white overflow-x-hidden">{children}</body>
    </html>
  );
}
