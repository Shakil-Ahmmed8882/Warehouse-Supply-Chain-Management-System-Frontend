import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Toaster } from "@/components/Toaster";
import "./globals.css";

// A plain, standard font; titles are semibold, never heavier than bold.
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StockFlow",
  description: "Warehouse & Supply Chain Management System",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
