import type { Metadata } from "next";
import Script from "next/script";
import { html } from "../../content/ikea";

const title = "IKEA Kitchen Installation Lethbridge | Western Craft & Construction";
const description = "Planning an IKEA kitchen in Lethbridge? Western Craft & Construction offers measurements, design, procurement coordination, demolition and IKEA kitchen installation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ikea-kitchen-installation-lethbridge" },
  openGraph: { title, description, url: "/ikea-kitchen-installation-lethbridge", siteName: "Western Craft & Construction", locale: "en_CA", type: "website" },
};

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/ikea.js" strategy="afterInteractive" />
    </>
  );
}
