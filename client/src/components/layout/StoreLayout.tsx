import { Outlet } from 'react-router-dom'

import { CartDrawer } from '@/components/layout/CartDrawer'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { FilterProvider } from '@/context/FilterContext'

export function StoreLayout() {
  return (
    <FilterProvider>
      <div className="flex min-h-screen flex-col bg-bg-base">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </FilterProvider>
  )
}
