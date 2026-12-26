import './globals.css'
import { Analytics } from '@vercel/analytics/next'

export const metadata = {
  title: 'Azwie Foundation',
  description: 'Advancing health, education, and community wellness through research, advocacy, and cultural engagement.',
  // Favicon comes from app/icon.png and app/apple-icon.png (Next.js file convention)
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
