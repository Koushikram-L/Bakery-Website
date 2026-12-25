import React, { useState } from 'react'
import {
  Search,
  ShoppingCart,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  LayoutDashboard,
} from 'lucide-react'
import { BrandLogo } from './Logo'
import { useBakery } from '../store/BakeryContext'
import { CATEGORIES } from '../data/seedData'

export function Header({ currentPage, navigate }) {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useBakery()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuDropdown, setMenuDropdown] = useState(false)

  const handleNav = (page, params) => {
    navigate(page, params)
    setMobileOpen(false)
    setMenuDropdown(false)
  }

  const navLinkClass = (page) =>
    `relative text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
      currentPage === page
        ? 'text-[#3B1E11] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-[2px] after:rounded-full after:bg-[#C08256]'
        : 'text-[#5C3A2B] hover:text-[#3B1E11]'
    }`

  return (
    <header className="sticky top-0 z-40 bg-[#FDF1E8]/92 backdrop-blur-md border-b border-[#EBD5C5]/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[82px] flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <button
          onClick={() => handleNav('home')}
          className="cursor-pointer focus:outline-none hover:opacity-90 transition-opacity shrink-0"
          aria-label="Hitchin Bakery Home"
        >
          <BrandLogo />
        </button>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          <button onClick={() => handleNav('home')} className={navLinkClass('home')}>
            Home
          </button>

          {/* Menu Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMenuDropdown(true)}
            onMouseLeave={() => setMenuDropdown(false)}
          >
            <button
              onClick={() => handleNav('catalogue', { category: 'All' })}
              className={`${navLinkClass('catalogue')} inline-flex items-center gap-1`}
            >
              Menu <ChevronDown className="w-3.5 h-3.5 opacity-75" />
            </button>
            {menuDropdown && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-48">
                <div className="bg-[#FFF7F1] border border-[#EBD5C5] rounded-2xl p-2 bakery-soft-shadow">
                  <button
                    onClick={() => handleNav('catalogue', { category: 'All' })}
                    className="w-full text-left px-3.5 py-2 rounded-xl text-sm font-medium text-[#3B1E11] hover:bg-[#F8E0CF] transition-colors cursor-pointer"
                  >
                    All Products
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleNav('catalogue', { category: cat })}
                      className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-[#5C3A2B] hover:bg-[#F8E0CF] hover:text-[#3B1E11] transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              if (currentPage !== 'home') {
                handleNav('home', { scrollTo: 'specials' })
              } else {
                document.getElementById('specials')?.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className={navLinkClass('specials')}
          >
            Our Specials
          </button>

          <button onClick={() => handleNav('custom-cake')} className={navLinkClass('custom-cake')}>
            Custom Cake
          </button>

          <button onClick={() => handleNav('story')} className={navLinkClass('story')}>
            Our Story
          </button>

          <button onClick={() => handleNav('contact')} className={navLinkClass('contact')}>
            Contact
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#3B1E11] hover:bg-[#F8E0CF] transition-colors cursor-pointer"
            aria-label="Search menu"
            title="Search treats"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#3B1E11] hover:bg-[#F8E0CF] transition-colors cursor-pointer"
            aria-label="Shopping cart"
            title="View cart"
          >
            <ShoppingCart className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C08256] text-[#FFF7F1] text-[10px] font-bold flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNav('admin')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${
              currentPage === 'admin'
                ? 'bg-[#C08256] text-white border-[#C08256]'
                : 'border-[#DFC4B0] text-[#5C3A2B] hover:bg-[#F8E0CF] hover:text-[#3B1E11]'
            }`}
            title="Admin Dashboard"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Admin
          </button>

          <button
            onClick={() => handleNav('catalogue', { category: 'All' })}
            className="hidden sm:inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-[13px] font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow cursor-pointer"
          >
            Order Online
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#3B1E11] hover:bg-[#F8E0CF] transition-colors cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EBD5C5] bg-[#FFF7F1] px-5 py-4 space-y-2 animate-fade-up">
          {[
            { id: 'home', label: 'Home' },
            { id: 'catalogue', label: 'Full Menu & Search' },
            { id: 'custom-cake', label: 'Custom Cake Studio' },
            { id: 'story', label: 'Our Story' },
            { id: 'contact', label: 'Contact & Track Order' },
            { id: 'admin', label: 'Admin Dashboard' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-[#3B1E11] text-[#FFF6EE]'
                  : 'text-[#3B1E11] hover:bg-[#F8E0CF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
