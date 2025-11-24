import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["greek"],
  variable: "--font-primary",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Φωτοσύνθεση · Δημιουργική Νοημοσύνη",
  description:
    "Φωτοσύνθεση: οικοσύστημα τεχνητής νοημοσύνης που καλλιεργεί κείμενα με ζωντανή ενέργεια και φυσική αρμονία."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el">
      <body className={notoSans.variable}>{children}</body>
    </html>
  );
}
