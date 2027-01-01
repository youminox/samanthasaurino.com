import type { ReactNode } from "react";
import Script from "next/script";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Google AdSense loaded exclusively on /blog/* so the portfolio homepage stays fast and ad-free */}
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1070738569472471"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      {children}
    </>
  );
}
