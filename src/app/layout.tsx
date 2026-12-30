import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { shop } from "@/data/shop";

export const metadata: Metadata = {
  title: `${shop.name} | Phone & Laptop Repair in Deira`,
  description: `${shop.name} offers phone and laptop repair services in ${shop.location}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
