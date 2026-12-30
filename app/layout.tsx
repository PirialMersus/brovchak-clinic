import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/outfit/500.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brovchak Dental | Сімейна стоматологія в Києві",
  description:
    "Сімейна стоматологія, послуги, лікарі, приклади робіт та контакти Brovchak Dental. Незалежна портфолійна версія.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
