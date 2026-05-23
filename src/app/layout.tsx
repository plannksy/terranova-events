import "./globals.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/900.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TerraNova Events",
  description: "Official TerraNova Event Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="overflow-x-hidden bg-[#050816] antialiased">
        {children}
      </body>
    </html>
  );
}