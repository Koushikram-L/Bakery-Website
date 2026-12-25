import React, { useEffect, useRef, useState } from 'react'
import { Search, X, ArrowRight } from 'lucide-react'
import { useBakery } from '../store/BakeryContext'

export function SearchModal({ navigate }) {
  const { isSearchOpen, setIsSearchOpen, products, setActiveProductModal } = useBakery()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60)
    } else {
      setQuery('')
    }
  }, [isSearchOpen])

  if (!isSearchOpen) return null

  const trimmed = query.trim().toLowerCase()
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.tags?.some((t) => t.toLowerCase().includes(trimmed))
      )
    : products.slice(0, 6)

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B140A]/55 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 p-4"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-[640px] bg-[#FFF8F3] rounded-[28px] border border-[#EBD5C5] shadow-2xl overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[#EED9C8] bg-[#FDF1E8]">
          <Search className="w-5 h-5 text-[#C08256] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cakes, croissants, sourdough, eggless, latte..."
            className="flex-1 bg-transparent text-[15px] text-[#3B1E11] placeholder:text-[#9D7C6A] focus:outline-none"
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-[#F8E0CF] flex items-center justify-center text-[#3B1E11] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 max-h-[380px] overflow-y-auto space-y-2">
          <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#9D7C6A]">
            {trimmed ? `Results for "${query}" (${matches.length})` : 'Popular Bakes'}
          </div>
          {matches.length === 0 ? (
            <p className="text-sm text-[#7A5949] text-center py-8">
              No treats matched your search. Try &ldquo;Red Velvet&rdquo; or &ldquo;Croissant&rdquo;.
            </p>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  setIsSearchOpen(false)
                  setActiveProductModal(product)
                }}
                className="w-full flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-[#F8E0CF]/70 transition-colors text-left cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 rounded-xl object-cover bg-[#F8E0CF] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#3B1E11] truncate">{product.name}</div>
                  <div className="text-xs text-[#7A5949] truncate">
                    {product.category} · {product.description}
                  </div>
                </div>
                <span className="text-sm font-bold text-[#3B1E11] pr-1">
                  ${Number(product.price).toFixed(2)}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="px-6 py-3.5 bg-[#FDF1E8] border-t border-[#EED9C8] flex items-center justify-between text-xs">
          <span className="text-[#7A5949]">Looking for a bespoke celebration cake?</span>
          <button
            onClick={() => {
              setIsSearchOpen(false)
              navigate('custom-cake')
            }}
            className="inline-flex items-center gap-1 font-bold text-[#3B1E11] hover:text-[#C08256] cursor-pointer"
          >
            Custom Cake Studio <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
