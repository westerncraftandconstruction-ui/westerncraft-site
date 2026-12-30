import type { Metadata } from "next";
import Script from "next/script";
import { html } from "../content/home";

const title = "Western Craft & Construction | Renovations & Carpentry in Southern Alberta";
const description = "Professional kitchen and bathroom renovations, basement development, custom cabinetry and carpentry. Serving Lethbridge, Taber, Coaldale and Southern Alberta.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Western Craft & Construction", locale: "en_CA", type: "website" },
};

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/home.js" strategy="afterInteractive" />
    </>
  );
}
