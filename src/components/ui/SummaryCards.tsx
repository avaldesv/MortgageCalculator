import { DollarSign, Calendar, TrendingUp, Home } from 'lucide-react'
import { formatCurrency } from '../../utils/mortgageCalculations'

interface SummaryCardsProps {
  loanAmount: number
  monthlyPayment: number
  totalInterest: number
  payoffYear: number
}

export function SummaryCards({ loanAmount, monthlyPayment, totalInterest, payoffYear }: SummaryCardsProps) {
  const cards = [
    { label: 'Loan Amount', value: formatCurrency(loanAmount), icon: Home, color: 'text-brand-600 bg-brand-50' },
    { label: 'Monthly Payment', value: formatCurrency(monthlyPayment), icon: DollarSign, color: 'text-accent-green bg-accent-green-light' },
    { label: 'Total Interest', value: formatCurrency(totalInterest), icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
    { label: 'Payoff Year', value: String(payoffYear), icon: Calendar, color: 'text-violet-600 bg-violet-50' },
  ]

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <article key={card.label} className="rounded-xl border border-navy-100 bg-white p-4 card-shadow">
          <span className={`w-8 h-8 rounded-lg ${card.color} flex items-center justify-center mb-3`}>
            <card.icon className="w-4 h-4" />
          </span>
          <p className="text-xs text-navy-500 mb-1">{card.label}</p>
          <p className="text-lg font-bold text-navy-900">{card.value}</p>
        </article>
      ))}
    </section>
  )
}
