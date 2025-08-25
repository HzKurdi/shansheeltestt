import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from './contexts/LanguageContext'
import { AuthProvider } from './contexts/AuthContext'
import { SearchProvider } from './contexts/SearchContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({
  subsets: ['latin'], // Fixed missing subsets
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Shanashel - Real Estate Excellence in Iraq',
  description: 'Discover premium properties with Iraq\'s most trusted real estate agency. Find your dream home in Baghdad and beyond.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
         <LanguageProvider>
            <AuthProvider>
              <SearchProvider>
                <Header />
                <main>
                  {children}
                </main>
                <Footer />
              </SearchProvider>
            </AuthProvider>
         </LanguageProvider>
      </body>
    </html>
  )
}