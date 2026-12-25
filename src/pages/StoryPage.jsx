import React from 'react'
import { Award, Heart, Wheat, Clock, ArrowRight, Sparkles } from 'lucide-react'
import { BAKERY_INFO } from '../data/seedData'

export function StoryPage({ navigate }) {
  const milestones = [
    {
      year: '1985',
      title: 'The First Oven Opens',
      text: 'Hitchin Bakery opened its doors on Bakery Lane with one stone-hearth oven, two family recipes, and the aroma of butter croissants drifting down the street.',
    },
    {
      year: '1998',
      title: 'Custom Celebration Cakes',
      text: 'Neighborhood birthdays turned into milestone weddings as our pâtisserie studio introduced bespoke tiered cakes and hand-piped floral designs.',
    },
    {
      year: '2014',
      title: 'Artisan Sourdough & Roastery',
      text: 'We started our 28-hour naturally fermented sourdough culture and partnered with small-estate coffee roasters for our signature café pairings.',
    },
    {
      year: 'Today',
      title: '100K+ Happy Customers',
      text: 'Still family-run, still baking from scratch every morning — now bringing warm croissants, celebration cakes and bespoke quotes straight to your doorstep.',
    },
  ]

  const gallery = [
    { src: '/images/bakery-interior.jpg', caption: 'Our sunlit café & pastry bar' },
    { src: '/images/cake-red-velvet.jpg', caption: 'Signature Red Velvet Cake' },
    { src: '/images/hero-showcase.jpg', caption: 'Daily patisserie favourites' },
    { src: '/images/pastry-croissant.jpg', caption: 'Golden French croissants' },
  ]

  return (
    <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-16">
      {/* Intro Hero */}
      <section className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C08256]">
            Our Heritage · Since 1985
          </span>
          <h1 className="font-display text-[40px] sm:text-[52px] font-bold text-[#3B1E11] leading-[1.08]">
            Baking warm memories for over four decades
          </h1>
          <p className="text-[15px] text-[#6B4A3A] leading-relaxed">
            Every morning at 4:30 AM, the lights flicker on at {BAKERY_INFO.address}. We cream real
            cultured butter, fold 70% Belgian cocoa ganache, and proof every loaf slowly so each
            bite feels like home.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('catalogue')}
              className="inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-sm font-semibold px-7 py-3 rounded-full cursor-pointer"
            >
              Explore Our Menu <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('custom-cake')}
              className="inline-flex items-center gap-2 border border-[#3B1E11] text-[#3B1E11] hover:bg-[#F8E0CF] text-sm font-semibold px-6 py-3 rounded-full cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C08256]" /> Custom Cake Studio
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="arch-story-img overflow-hidden border border-[#EBD5C5] bakery-soft-shadow bg-[#F8E0CF]">
            <img
              src="/images/bakery-interior.jpg"
              alt="Inside Hitchin Bakery"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: Wheat, title: 'Stone-Milled Flour', text: 'Zero shortcuts, zero artificial premixes — honest flour, farm eggs & cultured butter.' },
          { icon: Clock, title: 'Slow Fermentation', text: 'Our croissant dough laminates for 72 hours and sourdough rests for 28 hours.' },
          { icon: Heart, title: 'Eggless & Inclusive', text: 'Every signature cake is available 100% eggless without compromising plush crumb.' },
          { icon: Award, title: 'Crafted to Order', text: 'Celebration cakes are frosted fresh on the morning of your special event.' },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[24px] p-6 bakery-card-shadow"
          >
            <div className="w-11 h-11 rounded-full bg-[#F8E0CF] text-[#3B1E11] flex items-center justify-center mb-4">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#3B1E11]">{title}</h3>
            <p className="text-sm text-[#6B4A3A] mt-2 leading-relaxed">{text}</p>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="bg-gradient-to-br from-[#FFF7F1] to-[#FAE8DB] border border-[#EED7C7] rounded-[34px] p-7 sm:p-11 bakery-soft-shadow">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1E11] text-center mb-9">
          Four Decades of Sweetness
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((m) => (
            <div key={m.year} className="bg-white/80 rounded-2xl p-5 border border-[#EED9C8]">
              <span className="font-display text-2xl font-bold text-[#C08256]">{m.year}</span>
              <h3 className="font-bold text-[#3B1E11] mt-1.5">{m.title}</h3>
              <p className="text-xs text-[#6B4A3A] mt-2 leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section>
        <div className="text-center mb-7">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C08256]">
            From Our Counter
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1E11] mt-1">
            Inside Hitchin Bakery
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gallery.map((item) => (
            <div key={item.caption} className="bg-[#FFF8F3] rounded-[24px] p-2.5 border border-[#EED9C8] bakery-card-shadow">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full aspect-square object-cover rounded-[18px] bg-[#F8E0CF]"
              />
              <p className="text-xs font-semibold text-[#5C3A2B] text-center py-2.5">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
