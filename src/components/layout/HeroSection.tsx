import type { TabId } from '../../types'
import { Button } from '../ui/InputField'

interface HeroSectionProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

export function HeroSection({ activeTab, onTabChange }: HeroSectionProps) {
  if (activeTab !== 'simple') return null

  return (
    <section className="gradient-hero border-b border-navy-100">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <article className="max-w-3xl">
          <p className="text-brand-600 font-semibold text-sm mb-3">Start simple. Go deeper when you're ready.</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight mb-4">
            Simple Mortgage Calculator for U.S. Homebuyers
          </h1>
          <p className="text-lg text-navy-600 mb-8 leading-relaxed">
            Estimate your monthly mortgage payment, understand your costs, and explore homes that may fit your budget.
          </p>
          <p className="flex flex-wrap gap-3">
            <Button size="lg" onClick={() => onTabChange('simple')}>Calculate Payment</Button>
            <Button size="lg" variant="outline" onClick={() => onTabChange('homes')}>See Homes by Monthly Payment</Button>
          </p>
        </article>
      </section>
    </section>
  )
}
