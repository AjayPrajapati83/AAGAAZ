import type { Metadata } from "next";
import { Cinzel_Decorative, Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  variable: "--font-cinzel-decorative",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AAGAAZ 2026-27",
  description: "Join AAGAAZ 2026-27, a two-day inter-collegiate fest at Lords Universal College, Mumbai. 30-31 January 2027. Experience MAYANAGARI - A World Beyond Imagination with 80+ colleges participating.",
  keywords: ["AAGAAZ", "MAYANAGARI", "Lords Universal College", "Inter-collegiate fest", "Mumbai", "College fest", "2027"],
  icons: {
    icon: [
      { url: '/aagaaz-logo-favicon.png' },
      { url: '/aagaaz-logo-favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/aagaaz-logo-favicon.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/aagaaz-logo-favicon.png' },
    ],
    shortcut: '/aagaaz-logo-favicon.png',
  },
  openGraph: {
    title: "AAGAAZ 2026-27 | MAYANAGARI",
    description: "A two-day inter-collegiate fest. 30-31 January 2027. A World Beyond Imagination.",
    type: "website",
    images: ['/images/aagaaz-logo-white.png'],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${cinzel.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/aagaaz-logo-favicon.png" type="image/png" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
