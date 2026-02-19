import type { Metadata } from "next";

import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import AOSInit from "@/components/shared/AOSInit";
import SessionProviders from "@/lib/SessionProvider";
import { auth } from "@/auth";


const inter = Inter({
  subsets:['latin'],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets:['latin'],
  variable: "--font-playfair", 
})


export const metadata: Metadata = {
  title: {
    template:`%s | NDC03`,
    default: 'NDC03'
  },
  description: `Learn French for Bangladeshi students`,
};




export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth()
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`font-inter antialiased`}
      >
        <ThemeProvider attribute='class' defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <SessionProviders session={session}>
            {children}
          </SessionProviders>
        </ThemeProvider>
        <AOSInit />
      </body>
    </html>
  );
}
