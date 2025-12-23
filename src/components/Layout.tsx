/* Layout Component - Wraps the main content with Header and Footer */

import { Outlet } from 'react-router-dom'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { WhatsAppFloatingButton } from '@/components/WhatsAppFloatingButton'

export default function Layout() {
  return (
    <main className="flex flex-col min-h-screen font-sans">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  )
}
