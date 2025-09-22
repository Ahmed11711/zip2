// src/app/dashboard/data-entry/page.tsx - Main Data Entry Page

import { Metadata } from 'next';
import DataEntryClient from './DataEntryClient';

// SEO Metadata (Server Component)
export const metadata = {
  title: 'Data Entry - Add New Exam',
  description: 'Create and manage exams with MCQ, writing, graph and listening types.',
  keywords: [
    'Add exam',
    'Exam management',
    'e-learning',
    'LMS',
    'online exams'
  ],
  openGraph: {
    title: 'Data Entry - ASTAR',
    description: 'Create interactive exams with multiple question types',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Entry - ASTAR',
    description: 'Create interactive exams with multiple question types',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/dashboard/data-entry',
  },
};

// Server Component (for SEO and initial load performance)
export default function DataEntryPage() {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "ASTAR Exams Management",
            "description": "Create and manage online exams",
            "url": (process.env.NEXT_PUBLIC_SITE_URL || '') + "/dashboard/data-entry",
            "applicationCategory": "EducationApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "featureList": [
              "MCQ questions",
              "Writing questions",
              "Graph questions",
              "Audio recording",
              "Exam management",
              "Performance tracking"
            ]
          })
        }}
      />
      <DataEntryClient />
    </>
  );
}














