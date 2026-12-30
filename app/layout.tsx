import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";

const title = "Olutech DigitalHub | Online cyber cafe, research and IoT";
const description =
  "Registrations, documents, research help and IoT engineering from a registered Ilorin business. See the written scope and price in naira before you pay.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Olutech DigitalHub" },
  description,
  metadataBase: new URL("https://olutechworld.com"),
  applicationName: "Olutech DigitalHub",
  keywords: [
    "Olutech DigitalHub",
    "Olutech e-Services Desk",
    "Olutech Digital Research Desk",
    "Olutech Digital Lab",
    "online cyber cafe Nigeria",
    "research assistant services Nigeria",
    "IoT and embedded systems Nigeria"
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/olutech-symbol.webp" },
  // Opts the page into the operating system's text scale where the browser supports it.
  other: { "text-scale": "scale" },
  openGraph: {
    title: "Olutech DigitalHub | One hub for three services",
    description,
    url: "https://olutechworld.com",
    siteName: "Olutech DigitalHub",
    locale: "en_NG",
    type: "website",
    images: [{ url: "/og-image-v2.jpg", width: 1200, height: 630, alt: "Olutech DigitalHub: one hub for your digital tasks, research and engineering" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Olutech DigitalHub | One hub for three services",
    images: ["/og-image-v2.jpg"],
    description
  }
};

export const viewport: Viewport = {
  themeColor: "#0b6b2b",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Browser extensions (for example ones that add data-* attributes) modify <html> before React
    // loads. suppressHydrationWarning silences that mismatch for this one element only.
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
