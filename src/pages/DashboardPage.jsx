import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PRODUCTS = [
  {
    id: 'ubm-single',
    name: 'Universal Booking Mask',
    variant: 'Single',
    description:
      'A fully configurable booking widget for individual travellers. Embed directly into any website or CMS with a single script tag.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    color: 'from-blue-500 to-indigo-600',
    shadow: 'shadow-blue-500/20',
    badge: 'Active',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
    tags: ['Booking', 'Widget', 'Single'],
  },
  {
    id: 'ubm-group',
    name: 'Universal Booking Mask',
    variant: 'Group',
    description:
      'Handle group travel requests with ease. Supports multi-room, multi-passenger bookings with custom group pricing rules.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'from-violet-500 to-purple-600',
    shadow: 'shadow-violet-500/20',
    badge: 'Active',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
    tags: ['Booking', 'Widget', 'Group'],
  },
  {
    id: 'hero-explorer',
    name: 'Hero Explorer',
    variant: null,
    description:
      'An interactive destination discovery tool. Let your users explore and filter properties, packages, and experiences visually on a map.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 9m0 8V9m0 0L9 7" />
      </svg>
    ),
    color: 'from-teal-500 to-emerald-600',
    shadow: 'shadow-teal-500/20',
    badge: 'Beta',
    badgeColor: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    tags: ['Discovery', 'Map', 'Explorer'],
  },
  {
    id: 'nuvho-hub',
    name: 'Nuvho Hub',
    variant: null,
    description:
      'Centralised property management hub. Sync rates, availability, and content across all your distribution channels in real time.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-600',
    shadow: 'shadow-rose-500/20',
    badge: 'Active',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
    tags: ['Hub', 'Distribution', 'Sync'],
  },
]

function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-white/20 hover:bg-white/8 hover:-translate-y-0.5"
    >
      {/* Top gradient strip */}
      <div className={`h-0.5 w-full bg-gradient-to-r ${product.color}`} />

      <div className="p-6 flex flex-col flex-1 gap-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center text-white shadow-lg ${product.shadow} flex-shrink-0 transition-transform duration-300 ${hovered ? 'scale-110' : ''}`}>
            {product.icon}
          </div>
          <span className={`mt-1 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${product.badgeColor}`}>
            {product.badge}
          </span>
        </div>

        {/* Name */}
        <div>
          <h3 className="text-base font-semibold text-white leading-snug">
            {product.name}
            {product.variant && (
              <span className="ml-2 text-xs font-medium text-slate-400 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 align-middle">
                {product.variant}
              </span>
            )}
          </h3>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
          {product.tags.map((tag) => (
            <span key={tag} className="text-xs text-slate-500 bg-white/5 border border-white/8 rounded px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-white/8">
          <button className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium text-white bg-gradient-to-r ${product.color} hover:opacity-90 transition shadow-sm`}>
            Configure
          </button>
          <button className="py-2 px-3 rounded-lg text-sm font-medium text-slate-400 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition">
            Docs
          </button>
          <button className="py-2 px-2 rounded-lg text-slate-500 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition" title="Copy embed code">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleSignOut() {
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-slate-900/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2h2m10-4H7a2 2 0 00-2 2v0a2 2 0 002 2h10a2 2 0 002-2v0a2 2 0 00-2-2z" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="text-sm font-bold text-white">Herobe IP</span>
              <span className="hidden sm:inline text-xs text-slate-500 ml-1.5">Plugin Portal</span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <button className="relative p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>

            {/* Avatar + dropdown */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                  H
                </div>
                <span className="hidden sm:block text-sm text-slate-300 font-medium">Admin</span>
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-800 border border-white/10 shadow-xl py-1 z-50">
                  <button className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    Profile
                  </button>
                  <button className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    Settings
                  </button>
                  <div className="border-t border-white/8 my-1" />
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-white/5 hover:text-red-300 transition flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page heading */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-1">Plugin Portal</p>
            <h1 className="text-2xl font-bold text-white">Your Products</h1>
            <p className="text-slate-400 text-sm mt-1">
              Manage, configure, and embed your Herobe plugins.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">{PRODUCTS.length} products</span>
            <div className="h-4 w-px bg-white/10" />
            <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
              Filter
            </button>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Active Plugins', value: '3' },
            { label: 'Total Installs', value: '1,284' },
            { label: 'API Calls (30d)', value: '48.3k' },
            { label: 'Avg. Uptime', value: '99.9%' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className="text-xl font-bold text-white mt-0.5">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 mt-16 py-6">
        <p className="text-center text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Herobe IP Pty Ltd. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
