import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/sites/gearbuff/header";
import { Footer } from "@/components/sites/gearbuff/footer";
import { site } from "@/lib/gearbuff";


export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  icons: { icon: "/images/logo-5414j43.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" />
      </head>
      <body className="min-h-screen antialiased">
        <script src="/demo-form.js" async />
        <Header />
        <main className="pb-5">{children}</main>
        <Footer />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
