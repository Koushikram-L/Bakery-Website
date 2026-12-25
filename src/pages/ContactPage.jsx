import React, { useEffect, useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Search, CheckCircle2, Package } from 'lucide-react'
import { BAKERY_INFO, ORDER_STATUSES } from '../data/seedData'
import { useBakery } from '../store/BakeryContext'

export function ContactPage({ initialTab = 'contact', initialOrderId = '' }) {
  const { orders, showToast } = useBakery()
  const [tab, setTab] = useState(initialTab || 'contact')
  const [msgForm, setMsgForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [trackInput, setTrackInput] = useState(initialOrderId || '')
  const [trackedOrder, setTrackedOrder] = useState(() =>
    initialOrderId ? orders.find((o) => o.id.toUpperCase() === initialOrderId.toUpperCase()) || null : null
  )

  useEffect(() => {
    if (initialTab) setTab(initialTab)
    if (initialOrderId) {
      setTrackInput(initialOrderId)
      const found = orders.find((o) => o.id.toUpperCase() === initialOrderId.toUpperCase())
      setTrackedOrder(found || null)
    }
  }, [initialTab, initialOrderId, orders])

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    showToast('Thank you! Our bakery team will reply shortly.')
  }

  const handleTrack = (e) => {
    e.preventDefault()
    const clean = trackInput.trim().toUpperCase()
    const found = orders.find((o) => o.id.toUpperCase() === clean)
    setTrackedOrder(found || 'not_found')
  }

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="text-center max-w-[620px] mx-auto mb-8">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C08256]">
          We&apos;re Here For You
        </span>
        <h1 className="font-display text-[38px] sm:text-[48px] font-bold text-[#3B1E11] mt-1">
          Visit or Contact Us
        </h1>
        <p className="text-sm text-[#6B4A3A] mt-2">
          Stop by for warm croissants, reach out about catering &amp; events, or track your online
          bakery order in real time.
        </p>

        <div className="inline-flex bg-[#F8E0CF] p-1 rounded-full mt-6 border border-[#EBD1BE]">
          <button
            onClick={() => setTab('contact')}
            className={`px-6 py-2 rounded-full text-xs font-bold cursor-pointer ${
              tab === 'contact' ? 'bg-[#3B1E11] text-[#FFF6EE]' : 'text-[#5C3A2B]'
            }`}
          >
            Contact &amp; Hours
          </button>
          <button
            onClick={() => setTab('track')}
            className={`px-6 py-2 rounded-full text-xs font-bold cursor-pointer ${
              tab === 'track' ? 'bg-[#3B1E11] text-[#FFF6EE]' : 'text-[#5C3A2B]'
            }`}
          >
            Track Order
          </button>
        </div>
      </div>

      {tab === 'track' ? (
        <div className="max-w-[720px] mx-auto bg-[#FFF8F3] border border-[#EED9C8] rounded-[30px] p-6 sm:p-8 bakery-soft-shadow space-y-6">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#C08256] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={trackInput}
                onChange={(e) => setTrackInput(e.target.value)}
                placeholder="Enter Order ID (e.g. HB-2026-1041)"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E7CFC0] text-sm uppercase placeholder:normal-case focus:outline-none focus:border-[#C08256]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-sm font-semibold px-7 py-3 rounded-full cursor-pointer"
            >
              Track
            </button>
          </form>

          {/* Quick demo order buttons */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A5949]">
            <span>Try recent orders:</span>
            {orders.slice(0, 3).map((o) => (
              <button
                key={o.id}
                onClick={() => {
                  setTrackInput(o.id)
                  setTrackedOrder(o)
                }}
                className="px-3 py-1 rounded-full bg-[#F8E0CF] text-[#3B1E11] font-mono font-bold hover:bg-[#EAC3A2] cursor-pointer"
              >
                {o.id}
              </button>
            ))}
          </div>

          {trackedOrder === 'not_found' && (
            <div className="text-center py-8 text-sm text-[#7A5949] bg-[#FDF1E8] rounded-2xl">
              No order found with that ID. Double check the ID on your confirmation receipt.
            </div>
          )}

          {trackedOrder && trackedOrder !== 'not_found' && (
            <div className="bg-white border border-[#EED9C8] rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold bg-[#F8E0CF] px-2.5 py-1 rounded-full text-[#3B1E11]">
                    {trackedOrder.id}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#3B1E11] mt-2">
                    Status: {trackedOrder.status}
                  </h3>
                </div>
                <div className="text-right text-xs text-[#7A5949]">
                  <div className="font-semibold text-[#3B1E11]">{trackedOrder.fulfillment}</div>
                  <div>{trackedOrder.date} · {trackedOrder.timeSlot}</div>
                </div>
              </div>

              {/* Status stepper */}
              {trackedOrder.status !== 'Cancelled' && (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
                  {ORDER_STATUSES.slice(0, 6).map((step, i) => {
                    const currentIdx = ORDER_STATUSES.indexOf(trackedOrder.status)
                    const done = i <= currentIdx
                    return (
                      <div key={step} className="text-center">
                        <div
                          className={`h-2 rounded-full mb-1.5 ${
                            done ? 'bg-[#C08256]' : 'bg-[#F0DCCD]'
                          }`}
                        />
                        <span
                          className={`text-[10px] font-bold leading-tight block ${
                            done ? 'text-[#3B1E11]' : 'text-[#A88B7B]'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="border-t border-[#F0DCCD] pt-4 space-y-2 text-sm">
                {trackedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="text-[#5C3A2B]">
                      <Package className="w-3.5 h-3.5 inline mr-1.5 text-[#C08256]" />
                      {item.quantity}× {item.name} ({item.size})
                    </span>
                    <span className="font-semibold text-[#3B1E11]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-[#3B1E11] pt-2 border-t border-[#F0DCCD]">
                  <span>Total Paid / Due</span>
                  <span>${Number(trackedOrder.total).toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-7">
          {/* Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              { icon: MapPin, title: 'Bakery Address', line: BAKERY_INFO.address, sub: 'Free street parking outside our shop' },
              { icon: Phone, title: 'Call Us', line: BAKERY_INFO.phone, sub: 'For urgent cake orders & catering' },
              { icon: Mail, title: 'Email', line: BAKERY_INFO.email, sub: 'We reply within 2–4 business hours' },
              { icon: Clock, title: 'Opening Hours', line: BAKERY_INFO.hours, sub: 'Fresh sourdough pulls out at 9 AM & 3 PM' },
            ].map(({ icon: Icon, title, line, sub }) => (
              <div
                key={title}
                className="flex items-start gap-4 bg-[#FFF8F3] border border-[#EED9C8] rounded-[22px] p-5 bakery-card-shadow"
              >
                <div className="w-11 h-11 rounded-full bg-[#F8E0CF] text-[#3B1E11] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C08256]">
                    {title}
                  </div>
                  <div className="text-base font-bold text-[#3B1E11] mt-0.5">{line}</div>
                  <div className="text-xs text-[#7A5949] mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#FFF8F3] border border-[#EED9C8] rounded-[30px] p-7 sm:p-9 bakery-soft-shadow">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mb-3" />
                <h3 className="font-display text-3xl font-bold text-[#3B1E11]">
                  Message Received!
                </h3>
                <p className="text-sm text-[#6B4A3A] mt-2 max-w-[380px]">
                  Thanks for reaching out to Hitchin Bakery. Our team will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setMsgForm({ name: '', email: '', subject: '', message: '' })
                  }}
                  className="mt-6 border border-[#3B1E11] text-[#3B1E11] px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#F8E0CF] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <h2 className="font-display text-3xl font-bold text-[#3B1E11]">
                  Send us a sweet note
                </h2>
                <p className="text-sm text-[#6B4A3A]">
                  Event catering, wholesale loaves, or cake feedback — we love hearing from you.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={msgForm.name}
                      onChange={(e) => setMsgForm({ ...msgForm, name: e.target.value })}
                      placeholder="Rhea Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={msgForm.email}
                      onChange={(e) => setMsgForm({ ...msgForm, email: e.target.value })}
                      placeholder="rhea@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Subject</label>
                  <input
                    type="text"
                    value={msgForm.subject}
                    onChange={(e) => setMsgForm({ ...msgForm, subject: e.target.value })}
                    placeholder="Corporate dessert table inquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={msgForm.message}
                    onChange={(e) => setMsgForm({ ...msgForm, message: e.target.value })}
                    placeholder="Tell us how we can make your day sweeter..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-sm font-semibold px-7 py-3 rounded-full cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
