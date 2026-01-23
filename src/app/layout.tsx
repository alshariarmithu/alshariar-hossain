import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Shariar Hossain",
  description: "Portfolio of Al Shariar Hossain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
