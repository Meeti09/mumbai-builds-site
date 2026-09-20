import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./gn-03.css";

const DESCRIPTION =
  "A Mumbai-wide student innovation platform connecting promising builders with industry, technology, mentors, and real-world problems.";

/** Shared across the favicon, the app icon and the social card. */
const LOGO = "/art/assets/mumbai_builds_logo.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mumbaibuilds.tech"),
  title: "Mumbai Builds — Build What Matters",
  description: DESCRIPTION,
  // The browser-tab icon and the iOS home-screen icon are src/app/icon.png
  // (512x512) and src/app/apple-icon.png (180x180), both resized from
  // public/art/assets/mumbai_builds_tab_logo.jpg — the App Router file
  // convention emits the <link rel="icon"> / apple-touch-icon tags itself, so
  // no `icons` key belongs here.
  openGraph: {
    title: "Mumbai Builds — Build What Matters",
    description: DESCRIPTION,
    type: "website",
    siteName: "Mumbai Builds",
    images: [
      { url: LOGO, width: 493, height: 506, alt: "Mumbai Builds" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mumbai Builds — Build What Matters",
    description: DESCRIPTION,
    images: [LOGO],
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Google Sans isn't in next/font/google, and self-hosting would mean
            vendoring ~25 unicode subsets per weight (the timeline needs the
            Devanagari subset). */}
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-hidden max-w-[100vw] bg-[#0e0e0e]">
        {children}
      </body>
    </html>
  );
}
