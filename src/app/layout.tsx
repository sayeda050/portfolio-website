import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
 variable: "--font-geist-sans",
 subsets: ["latin"],
});

const geistMono = Geist_Mono({
 variable: "--font-geist-mono",
 subsets: ["latin"],
});

export const metadata: Metadata = {
 title: {
   default:
     "Sayeda Nusrat Jahan — CS Student exploring AI, R&D, and impact-driven leadership",
   template: "%s | Sayeda Nusrat Jahan",
 },

 description:
   "Computer Science student exploring AI, R&D, and the space between academia and industry — with leadership rooted in expanding access to learning.",

 metadataBase: new URL("https://your-domain.com"),

 openGraph: {
   title: "Sayeda Nusrat Jahan",
   description:
     "Computer Science student exploring AI, R&D, and impact-driven leadership.",
   url: "https://your-domain.com",
   siteName: "Sayeda Nusrat Jahan Portfolio",
   locale: "en_US",
   type: "website",
 },

 twitter: {
   card: "summary_large_image",
   title: "Sayeda Nusrat Jahan",
   description:
     "Computer Science student exploring AI, R&D, and impact-driven leadership.",
 },
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
   <html lang="en" suppressHydrationWarning>
     <body
       className={`${geistSans.variable} ${geistMono.variable} antialiased`}
     >
       <ThemeProvider>
         {children}
       </ThemeProvider>
     </body>
   </html>
 );
}
