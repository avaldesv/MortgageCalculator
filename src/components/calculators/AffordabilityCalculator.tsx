import { useMemo, useState } from 'react'
import { Target } from 'lucide-react'
import { Card, InputField, SelectField, Disclaimer } from '../ui/InputField'
import { calculateAffordability, formatCurrency, US_STATES, CREDIT_SCORE_RANGES } from '../../utils/mortgageCalculations'

export function AffordabilityCalculator() {
  const [annualIncome, setAnnualIncome] = useState(95000)
  const [monthlyDebts, setMonthlyDebts] = useState(450)
  const [downPayment, setDownPayment] = useState(40000)
  const [interestRate, setInterestRate] = useState(6.75)
  const [loanTerm, setLoanTerm] = useState(30)
  const [propertyTaxRate, setPropertyTaxRate] = useState(1.2)
  const [insurance, setInsurance] = useState(1800)
  const [creditScore, setCreditScore] = useState('700-759')
  const [state, setState] = useState('FL')
  const [zipCode, setZipCode] = useState('32801')

  const result = useMemo(
    () =>
      calculateAffordability(
        annualIncome,
        monthlyDebts,
        downPayment,
        interestRate,
        loanTerm,
        propertyTaxRate,
        insurance,
      ),
    [annualIncome, monthlyDebts, downPayment, interestRate, loanTerm, propertyTaxRate, insurance],
  )

  const meterPosition = Math.min(100, Math.max(0, result.affordabilityScore))
  const riskColors = {
    'Very Comfortable': 'text-emerald-600 bg-emerald-50',
    Comfortable: 'text-brand-600 bg-brand-50',
    'Stretch Budget': 'text-amber-600 bg-amber-50',
    Risky: 'text-red-600 bg-red-50',
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">How Much House Can I Afford?</h2>
        <p className="text-navy-600">Calculate your affordable home price based on income, debts, and down payment.</p>
      </header>

      <section className="grid lg:grid-cols-2 gap-8">
        <Card>
          <header className="flex items-center gap-2 mb-6">
            <Target className="w-5 h-5 text-brand-600" />
            <h3 className="font-semibold text-navy-900">Your Financial Profile</h3>
          </header>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <InputField label="Annual Household Income" type="number" prefix="$" value={annualIncome} onChange={(e) => setAnnualIncome(Number(e.target.value))} />
            <InputField label="Monthly Debts" type="number" prefix="$" value={monthlyDebts} onChange={(e) => setMonthlyDebts(Number(e.target.value))} hint="Car loans, credit cards, student loans, etc." />
            <InputField label="Down Payment Available" type="number" prefix="$" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
            <section className="grid grid-cols-2 gap-4">
              <InputField label="Interest Rate" type="number" step="0.01" suffix="%" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
              <SelectField label="Loan Term" value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} options={[{ value: 15, label: '15 years' }, { value: 30, label: '30 years' }]} />
            </section>
            <InputField label="Est. Property Tax Rate" type="number" step="0.01" suffix="%" value={propertyTaxRate} onChange={(e) => setPropertyTaxRate(Number(e.target.value))} />
            <InputField label="Est. Insurance (annual)" type="number" prefix="$" value={insurance} onChange={(e) => setInsurance(Number(e.target.value))} />
            <SelectField label="Credit Score" value={creditScore} onChange={(e) => setCreditScore(e.target.value)} options={CREDIT_SCORE_RANGES.map((c) => ({ value: c, label: c }))} />
            <section className="grid grid-cols-2 gap-4">
              <SelectField label="State" value={state} onChange={(e) => setState(e.target.value)} options={US_STATES.map((s) => ({ value: s, label: s }))} />
              <InputField label="ZIP Code" type="text" value={zipCode} onChange={(e) => setZipCode(e.target.value)} />
            </section>
          </form>
        </Card>

        <section className="space-y-6">
          <Card className="text-center bg-gradient-to-br from-accent-green-light to-white">
            <p className="text-sm text-navy-500 mb-2">Estimated Affordable Home Price</p>
            <p className="text-5xl font-extrabold text-navy-900">{formatCurrency(result.affordableHomePrice)}</p>
          </Card>

          <Card>
            <section className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-navy-900">Affordability Score</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${riskColors[result.riskLevel]}`}>
                {result.riskLevel}
              </span>
            </section>
            <p className="text-4xl font-extrabold text-navy-900 mb-2">{result.affordabilityScore}/100</p>
            <p className="text-sm text-navy-600 mb-6">
              Your estimated housing payment is {result.incomePercentUsed.toFixed(0)}% of your monthly income.
            </p>

            <section className="mb-2">
              <section className="h-3 rounded-full bg-navy-100 overflow-hidden">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-red-400 via-amber-400 to-emerald-500 transition-all duration-500"
                  style={{ width: `${meterPosition}%` }}
                />
              </section>
              <section className="flex justify-between text-xs text-navy-400 mt-1">
                <span>Risky</span>
                <span>Stretch</span>
                <span>Comfortable</span>
                <span>Very Comfortable</span>
              </section>
            </section>
          </Card>

          <section className="grid grid-cols-2 gap-4">
            {[
              { label: 'Comfortable Payment', value: `${formatCurrency(result.comfortablePaymentMin)} - ${formatCurrency(result.comfortablePaymentMax)}` },
              { label: 'Maximum Payment', value: formatCurrency(result.maxPayment) },
              { label: 'Debt-to-Income Ratio', value: `${result.dtiRatio.toFixed(1)}%` },
              { label: 'Suggested Down Payment', value: formatCurrency(result.suggestedDownPayment) },
            ].map((item) => (
              <article key={item.label} className="rounded-xl border border-navy-100 p-4 card-shadow bg-white">
                <p className="text-xs text-navy-500 mb-1">{item.label}</p>
                <p className="text-lg font-bold text-navy-900">{item.value}</p>
              </article>
            ))}
          </section>
        </section>
      </section>

      <footer className="mt-8"><Disclaimer /></footer>
    </section>
  )
}
