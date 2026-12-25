import React, { useEffect, useState } from 'react'
import { X, Minus, Plus, ShoppingCart, Star, Check } from 'lucide-react'
import { useBakery } from '../store/BakeryContext'

export function ProductModal() {
  const { activeProductModal: product, setActiveProductModal, addToCart } = useBakery()
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [eggless, setEggless] = useState(false)
  const [customNote, setCustomNote] = useState('')

  useEffect(() => {
    setSelectedSizeIdx(0)
    setQuantity(1)
    setEggless(false)
    setCustomNote('')
  }, [product?.id])

  if (!product) return null

  const sizes = product.sizes?.length
    ? product.sizes
    : [{ label: 'Standard', price: product.price }]
  const activeSize = sizes[selectedSizeIdx] || sizes[0]
  const total = Number(activeSize.price) * quantity

  const handleAdd = () => {
    const parts = []
    if (eggless) parts.push('Eggless')
    if (customNote.trim()) parts.push(customNote.trim())
    addToCart(product, {
      size: activeSize,
      quantity,
      customization: parts.join(' · '),
    })
    setActiveProductModal(null)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B140A]/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setActiveProductModal(null)}
    >
      <div
        className="relative bg-[#FFF8F3] w-full max-w-[760px] rounded-[28px] overflow-hidden shadow-2xl border border-[#EBD5C5] animate-modal-in max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setActiveProductModal(null)}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FFF8F3]/90 hover:bg-[#F8E0CF] text-[#3B1E11] flex items-center justify-center shadow-sm cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="md:w-[46%] bg-[#F8E0CF] flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-[300px] aspect-square object-cover rounded-[28px] shadow-md"
          />
        </div>

        {/* Details */}
        <div className="md:w-[54%] p-6 sm:p-7 overflow-y-auto flex flex-col">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C08256]">
            <span>{product.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-[#6C4736] normal-case">
              <Star className="w-3.5 h-3.5 fill-[#D99B58] text-[#D99B58]" />
              {Number(product.rating || 4.9).toFixed(1)}
            </span>
          </div>

          <h3 className="font-display text-[28px] font-bold text-[#3B1E11] leading-tight mt-1.5">
            {product.name}
          </h3>
          <p className="text-sm text-[#6C4736] mt-2 leading-relaxed">{product.description}</p>

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-[#F8E0CF] text-[#5C3A2B] text-[11px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Sizes */}
          <div className="mt-5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-2">
              Select Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {sizes.map((sz, idx) => {
                const selected = idx === selectedSizeIdx
                return (
                  <button
                    key={sz.label}
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#3B1E11] text-[#FFF6EE] border-[#3B1E11]'
                        : 'bg-white text-[#3B1E11] border-[#E7CFC0] hover:border-[#C08256]'
                    }`}
                  >
                    <div className="text-xs font-semibold leading-tight">{sz.label}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        selected ? 'text-[#EAC3A2]' : 'text-[#8A6554]'
                      }`}
                    >
                      ${Number(sz.price).toFixed(2)}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Customization */}
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={() => setEggless((v) => !v)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                eggless
                  ? 'bg-[#F8E0CF] border-[#C08256] text-[#3B1E11]'
                  : 'bg-white border-[#E7CFC0] text-[#5C3A2B]'
              }`}
            >
              <span>Make it Eggless (No extra charge)</span>
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  eggless ? 'bg-[#3B1E11] text-white' : 'border border-[#CBB09E]'
                }`}
              >
                {eggless && <Check className="w-3 h-3" />}
              </span>
            </button>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-1.5">
                Message / Special Request (Optional)
              </label>
              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder='e.g. "Happy Birthday!", gift ribbon, less sugar...'
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7CFC0] bg-white text-sm text-[#3B1E11] placeholder:text-[#A58574] focus:outline-none focus:border-[#C08256]"
              />
            </div>
          </div>

          {/* Quantity + Add to cart */}
          <div className="mt-6 pt-4 border-t border-[#EED9C8] flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#F8E0CF] rounded-full px-2 py-1.5">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-full bg-white text-[#3B1E11] flex items-center justify-center hover:bg-[#3B1E11] hover:text-white transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-bold text-[#3B1E11]">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-7 h-7 rounded-full bg-white text-[#3B1E11] flex items-center justify-center hover:bg-[#3B1E11] hover:text-white transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              disabled={!product.available}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] disabled:opacity-40 text-[#FFF6EE] text-sm font-semibold py-3 px-5 rounded-full transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              {product.available ? `Add to Cart · $${total.toFixed(2)}` : 'Currently Sold Out'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
