import type { Metadata } from "next";
import "./globals.css";
import { APP } from "../../app-settings"; // central app config

export const metadata: Metadata = {
  title: `${APP.name} — ${APP.slogan}`,
  description: APP.slogan,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Use direction/lang from app-settings to support LTR/RTL projects
  return (
    <html lang={APP.language} dir={APP.dir}>
      <body>{children}</body>
    </html>
  );
}
