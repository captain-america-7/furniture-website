import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";

// Dynamic imports to prevent server-side rendering mismatch on web API dependencies
const SmoothScroll = dynamic(() => import("./components/SmoothScroll"), { ssr: false });
const CustomCursor = dynamic(() => import("./components/CustomCursor"), { ssr: false });
const ThreeLogo = dynamic(() => import("./components/ThreeLogo"), { ssr: false });
const Navbar = dynamic(() => import("./components/Navbar"), { ssr: false });

export const metadata: Metadata = {
  title: "Aurelia | Designed for Architectural Living",
  description: "Aurelia is a premium luxury furniture brand showcasing bespoke walnut, brass, and boucle lounge chairs, low-profile linen sectional sofas, and private design consultation services.",
  keywords: ["luxury furniture", "modern furniture", "interior design", "minimalist sofa", "walnut chair", "Aurelia Design"],
  openGraph: {
    title: "Aurelia | Designed for Architectural Living",
    description: "Immersive luxury design storytelling. Bespoke handcrafted furniture.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <SmoothScroll>
          <CustomCursor />
          <ThreeLogo />
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
