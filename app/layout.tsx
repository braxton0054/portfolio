import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Braxton Kipchumba | Developer & Tech Entrepreneur",
  description:
    "Portfolio of Braxton Kipchumba — Full-stack developer, founder of EAVI, Wowfly, and AI infrastructure builder. BSc Computer Science, University of Eldoret.",
  keywords: [
    "Braxton Kipchumba",
    "developer",
    "Kenya",
    "EAVI",
    "Wowfly",
    "Next.js",
    "Supabase",
    "full-stack",
  ],
  openGraph: {
    title: "Braxton Kipchumba | Developer & Tech Entrepreneur",
    description:
      "Full-stack developer building school management systems, AI agents, and digital products.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
