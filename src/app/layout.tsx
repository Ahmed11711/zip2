import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Astra | E-Learning Platform",
  description: "Advanced e-learning platform for teachers and students with exam creation, grading, and analytics",
  keywords: ["e-learning", "education", "exams", "teaching", "learning", "assessment"],
  authors: [{ name: "Astra Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Astra | E-Learning Platform",
    description: "Advanced e-learning platform for teachers and students with exam creation, grading, and analytics",
    url: "https://astra-learning.com",
    siteName: "Astra",
    images: [
      {
        url: "/astra-og.png",
        width: 1200,
        height: 630,
        alt: "Astra E-Learning Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astra | E-Learning Platform",
    description: "Advanced e-learning platform for teachers and students with exam creation, grading, and analytics",
    images: ["/astra-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
