import { Syne, Outfit } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
})

export const metadata = {
  title: 'EZ Prava — Haydovchilik imtihoniga tayyorgarlik',
  description: "O'zbekistonda haydovchilik guvohnomasi imtihoniga AI yordamida tayyorlaning. 1057 savol, shaxsiy o'quv rejasi.",
  keywords: 'haydovchilik imtihon, prava test, YHQ test, avtotestu, o\'zbekiston',
  openGraph: {
    title: 'EZ Prava',
    description: 'Prava olish — oson!',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className={`${syne.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  )
}
