import React, { useState } from 'react'
import { X, Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight } from 'lucide-react'
import { useBakery } from '../store/BakeryContext'
import { BAKERY_INFO } from '../data/seedData'

export function CartDrawer({ navigate }) {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateCartQty,
    removeFromCart,
    activeOffer,
    discountAmount,
    applyPromoCode,
    removePromoCode,
    offers,
  } = useBakery()

  const [promoInput, setPromoInput] = useState('')
  const [promoErr, setPromoErr] = useState('')

  if (!isCartOpen) return null

  const activeOffersList = offers.filter((o) => o.active)
  const grandTotal = Math.max(0, cartSubtotal - discountAmount)
  const freeDelRemaining = Math.max(0, BAKERY_INFO.freeDeliveryThreshold - cartSubtotal)

  const handleApplyPromo = (e) => {
    e.preventDefault()
    const res = applyPromoCode(promoInput)
    if (!res.valid) {
      setPromoErr(res.message)
    } else {
      setPromoErr('')
      setPromoInput('')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2B140A]/50 backdrop-blur-[2px]">
      <div className="flex-1" onClick={() => setIsCartOpen(false)} />

      <aside className="relative w-full max-w-[440px] bg-[#FFF8F3] h-full shadow-2xl flex flex-col animate-slide-in border-l border-[#EBD5C5]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EED9C8] flex items-center justify-between bg-[#FDF1E8]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#3B1E11] text-[#FFF6EE] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#3B1E11]">Your Cart</h2>
              <p className="text-xs text-[#7A5949]">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-full hover:bg-[#F8E0CF] flex items-center justify-center text-[#3B1E11] cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free delivery meter */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#F8E0CF]/60 border-b border-[#EED9C8] text-xs text-[#5C3A2B]">
            {freeDelRemaining > 0 ? (
              <span>
                Add <strong className="text-[#3B1E11]">${freeDelRemaining.toFixed(2)}</strong> more
                for <strong className="text-[#3B1E11]">Free Delivery</strong>!
              </span>
            ) : (
              <span className="font-semibold text-[#3B1E11]">
                You&apos;ve unlocked Free Local Delivery!
              </span>
            )}
            <div className="h-1.5 w-full bg-[#E9CFC0] rounded-full mt-1.5 overflow-hidden">
              <div
                className="h-full bg-[#C08256] rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, (cartSubtotal / BAKERY_INFO.freeDeliveryThreshold) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3.5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 rounded-full bg-[#F8E0CF] flex items-center justify-center mb-4">
                <ShoppingBag className="w-9 h-9 text-[#C08256]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#3B1E11]">
                Your basket is empty
              </h3>
              <p className="text-sm text-[#7A5949] mt-2 max-w-[260px]">
                Explore our freshly baked cakes, croissants, sourdough &amp; cookies.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false)
                  navigate('catalogue')
                }}
                className="mt-6 inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-sm font-semibold px-6 py-3 rounded-full cursor-pointer"
              >
                Browse Menu <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 bg-white border border-[#EED9C8] rounded-2xl p-3 shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover bg-[#F8E0CF] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#3B1E11] leading-tight truncate">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.key)}
                      className="text-[#A58574] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#8A6554] mt-0.5">{item.size}</p>
                  {item.customization && (
                    <p className="text-[11px] text-[#C08256] mt-0.5 line-clamp-1">
                      Note: {item.customization}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center gap-1.5 bg-[#FDF1E8] rounded-full px-1.5 py-0.5 border border-[#EED9C8]">
                      <button
                        onClick={() => updateCartQty(item.key, -1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#3B1E11] hover:text-white text-[#3B1E11] cursor-pointer transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-[#3B1E11]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQty(item.key, 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#3B1E11] hover:text-white text-[#3B1E11] cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#3B1E11]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer: Promo & Totals */}
        {cart.length > 0 && (
          <div className="px-6 py-5 bg-[#FDF1E8] border-t border-[#EED9C8] space-y-4">
            {/* Promo input */}
            {activeOffer ? (
              <div className="flex items-center justify-between bg-[#F3DFCF] border border-[#C08256]/40 rounded-xl px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs">
                  <Tag className="w-4 h-4 text-[#C08256]" />
                  <span>
                    <strong className="text-[#3B1E11]">{activeOffer.code}</strong> applied (−$
                    {discountAmount.toFixed(2)})
                  </span>
                </div>
                <button
                  onClick={removePromoCode}
                  className="text-xs font-semibold text-[#7A5949] hover:text-[#3B1E11] underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value)
                      setPromoErr('')
                    }}
                    placeholder="Promo code (e.g. SWEET15)"
                    className="flex-1 px-3.5 py-2 rounded-full bg-white border border-[#E5CBB9] text-xs font-medium text-[#3B1E11] uppercase placeholder:normal-case placeholder:text-[#A58574] focus:outline-none focus:border-[#C08256]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#EAC3A2] hover:bg-[#C08256] hover:text-white text-[#3B1E11] text-xs font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoErr && <p className="text-[11px] text-red-600 mt-1 px-2">{promoErr}</p>}
                {activeOffersList.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {activeOffersList.slice(0, 3).map((offer) => (
                      <button
                        key={offer.id}
                        type="button"
                        onClick={() => {
                          setPromoInput(offer.code)
                          applyPromoCode(offer.code)
                        }}
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white border border-dashed border-[#C08256] text-[#6C4736] hover:bg-[#F8E0CF] cursor-pointer"
                        title={offer.description}
                      >
                        Try {offer.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Summary */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6C4736]">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#9A5B2E] font-medium">
                  <span>Discount ({activeOffer?.code})</span>
                  <span>−${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-[#8A6554]">
                <span>Delivery</span>
                <span>
                  {freeDelRemaining === 0
                    ? 'Free'
                    : `Calculated at checkout ($${BAKERY_INFO.deliveryFee.toFixed(2)})`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#3B1E11] pt-2 border-t border-[#EED9C8]">
                <span>Estimated Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false)
                setIsCheckoutOpen(true)
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] font-semibold py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
