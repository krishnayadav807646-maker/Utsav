import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utsav — Celebrate Every Moment",
  description: "Discover trusted wedding and event vendors, compare services and plan your celebration with Utsav.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
