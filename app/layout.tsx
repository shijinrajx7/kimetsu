import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "KIMETSU — The Demon Slayer Archive",
  description: "A cinematic fan-made Demon Slayer character archive.",
  themeColor: "#090606"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
