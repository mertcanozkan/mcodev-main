import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ChatWidget from "@/components/ui/ChatWidget";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL ?? "https://mcodev.co.uk"),
  title: {
    default: "MCODev — Premium Frontend Developer",
    template: "%s | MCODev",
  },
  description:
    "MCODev is a premium frontend development brand specialising in React, Next.js, and modern web experiences. Fast, accessible, and beautifully crafted.",
  keywords: [
    "frontend developer",
    "React developer",
    "Next.js developer",
    "UI developer",
    "web developer UK",
    "MCODev",
  ],
  authors: [{ name: "MCODev" }],
  creator: "MCODev",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://mcodev.co.uk",
    siteName: "MCODev",
    title: "MCODev — Premium Frontend Developer",
    description:
      "Crafting exceptional digital experiences with React, Next.js, and modern web technologies.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MCODev — Premium Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MCODev — Premium Frontend Developer",
    description:
      "Crafting exceptional digital experiences with React, Next.js, and modern web technologies.",
    images: ["/og-image.jpg"],
    creator: "@mcodev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#080b14",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Flash-prevention: apply saved theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;var dark=s?s==='dark':p;if(!dark)document.documentElement.classList.add('light');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface-900 text-text-primary">
        <ScrollProgress />
        {!isAdmin && <Navbar />}
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        {!isAdmin && <Footer />}
        {!isAdmin && <ChatWidget />}
        <Toaster
          position="bottom-right"
          containerStyle={{ bottom: isAdmin ? 24 : 100, right: 24 }}
          toastOptions={{
            duration: 4000,
            style: {
              background: "#1a2233",
              color: "#f0f4ff",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: "0.75rem",
              fontSize: "0.875rem",
            },
            success: {
              iconTheme: { primary: "#6366f1", secondary: "#f0f4ff" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#f0f4ff" },
            },
          }}
        />
      </body>
    </html>
  );
}
