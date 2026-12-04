import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "ProductDNA: Agentic Product Intelligence for AI Commerce",
  description: "ProductDNA enriches your product catalog so search engines, ad platforms and AI shopping agents can understand and recommend what you sell.",
  icons: { icon: "/logo.png" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><head>
      <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    </head><body>{children}</body></html>
  );
}
