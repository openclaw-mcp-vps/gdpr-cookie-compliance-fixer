import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Cookie Compliance Fixer — Auto-fix GDPR violations before fines hit',
  description: 'Scan your website for GDPR compliance issues, generate compliant cookie banners and privacy policies, and monitor for violations automatically.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="932976c4-655e-416d-90f0-d7ffe8b656cb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
