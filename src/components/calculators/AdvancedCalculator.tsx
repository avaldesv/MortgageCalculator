import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Settings2 } from 'lucide-react'
import { Card, InputField, SelectField, Disclaimer } from '../ui/InputField'
import { SummaryCards } from '../ui/SummaryCards'
import {
  calculateMortgage,
  formatCurrency,
  generateAmortizationSchedule,
  generateMonthlyAmortization,
  US_STATES,
  LOAN_TYPES,
  CREDIT_SCORE_RANGES,
} from '../../utils/mortgageCalculations'

export function AdvancedCalculator() {
  const [homePrice, setHomePrice] = useState(425000)
  const [downPayment, setDownPayment] = useState(85000)
  const [interestRate, setInterestRate] = useState(6.75)
  const [loanTerm, setLoanTerm] = useState(30)
  const [propertyTax, setPropertyTax] = useState(5100)
  const [homeInsurance, setHomeInsurance] = useState(1800)
  const [hoa, setHoa] = useState(0)
  const [pmi, setPmi] = useState(0)
  const [closingCosts, setClosingCosts] = useState(8500)
  const [extraPayment, setExtraPayment] = useState(0)
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0])
  const [loanType, setLoanType] = useState('Conventional')
  const [creditScore, setCreditScore] = useState('700-759')
  const [state, setState] = useState('FL')
  const [zipCode, setZipCode] = useState('32801')

  const result = useMemo(
    () =>
      calculateMortgage({
        homePrice,
        downPayment,
        interestRate,
        loanTermYears: loanTerm,
        propertyTaxAnnual: propertyTax,
        homeInsuranceAnnual: homeInsurance,
        hoaMonthly: hoa,
        pmiMonthly: pmi || undefined,
        closingCosts,
        extraMonthlyPayment: extraPayment,
        startDate: new Date(startDate),
      }),
    [homePrice, downPayment, interestRate, loanTerm, propertyTax, homeInsurance, hoa, pmi, closingCosts, extraPayment, startDate],
  )

  const resultNoExtra = useMemo(
    () =>
      calculateMortgage({
        homePrice,
        downPayment,
        interestRate,
        loanTermYears: loanTerm,
        propertyTaxAnnual: propertyTax,
        homeInsuranceAnnual: homeInsurance,
        hoaMonthly: hoa,
        pmiMonthly: pmi || undefined,
        startDate: new Date(startDate),
      }),
    [homePrice, downPayment, interestRate, loanTerm, propertyTax, homeInsurance, hoa, pmi, startDate],
  )

  const amortSchedule = useMemo(
    () => generateAmortizationSchedule(result.loanAmount, interestRate, loanTerm, extraPayment),
    [result.loanAmount, interestRate, loanTerm, extraPayment],
  )

  const monthlyData = useMemo(() => {
    const data = generateMonthlyAmortization(result.loanAmount, interestRate, loanTerm, extraPayment)
    return data.filter((_, i) => i % 12 === 11 || i === data.length - 1).map((d, i) => ({
      year: i + 1,
      principal: d.principal,
      interest: d.interest,
      balance: d.balance,
    }))
  }, [result.loanAmount, interestRate, loanTerm, extraPayment])

  const piChartData = useMemo(() => {
    return amortSchedule.slice(0, 15).map((y) => ({
      year: y.year,
      principal: Math.round(y.principalPaid),
      interest: Math.round(y.interestPaid),
    }))
  }, [amortSchedule])

  const interestSaved = resultNoExtra.totalInterest - result.totalInterest
  const yearsSaved = resultNoExtra.payoffYear - result.payoffYear

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">Advanced Mortgage Calculator</h2>
        <p className="text-navy-600">Detailed calculations with amortization, extra payments, and loan analysis.</p>
      </header>

      <section className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <header className="flex items-center gap-2 mb-6">
            <Settings2 className="w-5 h-5 text-brand-600" />
            <h3 className="font-semibold text-navy-900">Advanced Inputs</h3>
          </header>
          <form className="space-y-4 max-h-[700px] overflow-y-auto pr-1" onSubmit={(e) => e.preventDefault()}>
            <InputField label="Home Price" type="number" prefix="$" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} />
            <InputField label="Down Payment" type="number" prefix="$" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
            <section className="grid grid-cols-2 gap-3">
              <InputField label="Interest Rate" type="number" step="0.01" suffix="%" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
              <SelectField label="Loan Term" value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} options={[{ value: 15, label: '15 yr' }, { value: 20, label: '20 yr' }, { value: 30, label: '30 yr' }]} />
            </section>
            <InputField label="Property Tax (annual)" type="number" prefix="$" value={propertyTax} onChange={(e) => setPropertyTax(Number(e.target.value))} />
            <InputField label="Home Insurance (annual)" type="number" prefix="$" value={homeInsurance} onChange={(e) => setHomeInsurance(Number(e.target.value))} />
            <section className="grid grid-cols-2 gap-3">
              <InputField label="HOA (monthly)" type="number" prefix="$" value={hoa} onChange={(e) => setHoa(Number(e.target.value))} />
              <InputField label="PMI (monthly)" type="number" prefix="$" value={pmi} onChange={(e) => setPmi(Number(e.target.value))} />
            </section>
            <InputField label="Closing Costs" type="number" prefix="$" value={closingCosts} onChange={(e) => setClosingCosts(Number(e.target.value))} />
            <InputField label="Extra Monthly Payment" type="number" prefix="$" value={extraPayment} onChange={(e) => setExtraPayment(Number(e.target.value))} />
            <InputField label="Start Date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            <SelectField label="Loan Type" value={loanType} onChange={(e) => setLoanType(e.target.value)} options={LOAN_TYPES.map((t) => ({ value: t, label: t }))} />
            <SelectField label="Credit Score" value={creditScore} onChange={(e) => setCreditScore(e.target.value)} options={CREDIT_SCORE_RANGES.map((c) => ({ value: c, label: c }))} />
            <section className="grid grid-cols-2 gap-3">
              <SelectField label="State" value={state} onChange={(e) => setState(e.target.value)} options={US_STATES.map((s) => ({ value: s, label: s }))} />
              <InputField label="ZIP Code" type="text" value={zipCode} onChange={(e) => setZipCode(e.target.value)} />
            </section>
          </form>
        </Card>

        <section className="lg:col-span-2 space-y-6">
          <Card className="text-center bg-gradient-to-br from-brand-50 to-white">
            <p className="text-sm text-navy-500 mb-1">Monthly Payment</p>
            <p className="text-4xl md:text-5xl font-extrabold text-navy-900">{formatCurrency(result.monthlyPayment)}</p>
            <p className="text-sm text-navy-500 mt-2">
              Payoff: {result.payoffDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </Card>

          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Loan Cost', value: formatCurrency(result.totalCost) },
              { label: 'Total Interest', value: formatCurrency(result.totalInterest) },
              { label: 'Closing Costs', value: formatCurrency(closingCosts) },
              { label: 'Loan Amount', value: formatCurrency(result.loanAmount) },
            ].map((item) => (
              <article key={item.label} className="rounded-xl border border-navy-100 p-4 card-shadow bg-white">
                <p className="text-xs text-navy-500">{item.label}</p>
                <p className="text-lg font-bold text-navy-900">{item.value}</p>
              </article>
            ))}
          </section>

          {extraPayment > 0 && (
            <Card className="bg-accent-green-light border-accent-green/30">
              <p className="font-semibold text-emerald-800 mb-1">Extra Payment Savings</p>
              <p className="text-sm text-emerald-700">
                Paying {formatCurrency(extraPayment)}/mo extra saves {formatCurrency(interestSaved)} in interest
                and pays off your loan {yearsSaved} year{yearsSaved !== 1 ? 's' : ''} sooner.
              </p>
            </Card>
          )}

          <Card>
            <h3 className="font-semibold text-navy-900 mb-4">Principal vs Interest Over Time</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={piChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Legend />
                <Bar dataKey="principal" name="Principal" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interest" name="Interest" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="font-semibold text-navy-900 mb-4">Loan Balance Over Time</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Area type="monotone" dataKey="balance" name="Remaining Balance" stroke="#2563eb" fill="#dbeafe" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="font-semibold text-navy-900 mb-4">Amortization Summary (by Year)</h3>
            <section className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-navy-100">
                    <th className="text-left py-2 text-navy-500 font-medium">Year</th>
                    <th className="text-right py-2 text-navy-500 font-medium">Principal</th>
                    <th className="text-right py-2 text-navy-500 font-medium">Interest</th>
                    <th className="text-right py-2 text-navy-500 font-medium">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {amortSchedule.slice(0, 10).map((row) => (
                    <tr key={row.year} className="border-b border-navy-50">
                      <td className="py-2 text-navy-900">{row.year}</td>
                      <td className="py-2 text-right text-navy-900">{formatCurrency(row.principalPaid)}</td>
                      <td className="py-2 text-right text-navy-900">{formatCurrency(row.interestPaid)}</td>
                      <td className="py-2 text-right text-navy-900">{formatCurrency(row.remainingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </Card>

          <SummaryCards
            loanAmount={result.loanAmount}
            monthlyPayment={result.monthlyPayment}
            totalInterest={result.totalInterest}
            payoffYear={result.payoffYear}
          />
        </section>
      </section>

      <footer className="mt-8"><Disclaimer /></footer>
    </section>
  )
}
