import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL("https://www.westerncraftandconstruction.ca") };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const business = {"@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "name": "Western Craft & Construction", "url": "https://www.westerncraftandconstruction.ca", "telephone": "+1-587-321-0630", "email": "westerncraftandconstruction@gmail.com", "areaServed": ["Lethbridge", "Taber", "Coaldale", "Southern Alberta"], "description": "Owner-operated renovation and carpentry contractor in Southern Alberta."};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F5F3EF] text-[#17191B]">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
