// src/app/dashboard/data-entry/page.tsx - Main Data Entry Page

import { Metadata } from 'next';
import DataEntryClient from './DataEntryClient';

// SEO Metadata (Server Component)
export const metadata = {
  title: 'إدارة البيانات - إضافة امتحان جديد',
  description: 'إنشاء وإدارة الامتحانات الإلكترونية مع أنواع مختلفة من الأسئلة: الاختيار من متعدد، المقالية، البيانية، والتسجيل الصوتي',
  keywords: [
    'إضافة امتحان',
    'إدارة الامتحانات',
    'أسئلة إلكترونية',
    'التعلم الإلكتروني',
    'نظام إدارة التعلم',
    'اختبارات إلكترونية'
  ],
  openGraph: {
    title: 'إدارة البيانات - منصة التعلم الإلكتروني',
    description: 'إنشاء امتحانات تفاعلية مع أنواع مختلفة من الأسئلة',
    type: 'website',
    locale: 'ar_EG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'إدارة البيانات - منصة التعلم الإلكتروني',
    description: 'إنشاء امتحانات تفاعلية مع أنواع مختلفة من الأسئلة',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/data-entry',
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
            "name": "منصة إدارة الامتحانات الإلكترونية",
            "description": "نظام شامل لإنشاء وإدارة الامتحانات الإلكترونية",
            "url": process.env.NEXT_PUBLIC_SITE_URL + "/data-entry",
            "applicationCategory": "EducationApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "featureList": [
              "إنشاء أسئلة متعددة الخيارات",
              "أسئلة مقالية",
              "أسئلة بيانية تفاعلية",
              "تسجيل صوتي للإجابات",
              "إدارة الامتحانات",
              "تتبع الأداء"
            ]
          })
        }}
      />
      <DataEntryClient />
    </>
  );
}
