import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Footer } from "@/components/layout/Footer";
import './globals.css';
import { Poppins, PT_Serif_Caption } from 'next/font/google';

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Astra | E-Learning Platform",
  description: "Advanced e-learning platform for teachers and students with exam creation, grading, and analytics",
  keywords: ["e-learning", "education", "exams", "teaching", "learning", "assessment"],
  authors: [{ name: "Astra Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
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
        suppressHydrationWarning={true}
        className={`${inter.variable} font-sans antialiased`}
      >
        <div className="flex flex-col min-h-screen">
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  );

}
