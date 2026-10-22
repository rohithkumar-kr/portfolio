import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Rohith Kumar — Student Developer & Full-Stack, Mobile & AI Specialist",
  description:
    "Personal developer portfolio of Rohith Kumar. Computer science student building full-stack web, Android, and AI-driven applications with Next.js, TypeScript, Kotlin, Jetpack Compose, Python, FastAPI, and PostgreSQL.",
  keywords: [
    "Rohith Kumar",
    "Portfolio",
    "Student Developer",
    "Full-Stack Web Development",
    "Android Development",
    "Kotlin",
    "Jetpack Compose",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Machine Learning",
  ],
  authors: [{ name: "Rohith Kumar" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#050505] text-[#ededed] antialiased selection:bg-[#e8e4dc] selection:text-[#050505]">
        {children}
      </body>
    </html>
  );
}
