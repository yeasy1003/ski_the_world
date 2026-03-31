import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteChrome } from "@/src/components/site-chrome";
import { getCurrentLocale } from "@/src/lib/server-locale";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ski_the_world",
    template: "%s | ski_the_world"
  },
  description:
    "A ski product focused on resort discovery, Feishu-backed ski logging, and season review."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const locale = await getCurrentLocale();

  return (
    <html lang={locale}>
      <body>
        <SiteChrome locale={locale}>{children}</SiteChrome>
      </body>
    </html>
  );
}
