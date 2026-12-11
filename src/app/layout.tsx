import type { Metadata } from "next";
import { LangProvider } from "@/components/lang";
import "./globals.css";

export const metadata: Metadata = {
  title: "I Gede Putra Wijaya — UI/UX Designer & AI Engineer",
  description:
    "Portfolio of I Gede Putra Wijaya: UI/UX design, AI engineering and graphic design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* App Router: head links apply to every page, so the lint rule does not apply. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Shippori+Mincho:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
