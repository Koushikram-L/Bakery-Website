import React, { useState } from 'react'
import {
  X,
  Truck,
  Store,
  Calendar,
  Clock,
  CheckCircle2,
  CreditCard,
  ArrowRight,
  MapPin,
} from 'lucide-react'
import { useBakery } from '../store/BakeryContext'
import { BAKERY_INFO, TIME_SLOTS } from '../data/seedData'

export function CheckoutModal({ navigate }) {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    discountAmount,
    activeOffer,
    placeOrder,
    lastConfirmedOrder,
    setLastConfirmedOrder,
  } = useBakery()

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    fulfillment: 'Delivery',
    address: '',
    date: tomorrow,
    timeSlot: TIME_SLOTS[2],
    paymentMethod: 'Card',
    notes: '',
  })
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  if (!isCheckoutOpen) return null

  const deliveryFee =
    form.fulfillment === 'Delivery' && cartSubtotal < BAKERY_INFO.freeDeliveryThreshold
      ? BAKERY_INFO.deliveryFee
      : 0
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee)

  const handleClose = () => {
    setIsCheckoutOpen(false)
    setConfirmed(null)
    setLastConfirmedOrder(null)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your full name and phone number.')
      return
    }
    if (form.fulfillment === 'Delivery' && !form.address.trim()) {
      setError('Please provide a delivery street address.')
      return
    }
    if (!form.date) {
      setError('Please pick a delivery or pickup date.')
      return
    }
    setError('')
    const created = placeOrder(form)
    setConfirmed(created)
  }

  const showConfirmation = confirmed || (cart.length === 0 && lastConfirmedOrder)
  const receipt = confirmed || lastConfirmedOrder

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B140A]/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="relative bg-[#FFF8F3] w-full max-w-[820px] max-h-[92vh] rounded-[28px] overflow-hidden shadow-2xl border border-[#EBD5C5] flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 bg-[#FDF1E8] border-b border-[#EED9C8] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
              {showConfirmation ? 'Order Confirmed!' : 'Complete Your Order'}
            </h2>
            <p className="text-xs text-[#7A5949] mt-0.5">
              {showConfirmation
                ? 'Thank you for baking memories with Hitchin Bakery.'
                : 'Choose pickup or delivery, date & time slot.'}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full hover:bg-[#F8E0CF] flex items-center justify-center text-[#3B1E11] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {showConfirmation && receipt ? (
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F8E0CF] text-[#3B1E11] text-xs font-bold tracking-wider uppercase">
                Order ID: {receipt.id}
              </span>
              <h3 className="font-display text-3xl font-bold text-[#3B1E11] mt-2">
                Sweetness is on its way!
              </h3>
              <p className="text-sm text-[#6C4736] mt-1">
                We&apos;ve sent your confirmation receipt for{' '}
                <strong>{receipt.customer.name}</strong> ({receipt.customer.phone}).
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 bg-[#FDF1E8] border border-[#EED9C8] rounded-2xl p-5 text-sm">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C08256]">
                  Fulfillment
                </div>
                <div className="font-semibold text-[#3B1E11] mt-1">{receipt.fulfillment}</div>
                <div className="text-xs text-[#6C4736] mt-0.5">{receipt.address}</div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C08256]">
                  Scheduled Date &amp; Time
                </div>
                <div className="font-semibold text-[#3B1E11] mt-1">{receipt.date}</div>
                <div className="text-xs text-[#6C4736] mt-0.5">{receipt.timeSlot}</div>
              </div>
            </div>

            <div className="bg-white border border-[#EED9C8] rounded-2xl p-5 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-2">
                Items Ordered
              </div>
              {receipt.items.map((item) => (
                <div key={item.key} className="flex justify-between text-sm">
                  <div>
                    <span className="font-semibold text-[#3B1E11]">
                      {item.quantity}× {item.name}
                    </span>{' '}
                    <span className="text-xs text-[#8A6554]">({item.size})</span>
                    {item.customization && (
                      <div className="text-xs text-[#C08256]">{item.customization}</div>
                    )}
                  </div>
                  <span className="font-semibold text-[#3B1E11]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t border-[#F0DCCD] pt-2.5 mt-2 space-y-1 text-sm">
                <div className="flex justify-between text-[#6C4736]">
                  <span>Subtotal</span>
                  <span>${receipt.subtotal.toFixed(2)}</span>
                </div>
                {receipt.discount > 0 && (
                  <div className="flex justify-between text-[#9A5B2E]">
                    <span>Discount ({receipt.promoCode})</span>
                    <span>−${receipt.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6C4736]">
                  <span>Delivery Fee</span>
                  <span>
                    {receipt.deliveryFee === 0 ? 'Free' : `$${receipt.deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#3B1E11] pt-1">
                  <span>Total ({receipt.paymentMethod})</span>
                  <span>${receipt.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  handleClose()
                  navigate('contact', { tab: 'track', orderId: receipt.id })
                }}
                className="inline-flex items-center justify-center gap-2 border border-[#3B1E11] text-[#3B1E11] hover:bg-[#F8E0CF] font-semibold px-6 py-3 rounded-full text-sm cursor-pointer"
              >
                Track Order Status
              </button>
              <button
                onClick={() => {
                  handleClose()
                  navigate('home')
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] font-semibold px-6 py-3 rounded-full text-sm cursor-pointer"
              >
                Back to Homepage <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#EED9C8]"
          >
            {/* Left Form */}
            <div className="md:col-span-7 p-6 sm:p-7 space-y-5">
              {/* Pickup / Delivery */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-2">
                  Fulfillment Method
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'Delivery', icon: Truck, sub: 'Fresh to your doorstep' },
                    { id: 'Pickup', icon: Store, sub: '123 Bakery Lane, Ludhiana' },
                  ].map(({ id, icon: Icon, sub }) => {
                    const active = form.fulfillment === id
                    return (
                      <button
                        type="button"
                        key={id}
                        onClick={() => setForm((f) => ({ ...f, fulfillment: id }))}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#3B1E11] text-[#FFF6EE] border-[#3B1E11] shadow-sm'
                            : 'bg-white text-[#3B1E11] border-[#E7CFC0] hover:border-[#C08256]'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 mb-1.5 ${active ? 'text-[#EAC3A2]' : 'text-[#C08256]'}`}
                        />
                        <div className="text-sm font-bold">{id}</div>
                        <div
                          className={`text-[11px] ${active ? 'text-[#DEC1AB]' : 'text-[#8A6554]'}`}
                        >
                          {sub}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Aria Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 00000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                  Email (for receipt)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="aria@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                />
              </div>

              {form.fulfillment === 'Delivery' ? (
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    <MapPin className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    Delivery Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House no., street, landmark, city..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-[#F8E0CF]/60 border border-[#EBD5C5] px-4 py-3 text-xs text-[#5C3A2B]">
                  <strong>Pickup Location:</strong> {BAKERY_INFO.address} · Open {BAKERY_INFO.hours}
                </div>
              )}

              {/* Date & Time */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    {form.fulfillment === 'Delivery' ? 'Delivery Date *' : 'Pickup Date *'}
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().slice(0, 10)}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    Time Slot *
                  </label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Payment */}
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2B] mb-1.5">
                  <CreditCard className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                  Payment Method
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Card', 'UPI', 'Pay on Delivery / Pickup'].map((method) => (
                    <button
                      type="button"
                      key={method}
                      onClick={() => setForm({ ...form, paymentMethod: method })}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        form.paymentMethod === method
                          ? 'bg-[#3B1E11] text-[#FFF6EE] border-[#3B1E11]'
                          : 'bg-white text-[#5C3A2B] border-[#E7CFC0] hover:border-[#C08256]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                  Order Instructions (Optional)
                </label>
                <input
                  type="text"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Call on arrival, include birthday candles..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
                  {error}
                </p>
              )}
            </div>

            {/* Right Summary */}
            <div className="md:col-span-5 bg-[#FDF1E8]/70 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[#3B1E11] mb-4">
                  Order Summary
                </h3>
                <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.key} className="flex items-center gap-3 text-sm">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover bg-[#F8E0CF] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[#3B1E11] truncate">{item.name}</div>
                        <div className="text-xs text-[#8A6554]">
                          {item.quantity}× {item.size}
                        </div>
                      </div>
                      <span className="font-bold text-[#3B1E11]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EED9C8] space-y-2 text-sm">
                <div className="flex justify-between text-[#6C4736]">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#9A5B2E] font-medium">
                    <span>Promo ({activeOffer?.code})</span>
                    <span>−${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6C4736]">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-[#3B1E11] pt-2 border-t border-[#EED9C8]">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] font-semibold py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
                >
                  Place Order · ${grandTotal.toFixed(2)}
                </button>
                <p className="text-[11px] text-center text-[#8A6554] mt-2">
                  Demo checkout — orders immediately appear in the Admin Dashboard.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
