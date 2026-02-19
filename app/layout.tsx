import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dear Ma Susan✨",
  description: "For her",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-r from-purple-400 to-green-300 max-h-screen`}
      >
        <AppRouterCacheProvider>
        <nav className="flex flex-col p-5 bg-amber-100 text-gray-800 w-[80%] md:w-1/2 mx-auto rounded-xl mt-3 mb-5 shadow-xl/20">
          <p className="text-3xl font-bold py-2">For Ma Susan✨</p>
          <p className="py-2 leading-9">I made this small website just for you! This was created as a stress-free and warm place for you. Hope you like it.🤍 </p>
          <p className="py-2">If you feel heavy today, it's okay. I know you are strong.</p>
          <div className="flex flex-row">
            <Link className="shadow-md/20 m-1 px-2 py-1 md:m-2 md:py-2 md:px-4 bg-amber-200 rounded-lg font-bold active:bg-amber-50 active:text-red-300 text-red-500 flex items-center" href="/">Home</Link>
            <Link className="shadow-md/20 m-1 px-2 py-1 md:m-2 md:py-2 md:px-4 active:bg-amber-50 active:text-red-300 bg-amber-200 rounded-lg font-bold text-red-500 flex items-center" href="/presentation">Presentation</Link>
            <Link className="shadow-md/20 m-1 px-2 py-1 md:m-2 md:py-2 md:px-4 active:bg-amber-50 active:text-red-300 bg-amber-200 rounded-lg font-bold text-red-500 flex items-center" href="/senior-project">Senior Project</Link>
          </div>
        </nav>
        {children}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
