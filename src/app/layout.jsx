import { Montserrat } from 'next/font/google'
import '@fortawesome/fontawesome-free/css/all.min.css'
import '../index.css'
import Providers from '@/components/Providers'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'UrbanFit — Contemporary Luxury & Streetwear Apparel',
    template: '%s | UrbanFit',
  },
  description: 'UrbanFit — Contemporary Luxury & Streetwear Apparel',
  openGraph: {
    siteName: 'UrbanFit',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
