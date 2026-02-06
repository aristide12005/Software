import type { Metadata } from "next";
import { Titillium_Web } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { Providers } from "./providers";

const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["200", "300", "400", "600", "700", "900"]
});

export const metadata: Metadata = {
  title: "Dashboard UI",
  description: "Recreation of a premium dashboard design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" />
      </head>
      <body className={`${titillium.className} flex h-screen overflow-hidden`}>
        <Providers>
          <div className="flex h-screen w-full">
            <Sidebar />
            <main className="flex-1 flex flex-col overflow-hidden relative">
              <div className="absolute inset-0 overflow-y-auto scrollbar-hide">
                <Header />
                <div className="px-8 pb-8">
                  {children}
                </div>
              </div>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
