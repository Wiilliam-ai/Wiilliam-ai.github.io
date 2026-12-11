import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "William Castro · Desarrollador Full Stack",
  robots: { index: false, follow: true },
  icons: { icon: "/icon.svg" },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fontVariables} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
