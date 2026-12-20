import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IssueTree Studio — AI Structured Problem-Solving Workbench",
  description:
    "Interactive Material Design 3 workbench powered by Gemini AI for SCQA framing, MECE issue trees, plain-English data checks, financial bridges, and executive memos.",
  openGraph: {
    title: "IssueTree Studio — AI Structured Problem-Solving Workbench",
    description:
      "Turn messy business problems into crystal-clear decisions with interactive issue trees, SQL checks, financial simulators, and Gemini AI coaching.",
    type: "website",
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
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--md-surface)] text-[var(--md-on-surface)] transition-colors duration-200 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
