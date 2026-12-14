import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drop Update",
  description: "Where the update dey? Parties, festivals and food, all over Nigeria.",
  applicationName: "Drop Update",
  openGraph: { title: "Drop Update", description: "Where the update dey? Parties, festivals and food, all over Nigeria.", siteName: "Drop Update", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffcf00" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
