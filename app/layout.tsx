import './globals.css'

export const metadata = {
  title: 'Ścianka - Remonty Łódź',
  description: 'Kompleksowe remonty mieszkań i domów. Łódź, Łowicz i okolice.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}