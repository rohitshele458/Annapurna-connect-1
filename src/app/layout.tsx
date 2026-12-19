import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "AnnapurnaConnect — Real-Time Campus Surplus Food Rescue",
  description:
    "Connecting college messes and canteens with nearby NGOs and delivery partners to redistribute surplus cooked food quickly and safely.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FFFDF9] text-[#2B1810] antialiased selection:bg-[#EA580C]/15 selection:text-[#2B1810]">
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-[#EADFD4] bg-[#FAF4EE]/70 py-8 text-sm text-[#6B4C3B]">
              <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#EA580C] text-xs font-bold text-white">
                    A
                  </span>
                  <span className="font-semibold text-[#2B1810]">
                    AnnapurnaConnect
                  </span>
                  <span className="text-[#8A6B58]">
                    · Zero-Waste Campus Food Rescue Network
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <a href="/login/mess" className="hover:text-[#EA580C] transition-colors">
                    Mess Portal
                  </a>
                  <a href="/login/ngo" className="hover:text-[#EA580C] transition-colors">
                    NGO Portal
                  </a>
                  <a href="/login/delivery" className="hover:text-[#EA580C] transition-colors">
                    Delivery Fleet
                  </a>
                  <a href="/post" className="hover:text-[#EA580C] transition-colors">
                    Post Surplus Food
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
