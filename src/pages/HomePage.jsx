import React, { useRef, useState, useMemo } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  Heart,
  Star,
  Sparkles,
  Tag,
} from 'lucide-react'
import { useBakery } from '../store/BakeryContext'
import { CATEGORIES } from '../data/seedData'
import { SpecialCard } from '../components/ProductCard'
import { Sparkle } from '../components/Logo'

export function HomePage({ navigate }) {
  const { products, addToCart, setActiveProductModal, offers } = useBakery()
  const specialsRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('Cakes')
  const [spotlightId, setSpotlightId] = useState(null)

  const specials = useMemo(() => {
    const flagged = products.filter((p) => p.isSpecial)
    return flagged.length >= 5 ? flagged : products.slice(0, 6)
  }, [products])

  const categoryItems = useMemo(
    () => products.filter((p) => p.category === activeCategory),
    [products, activeCategory]
  )

  const spotlightProduct = useMemo(() => {
    if (spotlightId) {
      const found = categoryItems.find((p) => p.id === spotlightId)
      if (found) return found
    }
    return categoryItems.find((p) => p.featuredInMenu) || categoryItems[0] || products[0]
  }, [categoryItems, spotlightId, products])

  const siblingItems = useMemo(() => {
    if (!spotlightProduct) return []
    const others = categoryItems.filter((p) => p.id !== spotlightProduct.id)
    if (others.length >= 3) return others.slice(0, 3)
    // Pad gently from other categories if user deletes items in admin
    const extra = products.filter(
      (p) => p.id !== spotlightProduct.id && !others.some((o) => o.id === p.id)
    )
    return [...others, ...extra].slice(0, 3)
  }, [categoryItems, spotlightProduct, products])

  const scrollSpecials = (dir) => {
    if (!specialsRef.current) return
    specialsRef.current.scrollBy({ left: dir * 260, behavior: 'smooth' })
  }

  const cycleSpotlight = (dir) => {
    if (categoryItems.length <= 1) return
    const idx = categoryItems.findIndex((p) => p.id === spotlightProduct?.id)
    const nextIdx = (idx + dir + categoryItems.length) % categoryItems.length
    setSpotlightId(categoryItems[nextIdx].id)
  }

  const activePromo = offers.find((o) => o.active)

  return (
    <div className="overflow-x-clip">
      {/* Subtle Active Offer Strip if Admin has an active promo */}
      {activePromo && (
        <div className="bg-[#3B1E11] text-[#F9E8D9] text-xs py-2 px-4 text-center flex items-center justify-center gap-2 flex-wrap">
          <Tag className="w-3.5 h-3.5 text-[#EAC3A2]" />
          <span>
            <strong>{activePromo.title}</strong> — Use code{' '}
            <button
              onClick={() => navigate('catalogue')}
              className="underline font-bold text-[#EAC3A2] hover:text-white cursor-pointer"
            >
              {activePromo.code}
            </button>{' '}
            at checkout
          </span>
        </div>
      )}

      {/* ==================== HERO SECTION (Exact Template Match) ==================== */}
      <section className="relative bg-gradient-to-b from-[#FDF1E8] via-[#FCEEE4] to-[#FBF0E7] pt-8 sm:pt-12 pb-14 sm:pb-16 overflow-hidden">
        {/* Soft background arch aura behind hero visual */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none">
          <div className="absolute right-[14%] top-8 w-[420px] h-[420px] rounded-t-full bg-[#F7DEC9]/65" />
          <div className="absolute -right-24 bottom-0 w-[580px] h-[190px] rounded-[100%] bg-[#F5D6BE]/55 blur-[2px]" />
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="inline-block text-[12px] font-bold tracking-[0.22em] uppercase text-[#C08256] mb-3">
              SWEETNESS IN EVERY BITE
            </span>

            <h1 className="font-display text-[48px] sm:text-[62px] xl:text-[72px] font-bold text-[#3B1E11] leading-[1.03] tracking-[-0.01em]">
              Baked
              <br />
              with Love
            </h1>

            <p className="mt-5 text-[15px] sm:text-[16px] text-[#6B4A3A] leading-relaxed max-w-[380px] mx-auto lg:mx-0">
              A delightful range of cakes, pastries and more, crafted to make your moments sweeter.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => navigate('catalogue')}
                className="inline-flex items-center gap-2.5 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-[14px] font-semibold px-7 py-3.5 rounded-full shadow-[0_12px_28px_-10px_rgba(59,30,17,0.55)] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Our Menu <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('custom-cake')}
                className="inline-flex items-center gap-2 border border-[#DFC2AC] bg-[#FFF7F1]/70 hover:bg-[#F8E0CF] text-[#3B1E11] text-[14px] font-semibold px-6 py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C08256]" />
                Custom Cake
              </button>
            </div>
          </div>

          {/* Right Podium Hero Showcase */}
          <div className="lg:col-span-7 relative">
            <Sparkle className="w-5 h-5 text-[#B5774B] absolute left-4 top-6 animate-twinkle hidden sm:block" />
            <Sparkle className="w-6 h-6 text-[#3B1E11] absolute right-6 bottom-12 animate-twinkle hidden sm:block" />

            <div className="relative rounded-[36px] sm:rounded-[48px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(68,34,18,0.28)] border border-[#F2DACA] bg-[#F8E4D5]">
              <img
                src="/images/hero-showcase.jpg"
                alt="Hitchin Bakery chocolate truffle cake, vanilla cupcake and flaky croissant on cream pedestals"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== OUR SPECIALS (Exact 5-Card Arch Row) ==================== */}
      <section id="specials" className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#3B1E11] leading-tight">
              Our Specials
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#7A5949] mt-1">
              Handpicked favourites, loved by everyone.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              onClick={() => scrollSpecials(-1)}
              className="w-10 h-10 rounded-full border border-[#DFC4B0] bg-[#FFF8F3] hover:bg-[#3B1E11] hover:text-[#FFF6EE] hover:border-[#3B1E11] text-[#3B1E11] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll specials left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollSpecials(1)}
              className="w-10 h-10 rounded-full border border-[#DFC4B0] bg-[#FFF8F3] hover:bg-[#3B1E11] hover:text-[#FFF6EE] hover:border-[#3B1E11] text-[#3B1E11] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll specials right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={specialsRef}
          className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[44%] md:auto-cols-[30%] lg:auto-cols-[18.8%] gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-2 snap-x"
        >
          {specials.map((product) => (
            <div key={product.id} className="snap-start">
              <SpecialCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* ==================== OUR MENU (Exact Spotlight Panel + Tabs) ==================== */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div className="shrink-0">
            <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#3B1E11] leading-tight">
              Our Menu
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#7A5949] mt-1">
              Find your favourite treat.
            </p>
          </div>

          <div className="hidden lg:block flex-1 h-px bg-[#EBD3C2] mb-3 mx-4" />

          {/* Category Pill Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat)
                    setSpotlightId(null)
                  }}
                  className={`px-5 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#3B1E11] text-[#FFF6EE] shadow-sm'
                      : 'bg-[#FFF8F3] text-[#5C3A2B] border border-[#EED9C8] hover:bg-[#F8E0CF] hover:text-[#3B1E11]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Rounded Spotlight Showcase Box */}
        {spotlightProduct && (
          <div className="relative bg-gradient-to-br from-[#FFF7F1] to-[#FAE8DB] border border-[#EED7C7] rounded-[30px] p-6 sm:p-9 bakery-soft-shadow">
            {/* Left / Right carousel arrows floating on edge */}
            <button
              onClick={() => cycleSpotlight(-1)}
              className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF8F3] border border-[#E8D0BE] shadow-md hover:bg-[#3B1E11] hover:text-white text-[#3B1E11] items-center justify-center transition-colors cursor-pointer z-10"
              aria-label="Previous item"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => cycleSpotlight(1)}
              className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF8F3] border border-[#E8D0BE] shadow-md hover:bg-[#3B1E11] hover:text-white text-[#3B1E11] items-center justify-center transition-colors cursor-pointer z-10"
              aria-label="Next item"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Spotlight text */}
              <div className="lg:col-span-3 text-center lg:text-left relative">
                <Sparkle className="w-4 h-4 text-[#D99B6B] hidden lg:block absolute -top-2 right-0 animate-twinkle" />
                <h3 className="font-display text-[32px] sm:text-[36px] font-bold text-[#3B1E11] leading-[1.1]">
                  {spotlightProduct.name}
                </h3>
                <p className="text-[14px] text-[#6B4A3A] mt-3 leading-relaxed">
                  {spotlightProduct.description}
                </p>
                <div className="text-[22px] font-bold text-[#3B1E11] mt-4">
                  ${Number(spotlightProduct.price).toFixed(2)}
                </div>
                <div className="mt-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start gap-2.5 justify-center lg:justify-start">
                  <button
                    onClick={() => addToCart(spotlightProduct)}
                    disabled={!spotlightProduct.available}
                    className="inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] disabled:opacity-40 text-[#FFF6EE] text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    Add to Cart <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setActiveProductModal(spotlightProduct)}
                    className="text-xs font-semibold text-[#6C4736] hover:text-[#3B1E11] underline underline-offset-4 px-2 py-2 cursor-pointer"
                  >
                    Choose size
                  </button>
                </div>
              </div>

              {/* Spotlight main image */}
              <div className="lg:col-span-4 flex justify-center">
                <button
                  onClick={() => setActiveProductModal(spotlightProduct)}
                  className="group relative w-full max-w-[310px] aspect-square rounded-[32px] overflow-hidden bg-[#FCEEE4] shadow-[0_18px_38px_-16px_rgba(68,34,18,0.28)] cursor-pointer border-4 border-[#FFF9F4]"
                >
                  <img
                    src={spotlightProduct.image}
                    alt={spotlightProduct.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </div>

              {/* 3 Sibling mini cards */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {siblingItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.category === activeCategory) {
                        setSpotlightId(item.id)
                      } else {
                        setActiveProductModal(item)
                      }
                    }}
                    className="group bg-[#FDF1E8]/85 hover:bg-white rounded-[20px] p-3 border border-[#EED9C8] text-center transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer flex flex-col items-center"
                  >
                    <div className="w-full aspect-square rounded-[16px] overflow-hidden bg-[#F8E0CF] mb-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="text-[13px] font-bold text-[#3B1E11] leading-snug line-clamp-2 min-h-[34px] flex items-center justify-center">
                      {item.name}
                    </h4>
                    <span className="text-[13px] font-bold text-[#6C4736] mt-1">
                      ${Number(item.price).toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-6">
          <button
            onClick={() => navigate('catalogue', { category: activeCategory })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C3A2B] hover:text-[#3B1E11] border-b border-[#C08256] pb-0.5 cursor-pointer"
          >
            View full {activeCategory.toLowerCase()} &amp; complete menu
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ==================== OUR STORY (Exact Split Arch Interior + Highlights) ==================== */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-12">
        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Arched Bakery Interior Photo */}
          <div className="lg:col-span-5">
            <div className="h-full arch-story-img overflow-hidden border border-[#EBD5C5] bakery-soft-shadow min-h-[280px] bg-[#F8E0CF]">
              <img
                src="/images/bakery-interior.jpg"
                alt="Warm sunlit interior of Hitchin Bakery"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Story Panel with 3 Highlights */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#FAF0E8] to-[#F7E3D4] border border-[#EED9C8] rounded-[32px] p-7 sm:p-10 bakery-soft-shadow grid sm:grid-cols-12 gap-8 items-center">
            <div className="sm:col-span-7">
              <div className="flex items-center gap-4 mb-3">
                <h2 className="font-display text-[32px] sm:text-[36px] font-bold text-[#3B1E11] leading-none">
                  Our Story
                </h2>
                <div className="hidden sm:block flex-1 h-px bg-[#DFC3AD]" />
              </div>
              <p className="text-[15px] text-[#6B4A3A] leading-relaxed mt-3">
                Since 1985, Hitchin Bakery has been spreading happiness through freshly baked
                treats, warm coffee and sweet moments crafted in small daily batches.
              </p>
              <button
                onClick={() => navigate('story')}
                className="mt-6 inline-flex items-center gap-2 border border-[#3B1E11] text-[#3B1E11] hover:bg-[#3B1E11] hover:text-[#FFF6EE] text-xs font-semibold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Know More <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 3 stacked milestone stats */}
            <div className="sm:col-span-5 sm:border-l sm:border-[#E5CBB7] sm:pl-7 space-y-5">
              {[
                { icon: Cake, title: '40+ Years', sub: 'of Baking Bliss' },
                { icon: Heart, title: '100K+ Happy', sub: 'Customers' },
                { icon: Star, title: 'Premium Quality', sub: 'Always' },
              ].map(({ icon: Icon, title, sub }) => (
                <div key={title} className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#FFF7F1] border border-[#EBD5C5] flex items-center justify-center text-[#8B5334] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#3B1E11] leading-tight">{title}</div>
                    <div className="text-[12px] text-[#7A5949]">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BESPOKE CAKE PROMO BAND ==================== */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-4 pb-6">
        <div className="rounded-[32px] bg-[#FFF8F3] border border-[#EED9C8] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 bakery-card-shadow">
          <div className="flex items-center gap-5">
            <img
              src="/images/cake-red-velvet.jpg"
              alt="Custom celebration cake"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover bg-[#F8E0CF] shrink-0 border-2 border-[#F8E0CF]"
            />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C08256]">
                Bespoke Celebrations
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#3B1E11] mt-0.5">
                Design Your Dream Custom Cake
              </h3>
              <p className="text-sm text-[#6B4A3A] mt-1 max-w-[520px]">
                Pick flavours, sizes &amp; tiers, upload inspiration photos, add your personalized
                message and receive an instant estimated quotation from our head pâtissier.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('custom-cake')}
            className="shrink-0 inline-flex items-center gap-2 bg-[#C08256] hover:bg-[#3B1E11] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-colors cursor-pointer shadow-sm"
          >
            Request Custom Quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  )
}
