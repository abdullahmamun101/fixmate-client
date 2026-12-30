
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FixMate",
  description: "Find trusted home services with FixMate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          {children}
           <Footer />
        <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}

