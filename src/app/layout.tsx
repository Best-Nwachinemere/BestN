import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteData } from "@/lib/store";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://best-nwachinemere.netlify.app";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  const title = `${data.profile.name} — AI Governance & Empirical Discourse Researcher`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s · ${data.profile.name}`,
    },
    description: data.profile.shortBio,
    authors: [{ name: data.profile.name, url: SITE_URL }],
    keywords: [
      "Best Nwachinemere",
      "AI Governance",
      "Empirical Discourse Analysis",
      "Algorithmic Accountability",
      "EU AI Act",
      "CY Cergy Paris Université",
      "Laboratoire LT2D",
      "UNKNOWNPATH",
      "Digital Policy",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: SITE_URL,
      siteName: data.profile.name,
      title,
      description: data.profile.shortBio,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: data.profile.shortBio,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getSiteData();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bn-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader name={data.profile.name} />
        <main className="flex-1">{children}</main>
        <SiteFooter profile={data.profile} />
      </body>
    </html>
  );
}
