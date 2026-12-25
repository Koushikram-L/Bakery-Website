import React from 'react'
import { ShoppingCart, Star, Plus } from 'lucide-react'
import { useBakery } from '../store/BakeryContext'

/** Arch-top card used in the homepage "Our Specials" row (exact template match) */
export function SpecialCard({ product }) {
  const { addToCart, setActiveProductModal } = useBakery()

  return (
    <div className="group bg-[#FFF8F3] rounded-[20px] p-3 border border-[#F0DCCD] bakery-card-shadow flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg min-w-[215px]">
      <div
        onClick={() => setActiveProductModal(product)}
        className="relative arch-card-img bg-[#F8E0CF] aspect-[1/0.92] overflow-hidden cursor-pointer mb-3.5"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!product.available && (
          <span className="absolute inset-0 bg-[#3B1E11]/55 backdrop-blur-[1px] flex items-center justify-center text-[#FFF6EE] text-xs font-bold uppercase tracking-wider">
            Sold Out
          </span>
        )}
      </div>

      <div className="px-1 flex-1 flex flex-col justify-between gap-2">
        <button
          onClick={() => setActiveProductModal(product)}
          className="text-left text-[15px] font-semibold text-[#3B1E11] leading-snug hover:text-[#C08256] transition-colors cursor-pointer line-clamp-2"
        >
          {product.name}
        </button>

        <div className="flex items-center justify-between pt-1">
          <span className="text-[15px] font-bold text-[#3B1E11]">
            ${Number(product.price).toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(product)}
            disabled={!product.available}
            title={product.available ? 'Add to cart' : 'Sold out'}
            className="w-9 h-9 rounded-full bg-[#EAC3A2] hover:bg-[#3B1E11] text-[#3B1E11] hover:text-[#FFF6EE] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

/** Richer catalogue card showing description, sizes count, tags & customize */
export function CatalogueCard({ product }) {
  const { addToCart, setActiveProductModal } = useBakery()
  const sizeCount = product.sizes?.length || 1

  return (
    <div className="group bg-[#FFF8F3] rounded-[24px] p-3.5 border border-[#EED9C8] bakery-card-shadow flex flex-col transition-all duration-300 hover:-translate-y-1">
      <div
        onClick={() => setActiveProductModal(product)}
        className="relative arch-card-img bg-[#F8E0CF] aspect-[4/3] overflow-hidden cursor-pointer mb-4"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.tags?.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full bg-[#FFF7F1]/90 text-[#3B1E11] text-[10px] font-bold tracking-wide shadow-sm backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        {!product.available && (
          <div className="absolute inset-0 bg-[#3B1E11]/60 flex items-center justify-center">
            <span className="px-3.5 py-1 rounded-full bg-[#FFF7F1] text-[#3B1E11] text-xs font-bold uppercase tracking-wider">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      <div className="px-1 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C08256]">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6C4736]">
            <Star className="w-3.5 h-3.5 fill-[#D99B58] text-[#D99B58]" />
            {Number(product.rating || 4.9).toFixed(1)}
          </span>
        </div>

        <button
          onClick={() => setActiveProductModal(product)}
          className="text-left font-display text-[20px] font-semibold text-[#3B1E11] leading-snug hover:text-[#C08256] transition-colors cursor-pointer"
        >
          {product.name}
        </button>

        <p className="text-[13px] text-[#7A5949] mt-1.5 line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>

        <div className="mt-4 pt-3 border-t border-[#F0DCCD] flex items-center justify-between gap-2">
          <div>
            <div className="text-[17px] font-bold text-[#3B1E11]">
              ${Number(product.price).toFixed(2)}
            </div>
            <div className="text-[11px] text-[#8E6A58]">
              {sizeCount > 1 ? `${sizeCount} sizes available` : 'Standard size'}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveProductModal(product)}
              className="px-3.5 py-2 rounded-full border border-[#DFC4B0] text-xs font-semibold text-[#3B1E11] hover:bg-[#F8E0CF] transition-colors cursor-pointer"
            >
              Sizes
            </button>
            <button
              onClick={() => addToCart(product)}
              disabled={!product.available}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
