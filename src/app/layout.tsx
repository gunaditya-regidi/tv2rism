import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import { ThemeProvider } from 'next-themes'
import ScrollToTop from '@/components/ScrollToTop'
import Aoscompo from '@/utils/aos'
import CursorFollower from '@/components/Layout/Cursor'

import WebGLBackground from '@/components/Layout/WebGLBackground'

const font = Plus_Jakarta_Sans({ subsets: ['latin'] })

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode
  }>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${font.className}`}>
        <ThemeProvider
          attribute='class'
          enableSystem={true}
          defaultTheme='system'>
          <Aoscompo>
            <WebGLBackground />
            <Header />
            <CursorFollower />
            {children}
            <Footer />
          </Aoscompo>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
