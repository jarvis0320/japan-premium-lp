import './globals.css'

export const metadata = {
  title: 'Japan Premium — Discreet Execution',
  description: 'High-touch sourcing & logistics from Japan',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
