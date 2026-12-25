import React, { useEffect, useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useBakery } from '../store/BakeryContext'
import { CATEGORIES } from '../data/seedData'
import { CatalogueCard } from '../components/ProductCard'

export function CataloguePage({ initialCategory = 'All' }) {
  const { products } = useBakery()
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [onlyAvailable, setOnlyAvailable] = useState(false)

  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory)
  }, [initialCategory])

  const filtered = useMemo(() => {
    let list = [...products]
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory)
    }
    if (onlyAvailable) {
      list = list.filter((p) => p.available)
    }
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      )
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    return list
  }, [products, selectedCategory, query, sortBy, onlyAvailable])

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
      {/* Header */}
      <div className="text-center max-w-[640px] mx-auto mb-9">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C08256]">
          Freshly Baked Every Morning
        </span>
        <h1 className="font-display text-[40px] sm:text-[50px] font-bold text-[#3B1E11] leading-tight mt-1">
          Our Bakery Menu
        </h1>
        <p className="text-[15px] text-[#6B4A3A] mt-2">
          Browse celebration cakes, flaky pastries, artisan sourdough breads, warm cookies &amp;
          house-roasted coffees. Select any item to pick sizes or add customizations.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[26px] p-4 sm:p-5 mb-8 bakery-card-shadow space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#C08256] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cakes, croissants, sourdough, eggless, chocolate..."
              className="w-full pl-11 pr-9 py-3 rounded-full bg-[#FDF1E8] border border-[#E9D1C0] text-sm text-[#3B1E11] placeholder:text-[#9D7C6A] focus:outline-none focus:border-[#C08256]"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9D7C6A] hover:text-[#3B1E11] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C3A2B] whitespace-nowrap cursor-pointer px-3 py-2.5 rounded-full bg-[#FDF1E8] border border-[#E9D1C0]">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="accent-[#3B1E11] w-3.5 h-3.5"
              />
              In stock only
            </label>

            <div className="inline-flex items-center gap-2 bg-[#FDF1E8] border border-[#E9D1C0] rounded-full px-3.5 py-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C08256]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#3B1E11] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {['All', ...CATEGORIES].map((cat) => {
            const active = selectedCategory === cat
            const count =
              cat === 'All'
                ? products.length
                : products.filter((p) => p.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#3B1E11] text-[#FFF6EE] shadow-sm'
                    : 'bg-[#FDF1E8] text-[#5C3A2B] border border-[#EBD5C5] hover:bg-[#F8E0CF]'
                }`}
              >
                {cat} <span className="opacity-70 ml-0.5">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-5 text-xs font-medium text-[#7A5949]">
        <span>
          Showing <strong className="text-[#3B1E11]">{filtered.length}</strong> baked goods
          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
        </span>
        {(query || selectedCategory !== 'All' || onlyAvailable) && (
          <button
            onClick={() => {
              setQuery('')
              setSelectedCategory('All')
              setOnlyAvailable(false)
            }}
            className="underline hover:text-[#3B1E11] cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#FFF8F3] rounded-[28px] border border-[#EED9C8]">
          <h3 className="font-display text-2xl font-bold text-[#3B1E11]">
            No treats found
          </h3>
          <p className="text-sm text-[#7A5949] mt-2">
            Try clearing your search or exploring another bakery category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <CatalogueCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
