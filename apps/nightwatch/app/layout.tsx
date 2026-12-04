import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/store";
import { Header } from "@/components/header";
import { TabBar } from "@/components/tab-bar";
import { Footer } from "@/components/footer";
import { AuthDialog, Toast } from "@/components/auth-dialog";
import { getNotifications } from "@/lib/api";
import { SITE } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Nightwatch: every night out in India", template: "%s · Nightwatch" },
  description: SITE.description,
  openGraph: { siteName: "Nightwatch", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  applicationName: "Nightwatch",
};

export const viewport: Viewport = {
  themeColor: "#08070b",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default async function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  const unread = (await getNotifications()).filter((n) => !n.read).length;
  return (
    <html lang="en-IN" className={`${archivo.variable} ${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh">
        <StoreProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
          <Header unread={unread} />
          <main id="main">{children}</main>
          <Footer />
          <TabBar />
          {modal}
          <AuthDialog />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
