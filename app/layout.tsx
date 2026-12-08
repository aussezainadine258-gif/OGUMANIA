import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "OGUMANIA – Conectamos ideias, criamos soluções",
  description:
    "Precisas de um website ou sistema para o teu negócio? A OGUMANIA desenvolve soluções digitais à medida das tuas necessidades.",
  keywords: [
    "OGUMANIA",
    "websites",
    "sistemas de gestão",
    "sistemas de cadastro",
    "vendas e stock",
    "automatização de processos",
    "soluções digitais",
  ],
  applicationName: "OGUMANIA",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
