import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pratita Sujatmika — Software Engineer",
  description:
    "Swipe through my roles and skills like Tinder. Match with the right profile and let's connect!",
  keywords: [
    "software engineer",
    "fullstack developer",
    "backend engineer",
    "golang",
    "typescript",
    "nodejs",
    "postgresql",
  ],
  openGraph: {
    title: "Pratita Sujatmika — Swipe to Match",
    description: "A Tinder-style portfolio. Swipe right to connect!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
