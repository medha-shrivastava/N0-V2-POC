import type { Metadata } from "next";
import { Providers } from "@/components/common/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lovable Clone",
  description: "Frontend scaffold",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
