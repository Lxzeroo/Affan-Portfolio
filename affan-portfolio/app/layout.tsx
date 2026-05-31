import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Affan — CS & Business Systems Developer",
  description: "Portfolio of Affan — Computer Science & Business Systems student. Developer, problem solver, and tech enthusiast specializing in cybersecurity, cloud architecture, and full-stack development.",
  keywords: ["Affan", "portfolio", "developer", "CS student", "cybersecurity", "cloud", "full stack"],
  openGraph: {
    title: "Affan — Developer & CS Student",
    description: "Building digital experiences that create real impact.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affan — Developer & CS Student",
    description: "Building digital experiences that create real impact.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
