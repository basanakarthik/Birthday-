import './globals.css'

export const metadata = {
  title: 'Company Directory',
  description: 'Browse and filter companies with advanced search capabilities',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
