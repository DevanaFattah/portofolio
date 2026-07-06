import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Devana Fattah — Web Developer",
    template: "%s | Devana Fattah",
  },
  description:
    "Web Developer specializing in building REST APIs and web systems. Open to new opportunities.",
  keywords: ["Web Developer", "Software Engineer", "Frontend", "Full-Stack", "Portfolio"],
  authors: [{ name: "Devana Fattah" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Devana Fattah — Web Developer",
    description:
      "Web Developer specializing in building REST APIs and web systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Suppress hydration warning — next-themes modifies class before React hydrates
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh bg-background text-foreground font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
