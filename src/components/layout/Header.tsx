import { useState } from 'react'
import { Home, Menu, X } from 'lucide-react'
import type { TabId } from '../../types'

const tabs: { id: TabId; label: string; shortLabel: string }[] = [
  { id: 'simple', label: 'Simple Calculator', shortLabel: 'Simple' },
  { id: 'advanced', label: 'Advanced Calculator', shortLabel: 'Advanced' },
  { id: 'affordability', label: 'Affordability', shortLabel: 'Affordability' },
  { id: 'compare', label: 'Compare Scenarios', shortLabel: 'Compare' },
  { id: 'homes', label: 'Homes by Payment', shortLabel: 'Homes' },
  { id: 'learn', label: 'Learning Center', shortLabel: 'Learn' },
  { id: 'partners', label: 'Advertise / Partners', shortLabel: 'Partners' },
]

interface HeaderProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-navy-100">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="flex items-center justify-between h-16">
          <button type="button" onClick={() => onTabChange('simple')} className="flex items-center gap-2 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 flex items-center justify-center shadow-sm">
              <Home className="w-5 h-5 text-white" />
            </span>
            <span className="text-left">
              <span className="text-lg font-bold text-navy-900 block">MortgageVision</span>
              <span className="text-[10px] text-navy-400 hidden sm:block leading-none">
                Start simple. Go deeper when you're ready.
              </span>
            </span>
          </button>

          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-navy-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                }`}
              >
                {tab.shortLabel}
              </button>
            ))}
          </nav>
        </section>

        <nav className="hidden md:flex lg:hidden overflow-x-auto scrollbar-hide pb-2 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
                activeTab === tab.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
              }`}
            >
              {tab.shortLabel}
            </button>
          ))}
        </nav>
      </section>

      {mobileOpen && (
        <nav className="lg:hidden border-t border-navy-100 bg-white px-4 py-3 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                onTabChange(tab.id)
                setMobileOpen(false)
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === tab.id ? 'bg-brand-50 text-brand-700' : 'text-navy-600 hover:bg-navy-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
