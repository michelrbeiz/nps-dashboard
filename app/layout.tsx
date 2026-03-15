import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NPS Dashboard - Toast Customer Feedback Analysis',
  description: 'Interactive visualization of NPS customer feedback with deep dive capabilities',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
