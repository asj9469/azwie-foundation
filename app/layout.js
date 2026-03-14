import './globals.css'

export const metadata = {
  title: 'Azwie Foundation',
  description: 'Advancing health, education, and community wellness through research, advocacy, and cultural engagement.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
