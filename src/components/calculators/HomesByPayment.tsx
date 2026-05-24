import { useMemo, useState } from 'react'
import { Search, MapPin, Bed, Bath, Maximize, ExternalLink } from 'lucide-react'
import { Card, InputField, SelectField, Button, Disclaimer } from '../ui/InputField'
import { sampleHomes } from '../../data/sampleHomes'
import { calculateMortgage, formatCurrency, homePriceFromPayment, PROPERTY_TYPES } from '../../utils/mortgageCalculations'
import type { SponsoredHome } from '../../types'

export function HomesByPayment() {
  const [monthlyPayment, setMonthlyPayment] = useState(2500)
  const [zipCode, setZipCode] = useState('')
  const [bedrooms, setBedrooms] = useState(0)
  const [bathrooms, setBathrooms] = useState(0)
  const [propertyType, setPropertyType] = useState('Single-family home')
  const [downPayment, setDownPayment] = useState(40000)
  const [interestRate, setInterestRate] = useState(6.75)
  const [loanTerm, setLoanTerm] = useState(30)

  const maxPrice = useMemo(
    () => homePriceFromPayment(monthlyPayment, downPayment, interestRate, loanTerm, 1.2, 1800),
    [monthlyPayment, downPayment, interestRate, loanTerm],
  )

  const filteredHomes = useMemo(() => {
    return sampleHomes
      .filter((home) => home.estimatedPayment <= monthlyPayment * 1.1)
      .filter((home) => (bedrooms === 0 ? true : home.bedrooms >= bedrooms))
      .filter((home) => (bathrooms === 0 ? true : home.bathrooms >= bathrooms))
      .filter((home) => (propertyType === 'Single-family home' ? true : home.propertyType === propertyType))
      .map((home) => ({
        ...home,
        estimatedPayment: calculateMortgage({
          homePrice: home.price,
          downPayment,
          interestRate,
          loanTermYears: loanTerm,
          propertyTaxAnnual: home.price * 0.012,
          homeInsuranceAnnual: 1800,
        }).monthlyPayment,
      }))
  }, [monthlyPayment, bedrooms, bathrooms, propertyType, downPayment, interestRate, loanTerm])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">Find Homes by Monthly Payment</h2>
        <p className="text-navy-600">See homes that may fit your estimated monthly budget — search by payment, not just price.</p>
      </header>

      <Card className="mb-8">
        <form className="grid md:grid-cols-2 lg:grid-cols-4 gap-4" onSubmit={(e) => e.preventDefault()}>
          <InputField label="Desired Monthly Payment" type="number" prefix="$" value={monthlyPayment} onChange={(e) => setMonthlyPayment(Number(e.target.value))} />
          <InputField label="ZIP Code or City" type="text" value={zipCode} onChange={(e) => setZipCode(e.target.value)} placeholder="e.g. 32801 or Orlando" />
          <SelectField label="Bedrooms" value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} options={[{ value: 0, label: 'Any' }, { value: 2, label: '2+' }, { value: 3, label: '3+' }, { value: 4, label: '4+' }]} />
          <SelectField label="Bathrooms" value={bathrooms} onChange={(e) => setBathrooms(Number(e.target.value))} options={[{ value: 0, label: 'Any' }, { value: 1, label: '1+' }, { value: 2, label: '2+' }, { value: 3, label: '3+' }]} />
          <SelectField label="Property Type" value={propertyType} onChange={(e) => setPropertyType(e.target.value)} options={PROPERTY_TYPES.map((t) => ({ value: t, label: t }))} />
          <InputField label="Down Payment" type="number" prefix="$" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
          <InputField label="Interest Rate" type="number" step="0.01" suffix="%" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
          <SelectField label="Loan Term" value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} options={[{ value: 15, label: '15 years' }, { value: 30, label: '30 years' }]} />
        </form>
        <p className="mt-4 text-sm text-navy-600">
          Based on your payment, you may afford homes up to approximately{' '}
          <strong className="text-brand-700">{formatCurrency(maxPrice)}</strong>
        </p>
      </Card>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredHomes.map((home) => (
          <SponsoredHomeCard key={home.id} home={home} />
        ))}
      </section>

      {filteredHomes.length === 0 && (
        <Card className="text-center py-12">
          <Search className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <p className="text-navy-600">No sponsored homes match your criteria. Try adjusting your monthly payment or filters.</p>
        </Card>
      )}

      <Card className="bg-gradient-to-r from-brand-50 to-accent-green-light border-brand-100">
        <h3 className="font-semibold text-navy-900 mb-2">Featured Partner Spotlight</h3>
        <p className="text-sm text-navy-600 mb-4">
          Connect with a local real estate agent or mortgage lender to get pre-approved and start your home search.
        </p>
        <Button variant="secondary">Get Pre-Approved</Button>
      </Card>

      <footer className="mt-8"><Disclaimer /></footer>
    </section>
  )
}

function SponsoredHomeCard({ home }: { home: SponsoredHome & { estimatedPayment: number } }) {
  return (
    <article className="rounded-2xl border border-navy-100 bg-white overflow-hidden card-shadow hover:shadow-lg transition-shadow">
      <section className="relative h-48 bg-gradient-to-br from-navy-100 to-brand-100 flex items-center justify-center">
        <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
          Sponsored
        </span>
        <MapPin className="w-12 h-12 text-navy-300" />
      </section>
      <section className="p-5">
        <p className="text-2xl font-bold text-navy-900">{formatCurrency(home.price)}</p>
        <p className="text-sm text-navy-500 mb-3">{home.city}, {home.state}</p>
        <p className="text-brand-700 font-semibold mb-3">Est. Payment: {formatCurrency(home.estimatedPayment)}/mo</p>
        <p className="flex items-center gap-4 text-sm text-navy-600 mb-4">
          <span className="flex items-center gap-1"><Bed className="w-4 h-4" /> {home.bedrooms} Bed</span>
          <span className="flex items-center gap-1"><Bath className="w-4 h-4" /> {home.bathrooms} Bath</span>
          <span className="flex items-center gap-1"><Maximize className="w-4 h-4" /> {home.sqft.toLocaleString()} sq ft</span>
        </p>
        <p className="text-xs text-navy-400 mb-4">{home.agentName}</p>
        <Button className="w-full" size="sm">
          View Home <ExternalLink className="w-3.5 h-3.5" />
        </Button>
      </section>
    </article>
  )
}
