import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zarvaaj - Luxury Fashion',
  description: 'Premium clothing for Men, Women & Kids | Lahore, Pakistan',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}