import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DanishWorks AI - Career Copilot",
    template: "%s | DanishWorks AI",
  },
  description: "AI-powered career copilot for jobs, resumes, interviews, and opportunity tracking.",
  keywords: [
    "AI career copilot",
    "resume reviewer",
    "job search",
    "internship search",
    "freelancing",
    "ATS score",
    "interview practice",
  ],
  applicationName: "DanishWorks AI",
  authors: [{ name: "DanishWorks AI" }],
  creator: "DanishWorks AI",
  openGraph: {
    title: "DanishWorks AI - Career Copilot",
    description: "Find opportunities, analyze resumes, prepare interviews, and plan your career with AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DanishWorks AI - Career Copilot",
    description: "AI-powered career platform for students, freelancers, and job seekers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
