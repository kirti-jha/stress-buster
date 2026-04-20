import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import DisclaimerBanner from "@/components/shared/DisclaimerBanner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SereneMind | Anonymous Mental Health Support",
  description: "A safe, anonymous space for emotional support and mood tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-slate-50 flex flex-col`}>
        <Navbar />
        <div className="md:pt-16 pb-20 md:pb-0 flex-1">
          <DisclaimerBanner />
          <main className="max-w-4xl mx-auto p-4 md:p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
