import './globals.css'

export const metadata = {
  title: "Japan Premium — Discreet Access to Japan's Most Coveted Items",
  description: "A confidential channel to source, secure, and deliver Japan's exclusive and limited-edition luxury goods. Authenticity guaranteed, global discreet shipping, white-glove service.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
