import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/lib/auth-context'
import { ToastProvider } from '@/lib/toast-context'
import { ThemeProviderWrapper } from '@/lib/theme-context'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Customer Churn Analytics Dashboard',
  description: 'ML-powered customer churn prediction and analytics',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProviderWrapper>
          <AuthProvider>
            <ToastProvider>
              {children}
              <Toaster 
                theme="system"
                className="[&_[data-sonner-toast]]:backdrop-blur-xl [&_[data-sonner-toast]]:border-border/40 [&_[data-sonner-toast]]:bg-card/50 [&_[data-sonner-toast]]:shadow-lg [&_[data-sonner-toast]]:shadow-black/10 [&_[data-sonner-toast]]:animate-slide-in-down"
                position="top-right"
              />
            </ToastProvider>
          </AuthProvider>
        </ThemeProviderWrapper>
        <Analytics />
      </body>
    </html>
  )
}
