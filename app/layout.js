import "./globals.css";

const siteUrl = "https://udls-my-web-3-0.vercel.app";
const title = "Lahiru Sandaruwan Portfolio";
const description =
  "Portfolio of U.D. Lahiru Sandaruwan, Associate Software Engineer and Full-Stack Developer in Colombo, Sri Lanka. Web, mobile and desktop software, UI/UX and graphic design.";
const ogImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "UDLS logo",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: title,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="loading" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;600;700;800&family=Figtree:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
