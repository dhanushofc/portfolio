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
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAF9" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-eta-woad-62.vercel.app"),
  title: `${profileData.name} | AI/ML Engineer`,
  description: profileData.bio,
  keywords: [
    "Dhanush Ginkala",
    "AI/ML Engineer",
    "Deep Learning",
    "SatelliteGAN",
    "INCOIS",
    "IFHE",
    "Manim",
    "ConvLSTM",
    "Time-Series Forecasting",
    "Model Evaluation",
  ],
  authors: [{ name: profileData.name, url: profileData.links.github }],
  creator: profileData.name,
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://portfolio-eta-woad-62.vercel.app",
    title: `${profileData.name} | AI/ML Engineer`,
    description: profileData.tagline,
    siteName: `${profileData.name}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} | AI/ML Engineer`,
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: "AI/ML Engineer",
    description: profileData.bio,
    url: "https://portfolio-eta-woad-62.vercel.app",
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
      "Time-Series Forecasting",
      "Model Evaluation",
      "Foundation Models",
      "PyTorch",
      "Python",
      "SQL",
      "React",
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
      <body className="min-h-full flex flex-col font-sans bg-base text-fg">
        {children}
      </body>
    </html>
  );
}
