import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../contexts/AuthContext";
import PersistentLayout from "../components/PersistentLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tạo và quản lý trang web Bất Động Sản",
  description: "Tạo website với các template đẹp và hiện đại",
  icons:{
    icon:'/images/Logo 4.png'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <PersistentLayout>
            {children}
          </PersistentLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
