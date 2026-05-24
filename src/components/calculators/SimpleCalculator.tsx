import { useMemo, useState } from 'react'
import { Calculator } from 'lucide-react'
import { Card, Button, InputField, SelectField, Disclaimer } from '../ui/InputField'
import { PaymentBreakdownChart, MonthlyPaymentBar } from '../charts/PaymentBreakdownChart'
import { SummaryCards } from '../ui/SummaryCards'
import { calculateMortgage, estimatePMI, formatCurrency } from '../../utils/mortgageCalculations'

export function SimpleCalculator() {
  const [homePrice, setHomePrice] = useState(425000)
  const [downPayment, setDownPayment] = useState(85000)
  const [interestRate, setInterestRate] = useState(6.75)
  const [loanTerm, setLoanTerm] = useState(30)
  const [propertyTax, setPropertyTax] = useState(5100)
  const [homeInsurance, setHomeInsurance] = useState(1800)
  const [hoa, setHoa] = useState(0)

  const loanAmount = Math.max(0, homePrice - downPayment)
  const downPaymentPercent = homePrice > 0 ? (downPayment / homePrice) * 100 : 0
  const autoPmi = useMemo(() => estimatePMI(loanAmount, homePrice), [loanAmount, homePrice])

  const result = useMemo(
    () =>
      calculateMortgage({
        homePrice,
        downPayment,
        interestRate,
        loanTermYears: loanTerm,
        propertyTaxAnnual: propertyTax,
        homeInsuranceAnnual: homeInsurance,
        hoaMonthly: hoa || undefined,
      }),
    [homePrice, downPayment, interestRate, loanTerm, propertyTax, homeInsurance, hoa],
  )

  const pmiHint =
    downPaymentPercent >= 20
      ? 'Not required with 20%+ down payment'
      : 'Auto-calculated at ~0.5% of loan amount annually'

  const breakdownItems = [
    { label: 'Principal & Interest', value: result.breakdown.principalAndInterest },
    { label: 'Property Taxes', value: result.breakdown.propertyTax },
    { label: 'Home Insurance', value: result.breakdown.homeInsurance },
    { label: 'PMI', value: result.breakdown.pmi },
    { label: 'HOA', value: result.breakdown.hoa },
  ].filter((item) => item.label === 'PMI' || item.label === 'HOA' || item.value > 0)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">Simple Mortgage Calculator</h2>
        <p className="text-navy-600">Estimate your monthly home payment in seconds.</p>
      </header>

      <section className="grid lg:grid-cols-2 gap-8">
        <Card>
          <header className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-brand-600" />
            <h3 className="font-semibold text-navy-900">Your Home Details</h3>
          </header>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <InputField label="Home Price" type="number" prefix="$" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} />
            <InputField
              label="Down Payment"
              type="number"
              prefix="$"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              hint={`${homePrice > 0 ? Math.round((downPayment / homePrice) * 100) : 0}% of home price`}
            />
            <section className="grid grid-cols-2 gap-4">
              <InputField label="Interest Rate" type="number" step="0.01" suffix="%" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
              <SelectField
                label="Loan Term"
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                options={[
                  { value: 15, label: '15 years' },
                  { value: 20, label: '20 years' },
                  { value: 30, label: '30 years' },
                ]}
              />
            </section>
            <InputField label="Property Tax (annual)" type="number" prefix="$" value={propertyTax} onChange={(e) => setPropertyTax(Number(e.target.value))} />
            <InputField label="Home Insurance (annual)" type="number" prefix="$" value={homeInsurance} onChange={(e) => setHomeInsurance(Number(e.target.value))} />

            <section className="grid grid-cols-2 gap-4">
              <InputField
                label="PMI (monthly)"
                type="number"
                prefix="$"
                value={Math.round(autoPmi * 100) / 100}
                readOnly
                hint={pmiHint}
                className="bg-navy-50 text-navy-700 cursor-default"
              />
              <InputField label="HOA (monthly)" type="number" prefix="$" value={hoa} onChange={(e) => setHoa(Number(e.target.value))} />
            </section>

            <Button className="w-full" size="lg" type="submit">
              <Calculator className="w-4 h-4" />
              Calculate Payment
            </Button>
          </form>
        </Card>

        <section className="space-y-6">
          <Card className="text-center bg-gradient-to-br from-brand-50 to-white">
            <p className="text-sm font-medium text-navy-500 mb-2">Your Estimated Payment</p>
            <p className="text-5xl md:text-6xl font-extrabold text-navy-900 mb-1">{formatCurrency(result.monthlyPayment)}</p>
            <p className="text-navy-500 text-sm">/month</p>
          </Card>

          <Card>
            <h3 className="font-semibold text-navy-900 mb-4">Understand Your Payment</h3>
            <p className="text-sm text-navy-500 mb-4">See how principal, interest, taxes, and insurance affect your monthly cost.</p>
            <ul className="space-y-2 mb-6">
              {breakdownItems.map((item) => (
                <li key={item.label} className="flex justify-between text-sm">
                  <span className="text-navy-600">{item.label}</span>
                  <span className="font-semibold text-navy-900">{formatCurrency(item.value)}</span>
                </li>
              ))}
            </ul>
            <MonthlyPaymentBar breakdown={result.breakdown} />
          </Card>

          <Card>
            <h3 className="font-semibold text-navy-900 mb-4">Payment Breakdown</h3>
            <PaymentBreakdownChart breakdown={result.breakdown} />
          </Card>

          <SummaryCards
            loanAmount={result.loanAmount}
            monthlyPayment={result.monthlyPayment}
            totalInterest={result.totalInterest}
            payoffYear={result.payoffYear}
          />
        </section>
      </section>

      <footer className="mt-8">
        <Disclaimer />
      </footer>
    </section>
  )
}
