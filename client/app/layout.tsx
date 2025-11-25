import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { ReduxProvider } from "@/components/redux-provider";
import ToastProvider from "@/components/ToastProvider";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FoodHub - Food Ordering App",
  description: "Fast, easy, and delicious food delivery",
  generator: "Next.js",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
      {
        url: "/favicon-16x16.png",
        type: "image/png",
        sizes: "16x16",
      },
      {
        url: "/favicon-32x32.png",
        type: "image/png",
        sizes: "32x32",
      },
      // {
      //   url: '/icon-dark-32x32.png',
      //   media: '(prefers-color-scheme: dark)',
      // },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ReduxProvider>
          <CartProvider>
            <ToastProvider />
            {children}
            {/* <Toaster position="bottom-right" theme="dark" richColors /> */}
            <Analytics />
          </CartProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
