import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GitCompare } from 'lucide-react'
import { Card, InputField, Disclaimer } from '../ui/InputField'
import { ScenarioCard } from '../ui/ScenarioCard'
import {
  compareLoanTerms,
  compareDownPayments,
  compareInterestRates,
  formatCurrency,
} from '../../utils/mortgageCalculations'

type CompareMode = 'terms' | 'downpayment' | 'rates'

export function CompareScenarios() {
  const [mode, setMode] = useState<CompareMode>('terms')
  const [homePrice, setHomePrice] = useState(425000)
  const [downPayment, setDownPayment] = useState(85000)
  const [rate15, setRate15] = useState(6.25)
  const [rate30, setRate30] = useState(6.75)
  const [propertyTax] = useState(5100)
  const [homeInsurance] = useState(1800)

  const termComparison = useMemo(
    () => compareLoanTerms(homePrice, downPayment, rate15, rate30, propertyTax, homeInsurance),
    [homePrice, downPayment, rate15, rate30, propertyTax, homeInsurance],
  )

  const downPaymentComparison = useMemo(
    () => compareDownPayments(homePrice, rate30, 30, propertyTax, homeInsurance, [3.5, 5, 10, 20]),
    [homePrice, rate30, propertyTax, homeInsurance],
  )

  const rateComparison = useMemo(
    () => compareInterestRates(homePrice, downPayment, 30, propertyTax, homeInsurance, [6.25, 6.75, 7.25]),
    [homePrice, downPayment, propertyTax, homeInsurance],
  )

  const chartData = useMemo(() => {
    if (mode === 'terms') {
      return [
        { name: '30-Year', payment: termComparison.scenarioA.monthlyPayment, interest: termComparison.scenarioA.totalInterest },
        { name: '15-Year', payment: termComparison.scenarioB.monthlyPayment, interest: termComparison.scenarioB.totalInterest },
      ]
    }
    if (mode === 'downpayment') {
      return downPaymentComparison.map((s) => ({
        name: s.label,
        payment: s.monthlyPayment,
        interest: s.totalInterest,
      }))
    }
    return rateComparison.map((s) => ({
      name: s.label,
      payment: s.monthlyPayment,
      interest: s.totalInterest,
    }))
  }, [mode, termComparison, downPaymentComparison, rateComparison])

  const modes: { id: CompareMode; label: string }[] = [
    { id: 'terms', label: '15 vs 30 Year' },
    { id: 'downpayment', label: 'Down Payments' },
    { id: 'rates', label: 'Interest Rates' },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">Compare Mortgage Scenarios</h2>
        <p className="text-navy-600">Side-by-side comparison of loan terms, down payments, and interest rates.</p>
      </header>

      <nav className="flex flex-wrap gap-2 mb-8">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              mode === m.id ? 'bg-brand-600 text-white' : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
            }`}
          >
            {m.label}
          </button>
        ))}
      </nav>

      <Card className="mb-8">
        <header className="flex items-center gap-2 mb-4">
          <GitCompare className="w-5 h-5 text-brand-600" />
          <h3 className="font-semibold text-navy-900">Base Scenario</h3>
        </header>
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <InputField label="Home Price" type="number" prefix="$" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} />
          <InputField label="Down Payment" type="number" prefix="$" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
          {mode === 'terms' && (
            <>
              <InputField label="15-yr Rate" type="number" step="0.01" suffix="%" value={rate15} onChange={(e) => setRate15(Number(e.target.value))} />
              <InputField label="30-yr Rate" type="number" step="0.01" suffix="%" value={rate30} onChange={(e) => setRate30(Number(e.target.value))} />
            </>
          )}
          {mode !== 'terms' && (
            <InputField label="Interest Rate" type="number" step="0.01" suffix="%" value={rate30} onChange={(e) => setRate30(Number(e.target.value))} />
          )}
        </section>
      </Card>

      {mode === 'terms' && (
        <>
          <section className="grid md:grid-cols-2 gap-6 mb-6">
            <ScenarioCard scenario={termComparison.scenarioA} tag="Scenario A" />
            <ScenarioCard scenario={termComparison.scenarioB} tag="Scenario B" />
          </section>
          <Card className="mb-8 bg-brand-50 border-brand-100">
            <p className="text-sm text-brand-800 font-medium">{termComparison.savingsMessage}</p>
          </Card>
        </>
      )}

      {mode === 'downpayment' && (
        <section className="overflow-x-auto mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-100">
                <th className="text-left py-3 text-navy-500">Down Payment</th>
                <th className="text-right py-3 text-navy-500">Loan Amount</th>
                <th className="text-right py-3 text-navy-500">Monthly Payment</th>
                <th className="text-right py-3 text-navy-500">Total Interest</th>
              </tr>
            </thead>
            <tbody>
              {downPaymentComparison.map((s) => (
                <tr key={s.label} className="border-b border-navy-50">
                  <td className="py-3 font-medium text-navy-900">{s.label}</td>
                  <td className="py-3 text-right">{formatCurrency(homePrice - (s.downPayment ?? 0))}</td>
                  <td className="py-3 text-right font-semibold">{formatCurrency(s.monthlyPayment)}/mo</td>
                  <td className="py-3 text-right">{formatCurrency(s.totalInterest)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {mode === 'rates' && (
        <section className="overflow-x-auto mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-100">
                <th className="text-left py-3 text-navy-500">Interest Rate</th>
                <th className="text-right py-3 text-navy-500">Monthly Payment</th>
                <th className="text-right py-3 text-navy-500">Total Interest</th>
                <th className="text-right py-3 text-navy-500">Diff from Base</th>
              </tr>
            </thead>
            <tbody>
              {rateComparison.map((s) => (
                <tr key={s.label} className="border-b border-navy-50">
                  <td className="py-3 font-medium text-navy-900">{s.label}</td>
                  <td className="py-3 text-right font-semibold">{formatCurrency(s.monthlyPayment)}/mo</td>
                  <td className="py-3 text-right">{formatCurrency(s.totalInterest)}</td>
                  <td className={`py-3 text-right font-medium ${s.differenceFromBase > 0 ? 'text-red-600' : s.differenceFromBase < 0 ? 'text-emerald-600' : ''}`}>
                    {s.differenceFromBase > 0 ? '+' : ''}{formatCurrency(s.differenceFromBase)}/mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <Card>
        <h3 className="font-semibold text-navy-900 mb-4">Visual Comparison</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number) => formatCurrency(v)} />
            <Legend />
            <Bar dataKey="payment" name="Monthly Payment" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="interest" name="Total Interest" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <footer className="mt-8"><Disclaimer /></footer>
    </section>
  )
}
