import { useState } from 'react'
import { Building2, Handshake, Home, Shield, Truck, Sun, Wifi } from 'lucide-react'
import { Card, InputField, SelectField, Button } from '../ui/InputField'

const partnerTypes = [
  { icon: Home, title: 'Real Estate Agents', desc: 'Promote your listings to active homebuyers calculating their budget.' },
  { icon: Building2, title: 'Mortgage Lenders', desc: 'Connect with users comparing loan options and estimating payments.' },
  { icon: Shield, title: 'Insurance Companies', desc: 'Reach buyers who need homeowners insurance quotes.' },
  { icon: Truck, title: 'Moving Companies', desc: 'Target future homeowners before and after they buy.' },
  { icon: Sun, title: 'Home Service Providers', desc: 'Solar, warranty, inspection, and title services.' },
  { icon: Wifi, title: 'Internet Providers', desc: 'Reach new homeowners setting up their home.' },
]

export function PartnerPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: 'Real Estate Agent',
    location: '',
    budget: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="text-center mb-12">
        <span className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          <Handshake className="w-4 h-4" /> Partner Program
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Advertise to Active Homebuyers</h2>
        <p className="text-lg text-navy-600 max-w-2xl mx-auto">
          Promote your listings, lending services, or home services to users actively calculating mortgage payments and exploring homes.
        </p>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {partnerTypes.map((type) => (
          <Card key={type.title} className="text-center">
            <type.icon className="w-10 h-10 text-brand-600 mx-auto mb-4" />
            <h3 className="font-bold text-navy-900 mb-2">{type.title}</h3>
            <p className="text-sm text-navy-600">{type.desc}</p>
          </Card>
        ))}
      </section>

      <Card className="max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-navy-900 mb-6 text-center">Become a Partner</h3>
        {submitted ? (
          <section className="text-center py-8">
            <p className="text-emerald-600 font-semibold text-lg mb-2">Thank you for your interest!</p>
            <p className="text-navy-600">Our team will contact you within 1-2 business days.</p>
          </section>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <section className="grid grid-cols-2 gap-4">
              <InputField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <InputField label="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
            </section>
            <section className="grid grid-cols-2 gap-4">
              <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <InputField label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </section>
            <SelectField
              label="Service Type"
              value={form.serviceType}
              onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
              options={[
                { value: 'Real Estate Agent', label: 'Real Estate Agent' },
                { value: 'Mortgage Lender', label: 'Mortgage Lender' },
                { value: 'Insurance Company', label: 'Insurance Company' },
                { value: 'Moving Company', label: 'Moving Company' },
                { value: 'Home Warranty', label: 'Home Warranty' },
                { value: 'Solar Company', label: 'Solar Company' },
                { value: 'Other', label: 'Other' },
              ]}
            />
            <InputField label="Target City / State" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Orlando, FL" />
            <SelectField
              label="Monthly Ad Budget"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              options={[
                { value: '', label: 'Select budget range' },
                { value: '500-1000', label: '$500 - $1,000' },
                { value: '1000-2500', label: '$1,000 - $2,500' },
                { value: '2500-5000', label: '$2,500 - $5,000' },
                { value: '5000+', label: '$5,000+' },
              ]}
            />
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-navy-700">Message</span>
              <textarea
                className="w-full rounded-xl border border-navy-200 bg-white px-3 py-2.5 text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 min-h-[100px]"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your business and advertising goals..."
              />
            </label>
            <Button className="w-full" size="lg" type="submit">Become a Partner</Button>
          </form>
        )}
      </Card>
    </section>
  )
}
