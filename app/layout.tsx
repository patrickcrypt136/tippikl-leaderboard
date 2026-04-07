import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tippikl Ambassador Leaderboard",
  description: "Top Tippikl ambassadors ranked by points.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}