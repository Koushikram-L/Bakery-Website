import React, { useMemo, useRef, useState } from 'react'
import {
  Upload,
  X,
  Sparkles,
  CheckCircle2,
  Calendar,
  Clock,
  FileImage,
  MessageSquareHeart,
  ArrowRight,
  Truck,
  Store,
} from 'lucide-react'
import {
  CAKE_FLAVOURS,
  CAKE_FILLINGS,
  CAKE_SIZES,
  FROSTING_STYLES,
  DIETARY_OPTIONS,
  EVENT_TYPES,
  TIME_SLOTS,
} from '../data/seedData'
import { useBakery } from '../store/BakeryContext'
import { Sparkle } from '../components/Logo'

export function CustomCakePage() {
  const { customQuotes, submitCustomQuote, showToast } = useBakery()
  const fileInputRef = useRef(null)
  const minDate = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10)

  const [tab, setTab] = useState('builder')
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    flavourId: CAKE_FLAVOURS[0].id,
    fillingId: CAKE_FILLINGS[0].id,
    sizeId: CAKE_SIZES[1].id,
    frostingId: FROSTING_STYLES[0].id,
    dietaryId: DIETARY_OPTIONS[0].id,
    eventType: EVENT_TYPES[0],
    eventDate: minDate,
    timeSlot: TIME_SLOTS[3],
    fulfillment: 'Delivery',
    colorPalette: 'Soft Blush Cream & Gold',
    messageOnCake: '',
    requirements: '',
    referenceImages: [],
  })
  const [submittedQuote, setSubmittedQuote] = useState(null)

  const selectedFlavour = CAKE_FLAVOURS.find((f) => f.id === form.flavourId) || CAKE_FLAVOURS[0]
  const selectedFilling = CAKE_FILLINGS.find((f) => f.id === form.fillingId) || CAKE_FILLINGS[0]
  const selectedSize = CAKE_SIZES.find((s) => s.id === form.sizeId) || CAKE_SIZES[1]
  const selectedFrosting = FROSTING_STYLES.find((s) => s.id === form.frostingId) || FROSTING_STYLES[0]
  const selectedDietary = DIETARY_OPTIONS.find((d) => d.id === form.dietaryId) || DIETARY_OPTIONS[0]

  const estimate = useMemo(() => {
    const base = selectedSize.basePrice
    const flavourAdd = selectedFlavour.addPrice
    const fillingAdd = selectedFilling.addPrice
    const frostingAdd = selectedFrosting.addPrice
    const dietaryAdd = selectedDietary.addPrice
    const deliveryAdd = form.fulfillment === 'Delivery' ? 5 : 0
    return {
      base,
      flavourAdd,
      fillingAdd,
      frostingAdd,
      dietaryAdd,
      deliveryAdd,
      total: base + flavourAdd + fillingAdd + frostingAdd + dietaryAdd + deliveryAdd,
    }
  }, [selectedSize, selectedFlavour, selectedFilling, selectedFrosting, selectedDietary, form.fulfillment])

  const handleFiles = (files) => {
    const arr = Array.from(files || [])
    if (!arr.length) return
    const remaining = 4 - form.referenceImages.length
    if (remaining <= 0) {
      showToast('Maximum 4 reference images allowed.', 'error')
      return
    }
    arr.slice(0, remaining).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        showToast('Please upload image files (JPG, PNG, WEBP).', 'error')
        return
      }
      if (file.size > 2.5 * 1024 * 1024) {
        showToast('Each image should be under 2.5 MB.', 'error')
        return
      }
      const reader = new FileReader()
      reader.onload = () => {
        setForm((prev) => ({
          ...prev,
          referenceImages: [...prev.referenceImages, reader.result],
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== idx),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.customerName.trim() || !form.customerPhone.trim()) {
      showToast('Please provide your name and phone number.', 'error')
      return
    }
    const quote = submitCustomQuote({
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      customerEmail: form.customerEmail.trim(),
      eventType: form.eventType,
      eventDate: form.eventDate,
      timeSlot: form.timeSlot,
      fulfillment: form.fulfillment,
      flavour: selectedFlavour.label,
      filling: selectedFilling.label,
      size: selectedSize.label,
      frostingStyle: selectedFrosting.label,
      dietary: selectedDietary.label,
      colorPalette: form.colorPalette.trim(),
      messageOnCake: form.messageOnCake.trim(),
      requirements: form.requirements.trim(),
      referenceImages: form.referenceImages,
      estimatedPrice: estimate.total,
    })
    setSubmittedQuote(quote)
  }

  const quoteStatusColors = {
    'Pending Quote': 'bg-amber-100 text-amber-800 border-amber-200',
    'Quote Sent': 'bg-sky-100 text-sky-800 border-sky-200',
    Approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'In Baking': 'bg-purple-100 text-purple-800 border-purple-200',
    Completed: 'bg-[#E9D7C9] text-[#3B1E11] border-[#D5BCA9]',
  }

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
      {/* Header */}
      <div className="text-center max-w-[680px] mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C08256]">
          <Sparkles className="w-3.5 h-3.5" /> Bespoke Cake Studio
        </span>
        <h1 className="font-display text-[38px] sm:text-[50px] font-bold text-[#3B1E11] leading-tight mt-1.5">
          Custom Celebration Cakes
        </h1>
        <p className="text-[15px] text-[#6B4A3A] mt-2">
          Craft every layer to match your celebration. Upload inspiration images, add your
          personalized message, and receive a tailored quotation from our master pâtissiers.
        </p>

        <div className="inline-flex bg-[#F8E0CF] p-1 rounded-full mt-6 border border-[#EBD1BE]">
          <button
            onClick={() => setTab('builder')}
            className={`px-6 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              tab === 'builder' ? 'bg-[#3B1E11] text-[#FFF6EE]' : 'text-[#5C3A2B] hover:text-[#3B1E11]'
            }`}
          >
            Design a Cake
          </button>
          <button
            onClick={() => setTab('quotes')}
            className={`px-6 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              tab === 'quotes' ? 'bg-[#3B1E11] text-[#FFF6EE]' : 'text-[#5C3A2B] hover:text-[#3B1E11]'
            }`}
          >
            My Quotes ({customQuotes.length})
          </button>
        </div>
      </div>

      {tab === 'quotes' ? (
        <div className="max-w-[920px] mx-auto space-y-5">
          {customQuotes.map((q) => (
            <div
              key={q.id}
              className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[26px] p-6 bakery-card-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F0DCCD]">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-xs font-bold text-[#3B1E11] bg-[#F8E0CF] px-2.5 py-1 rounded-full">
                      {q.id}
                    </span>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        quoteStatusColors[q.status] || 'bg-[#F8E0CF] text-[#3B1E11]'
                      }`}
                    >
                      {q.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#3B1E11] mt-2">
                    {q.flavour} · {q.size}
                  </h3>
                  <p className="text-xs text-[#7A5949] mt-0.5">
                    {q.eventType} on <strong>{q.eventDate}</strong> ({q.timeSlot}) · {q.fulfillment}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#8A6554]">
                    {q.quotedPrice != null ? 'Official Bakery Quote' : 'Instant Estimate'}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#3B1E11]">
                    ${Number(q.quotedPrice ?? q.estimatedPrice).toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-4 text-sm text-[#5C3A2B]">
                <div className="space-y-1">
                  <div>
                    <strong>Filling:</strong> {q.filling}
                  </div>
                  <div>
                    <strong>Style:</strong> {q.frostingStyle}
                  </div>
                  <div>
                    <strong>Dietary:</strong> {q.dietary}
                  </div>
                  {q.messageOnCake && (
                    <div>
                      <strong>Message:</strong> &ldquo;{q.messageOnCake}&rdquo;
                    </div>
                  )}
                  {q.requirements && (
                    <div className="text-xs text-[#7A5949] pt-1">{q.requirements}</div>
                  )}
                </div>

                <div>
                  {q.bakerNotes && (
                    <div className="bg-[#FDF1E8] border border-[#EBD5C5] rounded-2xl p-3.5 text-xs mb-3">
                      <div className="font-bold text-[#C08256] uppercase tracking-wider mb-1">
                        Baker&apos;s Note
                      </div>
                      <p className="text-[#3B1E11] leading-relaxed">{q.bakerNotes}</p>
                    </div>
                  )}

                  {q.referenceImages?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {q.referenceImages.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`Reference ${i + 1}`}
                          className="w-16 h-16 rounded-xl object-cover border border-[#EBD5C5]"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : submittedQuote ? (
        <div className="max-w-[680px] mx-auto bg-[#FFF8F3] border border-[#EED9C8] rounded-[32px] p-8 sm:p-10 text-center bakery-soft-shadow">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F8E0CF] text-[#3B1E11] text-xs font-bold tracking-wider uppercase">
            Quote Request ID: {submittedQuote.id}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#3B1E11] mt-3">
            Your custom cake brief is with our bakers!
          </h2>
          <p className="text-sm text-[#6B4A3A] mt-2 leading-relaxed">
            Our head pâtissier will review your design and reference photos and send your official
            quotation within 2–4 hours. You can also preview or send the official quote immediately
            inside the <strong>Admin Dashboard → Custom Quotes</strong> tab.
          </p>

          <div className="mt-6 bg-[#FDF1E8] border border-[#EBD5C5] rounded-2xl p-5 text-left text-sm space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#7A5949]">Flavour &amp; Filling</span>
              <span className="font-semibold text-[#3B1E11]">
                {submittedQuote.flavour} / {submittedQuote.filling}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A5949]">Size &amp; Event Date</span>
              <span className="font-semibold text-[#3B1E11]">
                {submittedQuote.size} · {submittedQuote.eventDate}
              </span>
            </div>
            {submittedQuote.messageOnCake && (
              <div className="flex justify-between">
                <span className="text-[#7A5949]">Inscription</span>
                <span className="font-semibold text-[#3B1E11]">
                  &ldquo;{submittedQuote.messageOnCake}&rdquo;
                </span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-[#EBD5C5] text-base font-bold text-[#3B1E11]">
              <span>Estimated Quotation</span>
              <span>${Number(submittedQuote.estimatedPrice).toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                setSubmittedQuote(null)
                setTab('quotes')
              }}
              className="bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] font-semibold px-7 py-3 rounded-full text-sm cursor-pointer"
            >
              View in My Quotes
            </button>
            <button
              onClick={() => setSubmittedQuote(null)}
              className="border border-[#3B1E11] text-[#3B1E11] hover:bg-[#F8E0CF] font-semibold px-7 py-3 rounded-full text-sm cursor-pointer"
            >
              Design Another Cake
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: Configurator */}
          <div className="lg:col-span-8 space-y-6">
            {/* Step 1: Flavour & Filling */}
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-6 sm:p-7 bakery-card-shadow">
              <h2 className="font-display text-2xl font-bold text-[#3B1E11] mb-4">
                1. Flavour &amp; Filling
              </h2>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {CAKE_FLAVOURS.map((flavour) => {
                  const active = form.flavourId === flavour.id
                  return (
                    <button
                      type="button"
                      key={flavour.id}
                      onClick={() => setForm({ ...form, flavourId: flavour.id })}
                      className={`px-4 py-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        active
                          ? 'bg-[#3B1E11] text-[#FFF6EE] border-[#3B1E11] shadow-sm'
                          : 'bg-white text-[#3B1E11] border-[#E8D2C2] hover:border-[#C08256]'
                      }`}
                    >
                      <span className="text-sm font-semibold">{flavour.label}</span>
                      <span
                        className={`text-xs font-bold ${
                          active ? 'text-[#EAC3A2]' : 'text-[#8A6554]'
                        }`}
                      >
                        {flavour.addPrice === 0 ? 'Included' : `+$${flavour.addPrice}`}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-1.5">
                    Inner Filling
                  </label>
                  <select
                    value={form.fillingId}
                    onChange={(e) => setForm({ ...form, fillingId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  >
                    {CAKE_FILLINGS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label} (+${f.addPrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-1.5">
                    Dietary Preference
                  </label>
                  <select
                    value={form.dietaryId}
                    onChange={(e) => setForm({ ...form, dietaryId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  >
                    {DIETARY_OPTIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label} {d.addPrice > 0 ? `(+$${d.addPrice})` : '(Included)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Size & Frosting Style */}
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-6 sm:p-7 bakery-card-shadow">
              <h2 className="font-display text-2xl font-bold text-[#3B1E11] mb-4">
                2. Size, Tiers &amp; Design Style
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {CAKE_SIZES.map((sz) => {
                  const active = form.sizeId === sz.id
                  return (
                    <button
                      type="button"
                      key={sz.id}
                      onClick={() => setForm({ ...form, sizeId: sz.id })}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#3B1E11] text-[#FFF6EE] border-[#3B1E11]'
                          : 'bg-white text-[#3B1E11] border-[#E8D2C2] hover:border-[#C08256]'
                      }`}
                    >
                      <div className="text-xs font-bold">{sz.label}</div>
                      <div
                        className={`text-sm font-bold mt-1 ${
                          active ? 'text-[#EAC3A2]' : 'text-[#C08256]'
                        }`}
                      >
                        ${sz.basePrice} base
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-2">
                  Decorating Finish
                </label>
                <div className="flex flex-wrap gap-2">
                  {FROSTING_STYLES.map((st) => {
                    const active = form.frostingId === st.id
                    return (
                      <button
                        type="button"
                        key={st.id}
                        onClick={() => setForm({ ...form, frostingId: st.id })}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C08256] text-white border-[#C08256]'
                            : 'bg-white text-[#5C3A2B] border-[#E8D2C2] hover:border-[#C08256]'
                        }`}
                      >
                        {st.label} {st.addPrice > 0 ? `(+$${st.addPrice})` : ''}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: Upload Reference Images & Message */}
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-6 sm:p-7 bakery-card-shadow space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
                3. Inspiration Photos &amp; Personalization
              </h2>

              {/* Dropzone */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  handleFiles(e.dataTransfer.files)
                }}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#D9B69E] hover:border-[#C08256] bg-[#FDF1E8]/70 rounded-2xl p-6 text-center cursor-pointer transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
                <div className="w-12 h-12 rounded-full bg-[#F8E0CF] mx-auto flex items-center justify-center text-[#C08256] mb-2">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-[#3B1E11]">
                  Upload Reference Images (up to 4)
                </div>
                <p className="text-xs text-[#8A6554] mt-1">
                  Drag &amp; drop Pinterest screenshots, sketches, or colour palettes (JPG/PNG, max
                  2.5 MB each)
                </p>
              </div>

              {form.referenceImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {form.referenceImages.map((src, idx) => (
                    <div key={idx} className="relative group rounded-2xl overflow-hidden border border-[#E8D2C2] aspect-square bg-[#F8E0CF]">
                      <img src={src} alt={`Uploaded inspiration ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-[#3B1E11]/85 text-white flex items-center justify-center cursor-pointer hover:bg-red-600 transition-colors"
                        aria-label="Remove image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-1.5">
                    <MessageSquareHeart className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    Personalized Message on Cake
                  </label>
                  <input
                    type="text"
                    value={form.messageOnCake}
                    onChange={(e) => setForm({ ...form, messageOnCake: e.target.value })}
                    placeholder='e.g. "Happy 30th Birthday Maya!"'
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-1.5">
                    <FileImage className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    Theme / Colour Palette
                  </label>
                  <input
                    type="text"
                    value={form.colorPalette}
                    onChange={(e) => setForm({ ...form, colorPalette: e.target.value })}
                    placeholder="Ivory cream, dusty rose & gold leaf"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C3A2B] mb-1.5">
                  Special Design / Allergy Requirements
                </label>
                <textarea
                  rows={3}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  placeholder="Share topper ideas, nut allergies, floral preferences, or exact theme notes..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                />
              </div>
            </div>

            {/* Step 4: Event Details & Contact */}
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-6 sm:p-7 bakery-card-shadow space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
                4. Event Date &amp; Contact Details
              </h2>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    Event Type
                  </label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  >
                    {EVENT_TYPES.map((ev) => (
                      <option key={ev}>{ev}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().slice(0, 10)}
                    value={form.eventDate}
                    onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-[#C08256]" />
                    Time Slot
                  </label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                  >
                    {TIME_SLOTS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-[380px]">
                {[
                  { id: 'Delivery', icon: Truck },
                  { id: 'Pickup', icon: Store },
                ].map(({ id, icon: Icon }) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => setForm({ ...form, fulfillment: id })}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                      form.fulfillment === id
                        ? 'bg-[#3B1E11] text-[#FFF6EE] border-[#3B1E11]'
                        : 'bg-white text-[#5C3A2B] border-[#E8D2C2]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {id} {id === 'Delivery' ? '(+$5)' : '(Free)'}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                <input
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Your full name *"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                />
                <input
                  type="tel"
                  required
                  value={form.customerPhone}
                  onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                  placeholder="Phone number *"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                />
                <input
                  type="email"
                  value={form.customerEmail}
                  onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                  placeholder="Email address"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#E8D2C2] text-sm focus:outline-none focus:border-[#C08256]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Live Quotation Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <div className="relative bg-[#3B1E11] text-[#F8E7D9] rounded-[32px] p-6 sm:p-7 shadow-[0_24px_55px_-20px_rgba(43,20,10,0.5)]">
              <Sparkle className="w-4 h-4 text-[#EAC3A2] absolute top-6 right-6 animate-twinkle" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAC3A2]">
                Instant Quotation Estimate
              </span>
              <h3 className="font-display text-3xl font-bold text-white mt-1">
                ${estimate.total.toFixed(2)}
              </h3>
              <p className="text-xs text-[#D5B59D] mt-1">
                Final quote confirmed by our head pâtissier after reviewing your inspiration photos.
              </p>

              {/* Mini Cake Visual Preview */}
              <div className="my-5 rounded-2xl bg-[#4E2A1A] border border-[#6C3E28] p-4 flex items-center gap-3.5">
                <img
                  src={form.referenceImages[0] || '/images/cake-red-velvet.jpg'}
                  alt="Cake preview"
                  className="w-16 h-16 rounded-xl object-cover border border-[#8A5438] shrink-0"
                />
                <div className="min-w-0 text-xs space-y-0.5">
                  <div className="font-bold text-white truncate">{selectedFlavour.label}</div>
                  <div className="text-[#EAC3A2] truncate">{selectedSize.label}</div>
                  <div className="text-[#D5B59D] truncate">{selectedFrosting.label}</div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs border-t border-[#5E3522] pt-4">
                <div className="flex justify-between">
                  <span className="text-[#D5B59D]">Base ({selectedSize.label.split(' ')[0]})</span>
                  <span>${estimate.base.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D5B59D]">Flavour upgrade</span>
                  <span>{estimate.flavourAdd === 0 ? 'Free' : `+$${estimate.flavourAdd.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D5B59D]">Inner filling</span>
                  <span>+${estimate.fillingAdd.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D5B59D]">Decorating style</span>
                  <span>{estimate.frostingAdd === 0 ? 'Free' : `+$${estimate.frostingAdd.toFixed(2)}`}</span>
                </div>
                {estimate.dietaryAdd > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#D5B59D]">{selectedDietary.label}</span>
                    <span>+${estimate.dietaryAdd.toFixed(2)}</span>
                  </div>
                )}
                {estimate.deliveryAdd > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#D5B59D]">Chilled Delivery</span>
                    <span>+${estimate.deliveryAdd.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {form.messageOnCake && (
                <div className="mt-4 rounded-xl bg-[#4E2A1A] px-3.5 py-2.5 text-xs italic text-[#FBE9D9]">
                  &ldquo;{form.messageOnCake}&rdquo;
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-[#EAC3A2] hover:bg-[#F5D3B5] text-[#2B140A] font-bold text-sm py-3.5 rounded-full transition-colors cursor-pointer"
              >
                Submit for Official Quotation <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-[#C8A288] mt-3">
                No payment required now · Confirm once you receive your official quote.
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
