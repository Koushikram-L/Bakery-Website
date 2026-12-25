import React, { useState } from 'react'
import {
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  ArrowUp,
  Instagram,
  Facebook,
  Share2,
  Youtube,
  Mail,
} from 'lucide-react'
import { BrandLogo, Sparkle } from './Logo'
import { BAKERY_INFO } from '../data/seedData'
import { useBakery } from '../store/BakeryContext'

export function Footer({ navigate }) {
  const { subscribeNewsletter } = useBakery()
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (subscribeNewsletter(email)) {
      setEmail('')
    }
  }

  return (
    <footer className="relative mt-16 overflow-x-clip">
      {/* Newsletter Wave Banner (faithful to template) */}
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 relative z-20 -mb-8">
        <div className="relative bg-[#3E1F12] rounded-[36px] sm:rounded-[48px] px-7 sm:px-12 py-8 sm:py-9 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_-20px_rgba(43,20,10,0.45)] overflow-visible">
          {/* Decorative sparkle & line arcs */}
          <Sparkle className="w-4 h-4 text-[#D9A77D] hidden sm:block absolute left-[46%] top-4 opacity-70 animate-twinkle" />
          <div className="hidden lg:block absolute right-36 top-0 bottom-0 w-40 rounded-full border border-[#8E5B3E]/30 pointer-events-none" />

          <div className="text-center lg:text-left shrink-0">
            <h3 className="font-display text-[26px] sm:text-[30px] text-[#FFF4EB] leading-tight">
              Stay Sweet,
              <br />
              Stay Updated
            </h3>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-[490px] bg-[#FFF8F2] rounded-full p-1.5 flex items-center gap-2 shadow-inner"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-transparent px-4 sm:px-5 py-2 text-sm text-[#3B1E11] placeholder:text-[#9D7C6A] focus:outline-none min-w-0"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#4B2818] hover:bg-[#2B140A] text-[#FFF6EE] text-xs sm:text-sm font-semibold px-5 sm:px-6 py-2.5 rounded-full transition-colors cursor-pointer shrink-0"
            >
              Subscribe <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Decorative treat visual matching newsletter template */}
          <div className="hidden lg:flex items-center justify-center shrink-0 w-28 -my-12 -mr-2">
            <img
              src="/images/pastry-macaron.jpg"
              alt="Hitchin Strawberry Macaron"
              className="w-24 h-24 rounded-full object-cover border-4 border-[#F8E0CF] shadow-xl rotate-6"
            />
          </div>
        </div>
      </div>

      {/* Organic Curved Dark Chocolate Footer */}
      <div className="relative bg-[#3A1C0F] text-[#EED9C8] pt-20 pb-10">
        {/* Top Organic Wave SVG */}
        <div className="absolute -top-[42px] left-0 right-0 h-[44px] overflow-hidden pointer-events-none">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full fill-[#3A1C0F]"
          >
            <path d="M0,78 C220,120 440,18 720,62 C1000,106 1220,24 1440,60 L1440,120 L0,120 Z" />
          </svg>
        </div>

        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3 flex flex-col sm:flex-row sm:items-center lg:flex-col lg:items-start gap-4">
            <BrandLogo light showEst size="lg" />
            <div className="sm:border-l sm:border-[#6B3F2B] sm:pl-5 lg:border-l-0 lg:pl-0">
              <p className="text-[15px] text-[#F5E3D4] leading-relaxed font-medium">
                {BAKERY_INFO.tagline}
              </p>
              <p className="text-xs text-[#C6A188] mt-1.5 leading-relaxed max-w-[230px]">
                Small-batch cakes, laminated pastries, sourdough loaves &amp; custom celebration
                bakes crafted fresh daily.
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-sm font-semibold text-[#FFF4EB] mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-[#D8B9A3]">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Full Menu', page: 'catalogue' },
                { label: 'Custom Cake', page: 'custom-cake' },
                { label: 'Our Story', page: 'story' },
                { label: 'Contact', page: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="hover:text-[#FFF4EB] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Help & Support */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-sm font-semibold text-[#FFF4EB] mb-4">Help &amp; Support</h4>
            <ul className="space-y-2.5 text-sm text-[#D8B9A3]">
              <li>
                <button
                  onClick={() => navigate('contact', { tab: 'track' })}
                  className="hover:text-[#FFF4EB] transition-colors cursor-pointer"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('custom-cake')}
                  className="hover:text-[#FFF4EB] transition-colors cursor-pointer"
                >
                  Request a Cake Quote
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('admin')}
                  className="hover:text-[#FFF4EB] transition-colors cursor-pointer"
                >
                  Admin Dashboard
                </button>
              </li>
              <li>
                <span className="text-[#B8947C]">Shipping &amp; Care</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Visit Us */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-sm font-semibold text-[#FFF4EB] mb-4">Visit Us</h4>
            <ul className="space-y-3 text-sm text-[#D8B9A3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A77D] shrink-0 mt-0.5" />
                <span>{BAKERY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9A77D] shrink-0" />
                <span>{BAKERY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9A77D] shrink-0" />
                <span className="break-words">{BAKERY_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D9A77D] shrink-0" />
                <span>{BAKERY_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Follow Us */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-sm font-semibold text-[#FFF4EB] mb-4">Follow Us</h4>
            <div className="flex items-center gap-2.5">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Share2, label: 'Share' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#footer"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[#7C4C35] flex items-center justify-center text-[#EED9C8] hover:bg-[#C08256] hover:border-[#C08256] hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 pt-6 border-t border-[#5A3220] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C6A188]">
          <p>© {new Date().getFullYear()} Hitchin Bakery. Baked fresh with love since 1985.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full border border-[#7C4C35] bg-[#4C2818] hover:bg-[#C08256] text-[#FFF4EB] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom cream wave skirt matching template */}
      <div className="bg-[#FDF1E8] h-8 relative -mt-1">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-8 fill-[#3A1C0F] -mt-px"
        >
          <path d="M0,0 L1440,0 L1440,22 C1160,65 890,10 620,42 C340,74 160,12 0,32 Z" />
        </svg>
      </div>
    </footer>
  )
}
