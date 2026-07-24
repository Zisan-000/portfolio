import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import PortfolioNavbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";

// 1. Configure Plus Jakarta Sans correctly
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Zisan.dev",
  description: "Full Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // 2. Add the font variable to the html tag
      className={`h-full antialiased scroll-smooth scroll-pt-28 ${jakarta.variable}`}
    >
      {/* 3. Apply jakarta.className to the body so it takes effect globally */}
      <body className={`${jakarta.className} min-h-full flex flex-col`}>
        <PortfolioNavbar />
        <Toaster position="bottom-right" />
        <main>{children}</main>
      </body>
    </html>
  );
}
