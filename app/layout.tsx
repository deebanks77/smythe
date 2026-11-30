import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SMYTHE",
  description: "Contemporary women's tailoring, blazers, suiting and everyday wardrobe.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <Script id="simplexi-messenger" strategy="afterInteractive">
          {`(function (w, d, s) {
            w.SimplexiMessenger = w.SimplexiMessenger || function () {
              (w.SimplexiMessenger.q = w.SimplexiMessenger.q || []).push(arguments);
            };
            w.SimplexiMessenger('boot', {
              host: 'https://api.simplexi.io',
              messenger: 'ee86e408-cf68-4bc8-b664-a52023df401f'
            });
            var js = d.createElement(s); js.async = 1;
            js.src = 'https://cdn.simplexi.io/simplexi-messenger.js';
            d.head.appendChild(js);
          })(window, document, 'script');`}
        </Script>
      </body>
    </html>
  );
}
