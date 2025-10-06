"use client";

import { useEffect } from "react";

type GoogleAnalyticsProps = {
  gaMeasurementId?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export default function GoogleAnalytics({ gaMeasurementId }: GoogleAnalyticsProps) {
  const measurementId = gaMeasurementId || process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    if (!measurementId) return;
    if (window.dataLayer) return;
    window.dataLayer = window.dataLayer || [];
    const gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    gtag("js", new Date());
    gtag("config", measurementId, { send_page_view: true });
  }, [measurementId]);

  if (!measurementId) return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);} 
            gtag('js', new Date());
            gtag('config', '${measurementId}', { send_page_view: true });
          `,
        }}
      />
    </>
  );
}


