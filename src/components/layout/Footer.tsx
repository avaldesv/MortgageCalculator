import { Calculator, Mail, Shield } from 'lucide-react'
import type { TabId } from '../../types'

interface FooterProps {
  onTabChange: (tab: TabId) => void
}

export function Footer({ onTabChange }: FooterProps) {
  return (
    <footer className="bg-navy-900 text-navy-300 mt-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <article className="md:col-span-2">
            <h3 className="text-white font-bold text-lg mb-2">MortgageVision</h3>
            <p className="text-sm leading-relaxed mb-4">
              Simple mortgage calculator for U.S. homebuyers. Estimate payments, compare scenarios,
              and explore homes that fit your budget.
            </p>
            <p className="text-xs text-navy-400">Start simple. Go deeper when you're ready.</p>
          </article>

          <nav>
            <h4 className="text-white font-semibold text-sm mb-3">Calculators</h4>
            <ul className="space-y-2 text-sm">
              <li><button type="button" onClick={() => onTabChange('simple')} className="hover:text-white transition-colors">Simple Calculator</button></li>
              <li><button type="button" onClick={() => onTabChange('advanced')} className="hover:text-white transition-colors">Advanced Calculator</button></li>
              <li><button type="button" onClick={() => onTabChange('affordability')} className="hover:text-white transition-colors">Affordability</button></li>
              <li><button type="button" onClick={() => onTabChange('compare')} className="hover:text-white transition-colors">Compare Scenarios</button></li>
            </ul>
          </nav>

          <nav>
            <h4 className="text-white font-semibold text-sm mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><button type="button" onClick={() => onTabChange('homes')} className="hover:text-white transition-colors">Homes by Payment</button></li>
              <li><button type="button" onClick={() => onTabChange('learn')} className="hover:text-white transition-colors">Learning Center</button></li>
              <li><button type="button" onClick={() => onTabChange('partners')} className="hover:text-white transition-colors">Advertise / Partners</button></li>
            </ul>
          </nav>
        </section>

        <section className="border-t border-navy-700 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> Secure & Private</span>
            <span className="flex items-center gap-1"><Calculator className="w-3.5 h-3.5" /> Estimates Only</span>
            <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> U.S. Market</span>
          </p>
          <p className="text-xs text-navy-500">© {new Date().getFullYear()} MortgageVision. Not financial advice.</p>
        </section>
      </section>
    </footer>
  )
}
