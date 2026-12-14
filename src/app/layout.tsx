import type { Metadata } from "next";
import { Geist, Geist_Mono, Iceberg } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const iceberg = Iceberg({
  variable: "--font-iceberg",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://readdir.dev"),
  title: {
    default: "readdir.dev",
    template: "%s | readdir.dev",
  },
  description: "A personal blog about development and tech.",
  openGraph: {
    type: "website",
    siteName: "readdir.dev",
    title: "readdir.dev",
    description: "A personal blog about development and tech.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "readdir.dev",
    description: "A personal blog about development and tech.",
  },
};

import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${iceberg.variable} ${geistMono.variable} antialiased min-h-screen bg-background font-sans text-foreground tracking-tight`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <header className="absolute top-4 right-4 z-50">
            <ModeToggle />
          </header>
          <main className="min-h-screen">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
