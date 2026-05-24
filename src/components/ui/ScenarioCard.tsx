import { formatCurrency } from '../../utils/mortgageCalculations'
import type { ScenarioResult } from '../../types'

interface ScenarioCardProps {
  scenario: ScenarioResult
  tag?: string
}

export function ScenarioCard({ scenario, tag }: ScenarioCardProps) {
  return (
    <article className="rounded-2xl border border-navy-100 bg-white p-6 card-shadow">
      {tag && (
        <p className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">{tag}</p>
      )}
      <h4 className="text-lg font-bold text-navy-900 mb-4">{scenario.label}</h4>
      <ul className="space-y-3">
        <li className="flex justify-between text-sm">
          <span className="text-navy-500">Estimated Payment</span>
          <span className="font-bold text-navy-900">{formatCurrency(scenario.monthlyPayment)}/mo</span>
        </li>
        <li className="flex justify-between text-sm">
          <span className="text-navy-500">Total Interest</span>
          <span className="font-semibold text-navy-900">{formatCurrency(scenario.totalInterest)}</span>
        </li>
        <li className="flex justify-between text-sm">
          <span className="text-navy-500">Payoff Year</span>
          <span className="font-semibold text-navy-900">{scenario.payoffYear}</span>
        </li>
        {scenario.interestRate !== undefined && (
          <li className="flex justify-between text-sm">
            <span className="text-navy-500">Interest Rate</span>
            <span className="font-semibold text-navy-900">{scenario.interestRate}%</span>
          </li>
        )}
      </ul>
    </article>
  )
}
