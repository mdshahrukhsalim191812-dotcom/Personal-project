import type { Metadata } from "next";

import "./globals.css";

import AuthProvider from "@/app/components/providers/SessionProvider";

export const metadata: Metadata = {
  title: "Namaz Diary",
  description: "Track your daily prayers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}