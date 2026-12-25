import React, { useMemo, useState } from 'react'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Sparkles,
  Tag,
  Plus,
  Pencil,
  Trash2,
  X,
  RotateCcw,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Eye,
  Upload,
} from 'lucide-react'
import { useBakery } from '../store/BakeryContext'
import {
  CATEGORIES,
  IMAGE_PRESETS,
  ORDER_STATUSES,
  QUOTE_STATUSES,
} from '../data/seedData'

const STATUS_BADGE = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-sky-100 text-sky-800',
  Baking: 'bg-orange-100 text-orange-800',
  Ready: 'bg-indigo-100 text-indigo-800',
  'Out for Delivery': 'bg-purple-100 text-purple-800',
  Delivered: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-red-100 text-red-700',
}

export function AdminDashboard() {
  const {
    products,
    orders,
    customQuotes,
    offers,
    subscribers,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateCustomQuote,
    addOffer,
    updateOffer,
    deleteOffer,
    resetDemoData,
  } = useBakery()

  const [tab, setTab] = useState('overview')
  const [productModal, setProductModal] = useState(null) // null | 'new' | productObj
  const [offerModal, setOfferModal] = useState(null) // null | 'new' | offerObj
  const [selectedQuote, setSelectedQuote] = useState(null)
  const [expandedOrderId, setExpandedOrderId] = useState(null)
  const [orderFilter, setOrderFilter] = useState('All')

  // KPI calculations
  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.total || 0), 0),
    [orders]
  )
  const activeOrdersCount = useMemo(
    () => orders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status)).length,
    [orders]
  )
  const pendingQuotesCount = useMemo(
    () => customQuotes.filter((q) => q.status === 'Pending Quote').length,
    [customQuotes]
  )
  const availableProductsCount = useMemo(
    () => products.filter((p) => p.available).length,
    [products]
  )

  const categoryCounts = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        category: cat,
        count: products.filter((p) => p.category === cat).length,
      })),
    [products]
  )
  const maxCatCount = Math.max(1, ...categoryCounts.map((c) => c.count))

  const filteredOrders =
    orderFilter === 'All' ? orders : orders.filter((o) => o.status === orderFilter)

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package, badge: products.length },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: activeOrdersCount },
    { id: 'quotes', label: 'Custom Quotes', icon: Sparkles, badge: pendingQuotesCount },
    { id: 'offers', label: 'Offers & Discounts', icon: Tag, badge: offers.filter((o) => o.active).length },
  ]

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C08256]">
            Hitchin Bakery Back-Office
          </span>
          <h1 className="font-display text-[34px] sm:text-[40px] font-bold text-[#3B1E11] leading-tight">
            Admin Dashboard
          </h1>
          <p className="text-xs text-[#7A5949] mt-0.5">
            Changes sync live with the customer storefront, cart, checkout &amp; quote tracker.
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm('Reset all demo products, orders, quotes and offers to default?')) {
              resetDemoData()
            }
          }}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DFC4B0] bg-[#FFF8F3] hover:bg-[#F8E0CF] text-xs font-semibold text-[#5C3A2B] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-3 bg-[#FFF8F3] border border-[#EED9C8] rounded-[26px] p-3 bakery-card-shadow flex flex-wrap lg:flex-col gap-1.5">
          {navItems.map(({ id, label, icon: Icon, badge }) => {
            const active = tab === id
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#3B1E11] text-[#FFF6EE] shadow-sm'
                    : 'text-[#5C3A2B] hover:bg-[#F8E0CF]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${active ? 'text-[#EAC3A2]' : 'text-[#C08256]'}`} />
                  {label}
                </span>
                {typeof badge === 'number' && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      active ? 'bg-[#5A3220] text-[#EAC3A2]' : 'bg-[#F8E0CF] text-[#3B1E11]'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            )
          })}

          <div className="hidden lg:block mt-4 p-4 rounded-2xl bg-[#FDF1E8] border border-[#EED9C8] text-xs text-[#6B4A3A]">
            <div className="font-bold text-[#3B1E11] mb-1">Newsletter Audience</div>
            <div className="text-2xl font-display font-bold text-[#C08256]">
              {subscribers.length + 1480}
            </div>
            <div className="text-[11px] mt-0.5">
              +{subscribers.length} new sign-up{subscribers.length === 1 ? '' : 's'} this session
            </div>
          </div>
        </aside>

        {/* Content Panel */}
        <div className="lg:col-span-9 space-y-6">
          {/* ==================== OVERVIEW ==================== */}
          {tab === 'overview' && (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, sub: `${orders.length} orders`, icon: DollarSign },
                  { label: 'Active Orders', value: activeOrdersCount, sub: 'Pending to Out for Delivery', icon: ShoppingBag },
                  { label: 'Pending Quotes', value: pendingQuotesCount, sub: `${customQuotes.length} total custom cakes`, icon: Sparkles },
                  { label: 'Available Treats', value: `${availableProductsCount}/${products.length}`, sub: 'Live in catalogue', icon: CheckCircle2 },
                ].map(({ label, value, sub, icon: Icon }) => (
                  <div
                    key={label}
                    className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[24px] p-5 bakery-card-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8A6554]">
                        {label}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#F8E0CF] text-[#3B1E11] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="font-display text-3xl font-bold text-[#3B1E11]">{value}</div>
                    <div className="text-[11px] text-[#7A5949] mt-1">{sub}</div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-12 gap-5">
                {/* Recent Orders */}
                <div className="md:col-span-7 bg-[#FFF8F3] border border-[#EED9C8] rounded-[26px] p-5 sm:p-6 bakery-card-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-xl font-bold text-[#3B1E11]">Recent Orders</h3>
                    <button
                      onClick={() => setTab('orders')}
                      className="text-xs font-bold text-[#C08256] hover:text-[#3B1E11] cursor-pointer"
                    >
                      Manage all →
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {orders.slice(0, 5).map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between gap-3 bg-white border border-[#F0DCCD] rounded-2xl px-4 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-[#3B1E11] truncate">
                            {o.id} · {o.customer.name}
                          </div>
                          <div className="text-[#8A6554] mt-0.5">
                            {o.fulfillment} · {o.date}
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="font-bold text-[#3B1E11]">
                            ${Number(o.total).toFixed(2)}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                              STATUS_BADGE[o.status] || 'bg-[#F8E0CF] text-[#3B1E11]'
                            }`}
                          >
                            {o.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category Distribution */}
                <div className="md:col-span-5 bg-[#FFF8F3] border border-[#EED9C8] rounded-[26px] p-5 sm:p-6 bakery-card-shadow">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-[#C08256]" />
                    <h3 className="font-display text-xl font-bold text-[#3B1E11]">
                      Menu Breakdown
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {categoryCounts.map(({ category, count }) => (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-[#5C3A2B]">
                          <span>{category}</span>
                          <span>{count} items</span>
                        </div>
                        <div className="h-2.5 bg-[#F2DFD1] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#C08256] rounded-full transition-all"
                            style={{ width: `${(count / maxCatCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ==================== PRODUCTS CRUD ==================== */}
          {tab === 'products' && (
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-5 sm:p-6 bakery-card-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
                    Products Catalogue ({products.length})
                  </h2>
                  <p className="text-xs text-[#7A5949]">
                    Add, edit, remove products, toggle availability and update prices live.
                  </p>
                </div>
                <button
                  onClick={() => setProductModal('new')}
                  className="inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-xs font-semibold px-5 py-2.5 rounded-full cursor-pointer self-start"
                >
                  <Plus className="w-4 h-4" /> Add Product
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[660px]">
                  <thead>
                    <tr className="border-b border-[#EED9C8] text-[11px] uppercase tracking-wider text-[#8A6554]">
                      <th className="py-3 pr-4">Product</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3">Base Price</th>
                      <th className="py-3 px-3">Availability</th>
                      <th className="py-3 px-3">Special</th>
                      <th className="py-3 pl-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E1D5] text-sm">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FDF1E8]/60">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-11 h-11 rounded-xl object-cover bg-[#F8E0CF] shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-[#3B1E11] truncate max-w-[210px]">
                                {p.name}
                              </div>
                              <div className="text-[11px] text-[#8A6554]">
                                {p.sizes?.length || 1} size options
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-xs font-semibold text-[#5C3A2B]">
                          {p.category}
                        </td>
                        <td className="py-3 px-3 font-bold text-[#3B1E11]">
                          ${Number(p.price).toFixed(2)}
                        </td>
                        <td className="py-3 px-3">
                          <button
                            onClick={() => updateProduct(p.id, { available: !p.available })}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                              p.available
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-red-100 text-red-700 hover:bg-red-200'
                            }`}
                          >
                            {p.available ? 'In Stock' : 'Sold Out'}
                          </button>
                        </td>
                        <td className="py-3 px-3">
                          <button
                            onClick={() => updateProduct(p.id, { isSpecial: !p.isSpecial })}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                              p.isSpecial
                                ? 'bg-[#EAC3A2] text-[#3B1E11]'
                                : 'bg-[#F3E6DC] text-[#8A6554]'
                            }`}
                          >
                            {p.isSpecial ? '★ Special' : 'Standard'}
                          </button>
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => setProductModal(p)}
                              className="w-8 h-8 rounded-full hover:bg-[#F8E0CF] text-[#3B1E11] inline-flex items-center justify-center cursor-pointer"
                              title="Edit product"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Remove "${p.name}" from catalogue?`)) {
                                  deleteProduct(p.id)
                                }
                              }}
                              className="w-8 h-8 rounded-full hover:bg-red-100 text-red-600 inline-flex items-center justify-center cursor-pointer"
                              title="Delete product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== ORDERS ==================== */}
          {tab === 'orders' && (
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-5 sm:p-6 bakery-card-shadow space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
                    Customer Orders ({filteredOrders.length})
                  </h2>
                  <p className="text-xs text-[#7A5949]">
                    Inspect items, customizations &amp; update order status live.
                  </p>
                </div>
                <select
                  value={orderFilter}
                  onChange={(e) => setOrderFilter(e.target.value)}
                  className="px-4 py-2 rounded-full bg-white border border-[#E7CFC0] text-xs font-semibold text-[#3B1E11] cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                {filteredOrders.map((order) => {
                  const open = expandedOrderId === order.id
                  return (
                    <div
                      key={order.id}
                      className="bg-white border border-[#EED9C8] rounded-2xl p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-xs font-bold bg-[#F8E0CF] text-[#3B1E11] px-2.5 py-1 rounded-full">
                              {order.id}
                            </span>
                            <span className="text-sm font-bold text-[#3B1E11]">
                              {order.customer.name}
                            </span>
                            <span className="text-xs text-[#8A6554]">{order.customer.phone}</span>
                          </div>
                          <div className="text-xs text-[#6B4A3A] mt-1">
                            <strong>{order.fulfillment}</strong> · {order.date} · {order.timeSlot} ·{' '}
                            {order.items.length} item{order.items.length === 1 ? '' : 's'}
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                          <span className="font-bold text-base text-[#3B1E11]">
                            ${Number(order.total).toFixed(2)}
                          </span>
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold border-0 cursor-pointer focus:outline-none ${
                              STATUS_BADGE[order.status] || 'bg-[#F8E0CF] text-[#3B1E11]'
                            }`}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => setExpandedOrderId(open ? null : order.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E7CFC0] text-xs font-semibold text-[#5C3A2B] hover:bg-[#FDF1E8] cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" /> {open ? 'Hide' : 'Details'}
                          </button>
                        </div>
                      </div>

                      {open && (
                        <div className="pt-3 border-t border-[#F0DCCD] grid sm:grid-cols-2 gap-4 text-xs text-[#5C3A2B]">
                          <div className="space-y-1.5">
                            <div className="font-bold uppercase tracking-wider text-[#C08256]">
                              Ordered Items
                            </div>
                            {order.items.map((item, i) => (
                              <div key={i} className="flex justify-between">
                                <span>
                                  <strong>{item.quantity}×</strong> {item.name} ({item.size})
                                  {item.customization && (
                                    <span className="block text-[#C08256]">{item.customization}</span>
                                  )}
                                </span>
                                <span className="font-bold">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-1">
                            <div className="font-bold uppercase tracking-wider text-[#C08256]">
                              Delivery &amp; Payment
                            </div>
                            <div>
                              <strong>Address:</strong> {order.address}
                            </div>
                            <div>
                              <strong>Payment:</strong> {order.paymentMethod}
                            </div>
                            {order.promoCode && (
                              <div>
                                <strong>Promo Applied:</strong> {order.promoCode} (−$
                                {Number(order.discount).toFixed(2)})
                              </div>
                            )}
                            {order.notes && (
                              <div>
                                <strong>Notes:</strong> {order.notes}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ==================== CUSTOM QUOTES ==================== */}
          {tab === 'quotes' && (
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-5 sm:p-6 bakery-card-shadow space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
                  Custom Cake Quotes ({customQuotes.length})
                </h2>
                <p className="text-xs text-[#7A5949]">
                  Review reference photos, send official bakery quotations &amp; track progress.
                </p>
              </div>

              <div className="space-y-4">
                {customQuotes.map((q) => (
                  <div
                    key={q.id}
                    className="bg-white border border-[#EED9C8] rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold bg-[#F8E0CF] text-[#3B1E11] px-2.5 py-1 rounded-full">
                            {q.id}
                          </span>
                          <span className="text-xs font-bold text-[#C08256]">{q.status}</span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#3B1E11] mt-1.5">
                          {q.customerName} — {q.flavour}
                        </h3>
                        <p className="text-xs text-[#7A5949]">
                          {q.size} · {q.frostingStyle} · {q.dietary} · Event: <strong>{q.eventDate}</strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-[10px] uppercase tracking-wider text-[#8A6554]">
                            {q.quotedPrice != null ? 'Quoted Price' : 'Estimate'}
                          </div>
                          <div className="text-xl font-bold text-[#3B1E11]">
                            ${Number(q.quotedPrice ?? q.estimatedPrice).toFixed(2)}
                          </div>
                        </div>
                        <button
                          onClick={() => setSelectedQuote(q)}
                          className="bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-xs font-semibold px-4 py-2 rounded-full cursor-pointer"
                        >
                          Send / Edit Quote
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-[#5C3A2B] pt-2 border-t border-[#F2E1D5]">
                      {q.messageOnCake && (
                        <div>
                          <strong>Message:</strong> &ldquo;{q.messageOnCake}&rdquo;
                        </div>
                      )}
                      <div>
                        <strong>Phone:</strong> {q.customerPhone}
                      </div>
                      {q.requirements && (
                        <div className="w-full text-[#7A5949]">{q.requirements}</div>
                      )}
                      {q.referenceImages?.length > 0 && (
                        <div className="w-full flex gap-2 pt-1">
                          {q.referenceImages.map((src, i) => (
                            <img
                              key={i}
                              src={src}
                              alt={`Ref ${i + 1}`}
                              className="w-16 h-16 rounded-xl object-cover border border-[#EBD5C5]"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== OFFERS & DISCOUNTS ==================== */}
          {tab === 'offers' && (
            <div className="bg-[#FFF8F3] border border-[#EED9C8] rounded-[28px] p-5 sm:p-6 bakery-card-shadow space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#3B1E11]">
                    Offers &amp; Discounts ({offers.length})
                  </h2>
                  <p className="text-xs text-[#7A5949]">
                    Active promo codes work instantly inside the customer Cart &amp; Checkout.
                  </p>
                </div>
                <button
                  onClick={() => setOfferModal('new')}
                  className="inline-flex items-center gap-2 bg-[#3B1E11] hover:bg-[#2B140A] text-[#FFF6EE] text-xs font-semibold px-5 py-2.5 rounded-full cursor-pointer self-start"
                >
                  <Plus className="w-4 h-4" /> Create Offer
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className={`rounded-2xl p-5 border transition-colors ${
                      offer.active
                        ? 'bg-white border-[#E5CBB7]'
                        : 'bg-[#F5EBE3] border-[#E5D6C9] opacity-75'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block font-mono text-xs font-bold bg-[#3B1E11] text-[#EAC3A2] px-3 py-1 rounded-full">
                          {offer.code}
                        </span>
                        <h3 className="font-bold text-[#3B1E11] mt-2">{offer.title}</h3>
                      </div>
                      <button
                        onClick={() => updateOffer(offer.id, { active: !offer.active })}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                          offer.active
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-200 text-stone-600'
                        }`}
                      >
                        {offer.active ? 'Active' : 'Paused'}
                      </button>
                    </div>
                    <p className="text-xs text-[#6B4A3A] mt-1.5">{offer.description}</p>
                    <div className="text-[11px] font-semibold text-[#8A6554] mt-3 flex flex-wrap gap-x-3">
                      <span>
                        Value: {offer.type === 'percent' ? `${offer.value}% OFF` : `$${offer.value} OFF`}
                      </span>
                      <span>Min order: ${offer.minOrder || 0}</span>
                      {offer.expiryDate && <span>Exp: {offer.expiryDate}</span>}
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F2E1D5] flex justify-end gap-2">
                      <button
                        onClick={() => setOfferModal(offer)}
                        className="px-3 py-1.5 rounded-full border border-[#DFC4B0] text-xs font-semibold text-[#3B1E11] hover:bg-[#F8E0CF] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteOffer(offer.id)}
                        className="px-3 py-1.5 rounded-full border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      {productModal && (
        <ProductEditorModal
          product={productModal === 'new' ? null : productModal}
          onClose={() => setProductModal(null)}
          onSave={(data) => {
            if (productModal === 'new') addProduct(data)
            else updateProduct(productModal.id, data)
            setProductModal(null)
          }}
        />
      )}

      {/* Offer Add/Edit Modal */}
      {offerModal && (
        <OfferEditorModal
          offer={offerModal === 'new' ? null : offerModal}
          onClose={() => setOfferModal(null)}
          onSave={(data) => {
            if (offerModal === 'new') addOffer(data)
            else updateOffer(offerModal.id, data)
            setOfferModal(null)
          }}
        />
      )}

      {/* Quote Response Modal */}
      {selectedQuote && (
        <QuoteEditorModal
          quote={selectedQuote}
          onClose={() => setSelectedQuote(null)}
          onSave={(updates) => {
            updateCustomQuote(selectedQuote.id, updates)
            setSelectedQuote(null)
          }}
        />
      )}
    </div>
  )
}

function ProductEditorModal({ product, onClose, onSave }) {
  const [form, setForm] = useState({
    name: product?.name || '',
    category: product?.category || 'Cakes',
    description: product?.description || '',
    price: product?.price ?? 6.5,
    image: product?.image || IMAGE_PRESETS[0].url,
    available: product?.available ?? true,
    isSpecial: product?.isSpecial ?? false,
    tagsText: product?.tags?.join(', ') || 'Fresh Daily',
    sizes: product?.sizes?.length
      ? product.sizes.map((s) => ({ ...s }))
      : [{ label: 'Standard', price: product?.price ?? 6.5 }],
  })

  const handleUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }))
    reader.readAsDataURL(file)
  }

  const updateSize = (idx, field, val) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.map((s, i) => (i === idx ? { ...s, [field]: val } : s)),
    }))
  }

  const submit = (e) => {
    e.preventDefault()
    const basePrice = Number(form.price) || 0
    onSave({
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      price: basePrice,
      image: form.image,
      available: form.available,
      isSpecial: form.isSpecial,
      tags: form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      sizes: form.sizes
        .filter((s) => s.label.trim())
        .map((s) => ({ label: s.label.trim(), price: Number(s.price) || basePrice })),
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#2B140A]/55 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#FFF8F3] rounded-[28px] border border-[#EBD5C5] p-6 sm:p-7 space-y-4 animate-modal-in"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold text-[#3B1E11]">
            {product ? 'Edit Product' : 'Add New Product'}
          </h3>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#F8E0CF] flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Name *</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Description *</label>
          <textarea
            required
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Base Price ($) *</label>
            <input
              required
              type="number"
              step="0.25"
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Tags (comma separated)</label>
            <input
              value={form.tagsText}
              onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm"
            />
          </div>
        </div>

        {/* Image selector */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#5C3A2B]">Product Photo</label>
          <div className="flex items-center gap-3">
            <img src={form.image} alt="preview" className="w-16 h-16 rounded-xl object-cover bg-[#F8E0CF] border border-[#EBD5C5]" />
            <div className="flex-1 space-y-2">
              <select
                value={IMAGE_PRESETS.some((p) => p.url === form.image) ? form.image : ''}
                onChange={(e) => e.target.value && setForm({ ...form, image: e.target.value })}
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#E7CFC0] text-xs"
              >
                <option value="">Choose bakery studio preset...</option>
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C08256] cursor-pointer hover:underline">
                <Upload className="w-3.5 h-3.5" /> Or upload custom photo
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload(e.target.files?.[0])} />
              </label>
            </div>
          </div>
        </div>

        {/* Sizes editor */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-[#5C3A2B]">Sizes &amp; Prices</label>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, sizes: [...f.sizes, { label: '', price: f.price }] }))}
              className="text-xs font-bold text-[#C08256] hover:underline cursor-pointer"
            >
              + Add size
            </button>
          </div>
          {form.sizes.map((sz, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                placeholder="e.g. 1 kg Whole"
                value={sz.label}
                onChange={(e) => updateSize(idx, 'label', e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#E7CFC0] text-xs"
              />
              <input
                type="number"
                step="0.25"
                value={sz.price}
                onChange={(e) => updateSize(idx, 'price', e.target.value)}
                className="w-24 px-3 py-1.5 rounded-xl bg-white border border-[#E7CFC0] text-xs"
              />
              {form.sizes.length > 1 && (
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, sizes: f.sizes.filter((_, i) => i !== idx) }))}
                  className="text-red-500 px-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 pt-1 text-xs font-semibold text-[#5C3A2B]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="accent-[#3B1E11]" />
            In Stock
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isSpecial} onChange={(e) => setForm({ ...form, isSpecial: e.target.checked })} className="accent-[#3B1E11]" />
            Feature in Our Specials
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#EED9C8]">
          <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-full border border-[#DFC4B0] text-xs font-semibold cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="px-6 py-2.5 rounded-full bg-[#3B1E11] text-[#FFF6EE] text-xs font-semibold cursor-pointer">
            {product ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </form>
    </div>
  )
}

function OfferEditorModal({ offer, onClose, onSave }) {
  const [form, setForm] = useState({
    code: offer?.code || '',
    title: offer?.title || '',
    description: offer?.description || '',
    type: offer?.type || 'percent',
    value: offer?.value ?? 10,
    minOrder: offer?.minOrder ?? 0,
    expiryDate: offer?.expiryDate || '2027-06-30',
    active: offer?.active ?? true,
  })

  return (
    <div className="fixed inset-0 z-50 bg-[#2B140A]/55 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSave({
            ...form,
            code: form.code.trim().toUpperCase(),
            value: Number(form.value) || 0,
            minOrder: Number(form.minOrder) || 0,
          })
        }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[480px] bg-[#FFF8F3] rounded-[28px] border border-[#EBD5C5] p-6 sm:p-7 space-y-4 animate-modal-in"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold text-[#3B1E11]">
            {offer ? 'Edit Offer' : 'Create Promo Offer'}
          </h3>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#F8E0CF] flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Promo Code *</label>
            <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="HOLIDAY20" className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm uppercase" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Type</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm">
              <option value="percent">Percentage (%)</option>
              <option value="fixed">Fixed Amount ($)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Title *</label>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="20% Off Holiday Boxes" className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Description</label>
          <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Value *</label>
            <input required type="number" min="1" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Min Order ($)</label>
            <input type="number" min="0" value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Expiry</label>
            <input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-xs" />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C3A2B] cursor-pointer">
          <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-[#3B1E11]" />
          Offer is active immediately
        </label>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#EED9C8]">
          <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-full border border-[#DFC4B0] text-xs font-semibold cursor-pointer">Cancel</button>
          <button type="submit" className="px-6 py-2.5 rounded-full bg-[#3B1E11] text-[#FFF6EE] text-xs font-semibold cursor-pointer">Save Offer</button>
        </div>
      </form>
    </div>
  )
}

function QuoteEditorModal({ quote, onClose, onSave }) {
  const [quotedPrice, setQuotedPrice] = useState(quote.quotedPrice ?? quote.estimatedPrice)
  const [status, setStatus] = useState(quote.status === 'Pending Quote' ? 'Quote Sent' : quote.status)
  const [bakerNotes, setBakerNotes] = useState(quote.bakerNotes || '')

  return (
    <div className="fixed inset-0 z-50 bg-[#2B140A]/55 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSave({ quotedPrice: Number(quotedPrice), status, bakerNotes: bakerNotes.trim() })
        }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[500px] bg-[#FFF8F3] rounded-[28px] border border-[#EBD5C5] p-6 sm:p-7 space-y-4 animate-modal-in"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold text-[#3B1E11]">Quote {quote.id}</h3>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#F8E0CF] flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#FDF1E8] rounded-2xl p-4 text-xs text-[#5C3A2B] space-y-1">
          <div><strong>Customer:</strong> {quote.customerName} ({quote.customerPhone})</div>
          <div><strong>Cake:</strong> {quote.flavour} · {quote.size} · {quote.frostingStyle}</div>
          <div><strong>Event:</strong> {quote.eventType} on {quote.eventDate} ({quote.fulfillment})</div>
          <div><strong>Customer Estimate:</strong> ${Number(quote.estimatedPrice).toFixed(2)}</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Official Quote ($)</label>
            <input required type="number" step="0.5" min="1" value={quotedPrice} onChange={(e) => setQuotedPrice(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm font-bold" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7CFC0] text-sm">
              {QUOTE_STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#5C3A2B] mb-1">Baker Notes for Customer</label>
          <textarea
            rows={3}
            value={bakerNotes}
            onChange={(e) => setBakerNotes(e.target.value)}
            placeholder="Share design confirmations, complimentary cake board details, or pickup notes..."
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7CFC0] text-sm"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#EED9C8]">
          <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-full border border-[#DFC4B0] text-xs font-semibold cursor-pointer">Cancel</button>
          <button type="submit" className="px-6 py-2.5 rounded-full bg-[#3B1E11] text-[#FFF6EE] text-xs font-semibold cursor-pointer">Send Quotation</button>
        </div>
      </form>
    </div>
  )
}
