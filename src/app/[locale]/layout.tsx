import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { getMessages } from 'next-intl/server';
import ClientLayout from "./_components/ClientLayout";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PUBG Menu | بابجي",
  description: "The Best Chicken & Pizza Menu",
  icons: { icon: "/icon.png" },
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>; // Change this to a Promise
}) {
  // 1. Await the params to get the actual locale
  const { locale } = await params;

  // 2. Now the validation will work correctly
  const locales = ['en', 'ar'];
  if (!locales.includes(locale)) notFound();

  // 3. Load messages
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="scroll-smooth" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          {children}
          <ClientLayout />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}