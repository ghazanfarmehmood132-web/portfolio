import type { Metadata, Viewport } from "next";
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ghazanfarmehmood.vercel.app"),
  title: "Ghazanfar Mehmood — Ghazanfar Dev | Junior Full-Stack Web Developer",
  description:
    "Ghazanfar Mehmood — Fresher web developer from Karachi, Pakistan. I build modern, responsive websites with HTML, CSS, Bootstrap, PHP, Laravel, MySQL and WordPress. Explore my universe: TASHA Kitchen e-commerce, skills, journey and contact.",
  keywords: [
    "Ghazanfar Mehmood",
    "Ghazanfar Dev",
    "Web Developer Karachi",
    "PHP Developer",
    "Laravel Developer",
    "Frontend Developer",
    "WordPress Developer",
    "Fresher Web Developer",
  ],
  authors: [{ name: "Ghazanfar Mehmood" }],
  creator: "Ghazanfar Mehmood",
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://ghazanfarmehmood.vercel.app",
    siteName: "Ghazanfar Dev — Ghazanfar Mehmood",
    title: "Ghazanfar Mehmood — Ghazanfar Dev | Junior Full-Stack Web Developer",
    description:
      "Fresher web developer from Karachi building modern, responsive websites with HTML, CSS, Bootstrap, PHP, Laravel, MySQL and WordPress.",
    images: [{ url: "/photo.jpg", width: 1254, height: 1254, alt: "Ghazanfar Mehmood — Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghazanfar Mehmood — Ghazanfar Dev | Junior Full-Stack Web Developer",
    description:
      "Fresher web developer from Karachi building modern, responsive websites.",
    images: ["/photo.jpg"],
  },
  icons: { icon: "/logo-gd-square.png" },
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-space text-ice font-body overflow-x-hidden">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
