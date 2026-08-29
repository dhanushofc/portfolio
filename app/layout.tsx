import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1e1e2e" },
    { media: "(prefers-color-scheme: light)", color: "#eff1f5" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dhanushginkala.dev"),
  title: `${profileData.name} | Deep Learning & Full-Stack Systems Engineer`,
  description: profileData.bio,
  keywords: [
    "Dhanush Ginkala",
    "Deep Learning",
    "Computer Vision",
    "SatelliteGAN",
    "INCOIS",
    "IFHE",
    "Manim",
    "ConvLSTM",
    "Spatiotemporal Forecasting",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "Catppuccin",
  ],
  authors: [{ name: profileData.name, url: profileData.links.github }],
  creator: profileData.name,
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://dhanushginkala.dev",
    title: `${profileData.name} | Deep Learning & Full-Stack Systems Engineer`,
    description: profileData.tagline,
    siteName: `${profileData.name} Dossier`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} | Deep Learning & Full-Stack Engineer`,
    description: profileData.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured schema for search engines
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: "Deep Learning & Full-Stack Systems Engineer",
    description: profileData.bio,
    url: "https://dhanushginkala.dev",
    sameAs: [
      profileData.links.github,
      profileData.links.linkedin,
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: profileData.education.institution,
    },
    knowsAbout: [
      "Deep Learning",
      "Computer Vision",
      "Spatiotemporal Forecasting",
      "Full-Stack Web Development",
      "PyTorch",
      "React",
      "Next.js",
      "Python",
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storedTheme = localStorage.getItem('portfolio-theme');
                  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const initialTheme = storedTheme ?? (systemPrefersDark ? 'dark' : 'light');
                  if (initialTheme === 'light') {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {
                  console.error(e);
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-ctp-base text-ctp-text">
        {children}
      </body>
    </html>
  );
}
