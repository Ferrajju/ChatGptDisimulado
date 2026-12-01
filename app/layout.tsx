import type React from "react"
import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Nueva pestaña",
  icons: {
    icon: [
      {
        url: "https://www.google.com/chrome/static/images/chrome-favicon-dark.ico",
        sizes: "16x16",
        type: "image/x-icon",
      },
    ],
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#1f1f1f",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="bg-g-bg">
      <body>{children}</body>
    </html>
  )
}
