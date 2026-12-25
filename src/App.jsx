import React, { useState, useCallback } from 'react'
import { BakeryProvider } from './store/BakeryContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { ProductModal } from './components/ProductModal'
import { SearchModal } from './components/SearchModal'
import { ToastContainer } from './components/ToastContainer'
import { HomePage } from './pages/HomePage'
import { CataloguePage } from './pages/CataloguePage'
import { CustomCakePage } from './pages/CustomCakePage'
import { StoryPage } from './pages/StoryPage'
import { ContactPage } from './pages/ContactPage'
import { AdminDashboard } from './pages/AdminDashboard'

function BakeryApp() {
  const [page, setPage] = useState('home')
  const [navParams, setNavParams] = useState({})

  const navigate = useCallback((nextPage, params = {}) => {
    setPage(nextPage)
    setNavParams(params)
    if (params.scrollTo) {
      setTimeout(() => {
        document.getElementById(params.scrollTo)?.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF1E8]">
      <Header currentPage={page} navigate={navigate} />

      <main className="flex-1">
        {page === 'home' && <HomePage navigate={navigate} />}
        {page === 'catalogue' && (
          <CataloguePage initialCategory={navParams.category || 'All'} />
        )}
        {page === 'custom-cake' && <CustomCakePage />}
        {page === 'story' && <StoryPage navigate={navigate} />}
        {page === 'contact' && (
          <ContactPage
            initialTab={navParams.tab || 'contact'}
            initialOrderId={navParams.orderId || ''}
          />
        )}
        {page === 'admin' && <AdminDashboard />}
      </main>

      {page !== 'admin' && <Footer navigate={navigate} />}

      {/* Global Overlays */}
      <CartDrawer navigate={navigate} />
      <CheckoutModal navigate={navigate} />
      <ProductModal />
      <SearchModal navigate={navigate} />
      <ToastContainer />
    </div>
  )
}

export default function App() {
  return (
    <BakeryProvider>
      <BakeryApp />
    </BakeryProvider>
  )
}
