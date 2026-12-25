import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_CUSTOM_QUOTES,
  INITIAL_OFFERS,
  BAKERY_INFO,
} from '../data/seedData'

const BakeryContext = createContext(null)

const STORAGE_KEYS = {
  products: 'hitchin_bakery_products_v1',
  cart: 'hitchin_bakery_cart_v1',
  orders: 'hitchin_bakery_orders_v1',
  quotes: 'hitchin_bakery_quotes_v1',
  offers: 'hitchin_bakery_offers_v1',
  subscribers: 'hitchin_bakery_subscribers_v1',
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export function BakeryProvider({ children }) {
  const [products, setProducts] = useState(() => readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS))
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []))
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, INITIAL_ORDERS))
  const [customQuotes, setCustomQuotes] = useState(() => readStorage(STORAGE_KEYS.quotes, INITIAL_CUSTOM_QUOTES))
  const [offers, setOffers] = useState(() => readStorage(STORAGE_KEYS.offers, INITIAL_OFFERS))
  const [subscribers, setSubscribers] = useState(() => readStorage(STORAGE_KEYS.subscribers, []))

  const [appliedPromoCode, setAppliedPromoCode] = useState('')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [activeProductModal, setActiveProductModal] = useState(null)
  const [lastConfirmedOrder, setLastConfirmedOrder] = useState(null)
  const [toasts, setToasts] = useState([])

  // Persist to localStorage safely
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)) } catch {}
  }, [products])
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart)) } catch {}
  }, [cart])
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)) } catch {}
  }, [orders])
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(customQuotes)) } catch {}
  }, [customQuotes])
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.offers, JSON.stringify(offers)) } catch {}
  }, [offers])
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.subscribers, JSON.stringify(subscribers)) } catch {}
  }, [subscribers])

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  // --- Cart actions ---
  const addToCart = useCallback((product, options = {}) => {
    if (!product || !product.available) {
      showToast('Sorry, this treat is currently sold out.', 'error')
      return
    }
    const chosenSize = options.size || (product.sizes?.[0] ?? { label: 'Standard', price: product.price })
    const quantity = options.quantity || 1
    const customization = (options.customization || '').trim()
    const key = `${product.id}__${chosenSize.label}__${customization}`

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          size: chosenSize.label,
          price: Number(chosenSize.price),
          quantity,
          customization,
        },
      ]
    })
    showToast(`Added ${product.name} to your cart`)
  }, [showToast])

  const updateCartQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setAppliedPromoCode('')
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const validatePromo = useCallback(
    (codeRaw) => {
      const code = (codeRaw || '').trim().toUpperCase()
      if (!code) return { valid: false, message: 'Enter a promo code.' }
      const offer = offers.find((o) => o.code.toUpperCase() === code)
      if (!offer) return { valid: false, message: 'Promo code not found.' }
      if (!offer.active) return { valid: false, message: 'This offer is currently inactive.' }
      if (offer.expiryDate && new Date(offer.expiryDate) < new Date(new Date().toDateString())) {
        return { valid: false, message: 'This offer has expired.' }
      }
      if (cartSubtotal < Number(offer.minOrder || 0)) {
        return {
          valid: false,
          message: `Minimum order of $${Number(offer.minOrder).toFixed(2)} required for ${offer.code}.`,
        }
      }
      return { valid: true, offer }
    },
    [offers, cartSubtotal]
  )

  const applyPromoCode = useCallback(
    (codeRaw) => {
      const res = validatePromo(codeRaw)
      if (!res.valid) {
        showToast(res.message, 'error')
        return res
      }
      setAppliedPromoCode(res.offer.code)
      showToast(`Offer ${res.offer.code} applied!`)
      return res
    },
    [validatePromo, showToast]
  )

  const removePromoCode = useCallback(() => setAppliedPromoCode(''), [])

  const activeOffer = appliedPromoCode ? validatePromo(appliedPromoCode).offer || null : null
  const discountAmount = activeOffer
    ? activeOffer.type === 'percent'
      ? Math.min(cartSubtotal, (cartSubtotal * Number(activeOffer.value)) / 100)
      : Math.min(cartSubtotal, Number(activeOffer.value))
    : 0

  // --- Orders ---
  const placeOrder = useCallback(
    (checkoutDetails) => {
      const orderNum = 1044 + orders.length
      const orderId = `HB-2026-${orderNum}`
      const deliveryFee =
        checkoutDetails.fulfillment === 'Delivery' && cartSubtotal < BAKERY_INFO.freeDeliveryThreshold
          ? BAKERY_INFO.deliveryFee
          : 0
      const total = Math.max(0, cartSubtotal - discountAmount + deliveryFee)

      const newOrder = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customer: {
          name: checkoutDetails.name,
          phone: checkoutDetails.phone,
          email: checkoutDetails.email,
        },
        fulfillment: checkoutDetails.fulfillment,
        address:
          checkoutDetails.fulfillment === 'Delivery'
            ? checkoutDetails.address
            : `Pickup · ${BAKERY_INFO.address}`,
        date: checkoutDetails.date,
        timeSlot: checkoutDetails.timeSlot,
        paymentMethod: checkoutDetails.paymentMethod,
        items: cart.map((c) => ({ ...c })),
        promoCode: activeOffer ? activeOffer.code : '',
        subtotal: Number(cartSubtotal.toFixed(2)),
        discount: Number(discountAmount.toFixed(2)),
        deliveryFee: Number(deliveryFee.toFixed(2)),
        total: Number(total.toFixed(2)),
        status: 'Pending',
        notes: checkoutDetails.notes || '',
      }

      setOrders((prev) => [newOrder, ...prev])
      setLastConfirmedOrder(newOrder)
      clearCart()
      showToast(`Order ${orderId} confirmed!`)
      return newOrder
    },
    [orders.length, cart, cartSubtotal, discountAmount, activeOffer, clearCart, showToast]
  )

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
      showToast(`Order ${orderId} updated to "${status}"`)
    },
    [showToast]
  )

  // --- Custom Cake Quotes ---
  const submitCustomQuote = useCallback(
    (quoteData) => {
      const quoteNum = 503 + customQuotes.length
      const quoteId = `CQ-2026-${quoteNum}`
      const newQuote = {
        ...quoteData,
        id: quoteId,
        createdAt: new Date().toISOString(),
        quotedPrice: null,
        bakerNotes: '',
        status: 'Pending Quote',
      }
      setCustomQuotes((prev) => [newQuote, ...prev])
      showToast(`Custom cake request ${quoteId} submitted!`)
      return newQuote
    },
    [customQuotes.length, showToast]
  )

  const updateCustomQuote = useCallback(
    (quoteId, updates) => {
      setCustomQuotes((prev) =>
        prev.map((q) => (q.id === quoteId ? { ...q, ...updates } : q))
      )
      showToast(`Quote ${quoteId} updated`)
    },
    [showToast]
  )

  // --- Products CRUD (Admin) ---
  const addProduct = useCallback(
    (productData) => {
      const newProd = {
        ...productData,
        id: `prod-${Date.now()}`,
        rating: 4.9,
      }
      setProducts((prev) => [newProd, ...prev])
      showToast(`Added "${newProd.name}" to catalogue`)
      return newProd
    },
    [showToast]
  )

  const updateProduct = useCallback(
    (id, updates) => {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
      showToast('Product updated successfully')
    },
    [showToast]
  )

  const deleteProduct = useCallback(
    (id) => {
      setProducts((prev) => prev.filter((p) => p.id !== id))
      showToast('Product removed from catalogue')
    },
    [showToast]
  )

  // --- Offers CRUD (Admin) ---
  const addOffer = useCallback(
    (offerData) => {
      const newOffer = {
        ...offerData,
        id: `offer-${Date.now()}`,
        code: offerData.code.trim().toUpperCase(),
      }
      setOffers((prev) => [newOffer, ...prev])
      showToast(`Offer ${newOffer.code} created`)
    },
    [showToast]
  )

  const updateOffer = useCallback(
    (id, updates) => {
      setOffers((prev) =>
        prev.map((o) =>
          o.id === id
            ? { ...o, ...updates, code: (updates.code ?? o.code).trim().toUpperCase() }
            : o
        )
      )
      showToast('Offer updated')
    },
    [showToast]
  )

  const deleteOffer = useCallback(
    (id) => {
      setOffers((prev) => prev.filter((o) => o.id !== id))
      showToast('Offer removed')
    },
    [showToast]
  )

  // --- Newsletter ---
  const subscribeNewsletter = useCallback(
    (email) => {
      const clean = email.trim().toLowerCase()
      if (!clean || !clean.includes('@')) {
        showToast('Please enter a valid email address.', 'error')
        return false
      }
      if (subscribers.includes(clean)) {
        showToast('You are already subscribed to sweet updates!')
        return true
      }
      setSubscribers((prev) => [clean, ...prev])
      showToast('Subscribed! Use code WELCOME10 for 10% off.')
      return true
    },
    [subscribers, showToast]
  )

  const resetDemoData = useCallback(() => {
    setProducts(INITIAL_PRODUCTS)
    setOrders(INITIAL_ORDERS)
    setCustomQuotes(INITIAL_CUSTOM_QUOTES)
    setOffers(INITIAL_OFFERS)
    clearCart()
    showToast('Demo data restored to defaults')
  }, [clearCart, showToast])

  return (
    <BakeryContext.Provider
      value={{
        products,
        cart,
        cartCount,
        cartSubtotal,
        orders,
        customQuotes,
        offers,
        subscribers,
        appliedPromoCode,
        activeOffer,
        discountAmount,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isSearchOpen,
        setIsSearchOpen,
        activeProductModal,
        setActiveProductModal,
        lastConfirmedOrder,
        setLastConfirmedOrder,
        toasts,
        showToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode,
        validatePromo,
        placeOrder,
        updateOrderStatus,
        submitCustomQuote,
        updateCustomQuote,
        addProduct,
        updateProduct,
        deleteProduct,
        addOffer,
        updateOffer,
        deleteOffer,
        subscribeNewsletter,
        resetDemoData,
      }}
    >
      {children}
    </BakeryContext.Provider>
  )
}

export function useBakery() {
  const ctx = useContext(BakeryContext)
  if (!ctx) throw new Error('useBakery must be used inside BakeryProvider')
  return ctx
}
