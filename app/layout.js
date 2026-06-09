import './globals.css'

export const metadata = {
  title: 'Mailcraft - Email Template Builder',
  description: 'Create beautiful, responsive email templates with our drag-and-drop editor. No coding required.',
  keywords: 'email templates, email builder, email marketing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  )
}
