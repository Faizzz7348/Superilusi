import type { Metadata } from 'next'
import '../global.css'
import RootLayoutClient from '../components/RootLayoutClient'

export const metadata: Metadata = {
  title: 'Superilusi App',
  description: 'Advanced function table with calendar and more',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50">
        <RootLayoutClient>
          {children}
        </RootLayoutClient>
      </body>
    </html>
  )
}
