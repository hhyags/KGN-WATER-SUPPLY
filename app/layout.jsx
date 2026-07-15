import './kgn.css'
import KgnLayoutClient from './KgnLayoutClient'

export const metadata = {
  title: 'KGN Suppliers | Pure Water & Beverage Delivery',
  description: 'Trusted supplier of packaged drinking water, 20L water cans, soft drinks, and beverages for weddings, functions, events, wholesale, retail, kirana stores, and offices.',
  keywords: ['KGN Suppliers', 'packaged drinking water', '20L water cans', 'beverage delivery', 'bulk water supply', 'wedding water supply', 'Khaja Baba'],
  robots: { index: true, follow: true },
}

export default function KgnLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <KgnLayoutClient>
          {children}
        </KgnLayoutClient>
      </body>
    </html>
  )
}
