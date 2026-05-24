import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import type { PaymentBreakdown } from '../../types'
import { formatCurrency } from '../../utils/mortgageCalculations'

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

interface PaymentBreakdownChartProps {
  breakdown: PaymentBreakdown
}

export function PaymentBreakdownChart({ breakdown }: PaymentBreakdownChartProps) {
  const data = [
    { name: 'Principal & Interest', value: breakdown.principalAndInterest },
    { name: 'Property Tax', value: breakdown.propertyTax },
    { name: 'Home Insurance', value: breakdown.homeInsurance },
    { name: 'PMI', value: breakdown.pmi },
    { name: 'HOA', value: breakdown.hoa },
  ].filter((d) => d.value > 0)

  if (data.length === 0) return null

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}

interface MonthlyPaymentBarProps {
  breakdown: PaymentBreakdown
}

export function MonthlyPaymentBar({ breakdown }: MonthlyPaymentBarProps) {
  const segments = [
    { label: 'P&I', value: breakdown.principalAndInterest, color: 'bg-brand-600' },
    { label: 'Tax', value: breakdown.propertyTax, color: 'bg-accent-green' },
    { label: 'Insurance', value: breakdown.homeInsurance, color: 'bg-amber-500' },
    { label: 'PMI', value: breakdown.pmi, color: 'bg-red-500' },
    { label: 'HOA', value: breakdown.hoa, color: 'bg-violet-500' },
  ].filter((s) => s.value > 0)

  const total = breakdown.total || 1

  return (
    <section className="space-y-3">
      <p className="flex h-8 rounded-xl overflow-hidden">
        {segments.map((seg) => (
          <span
            key={seg.label}
            className={`${seg.color} transition-all duration-500`}
            style={{ width: `${(seg.value / total) * 100}%` }}
            title={`${seg.label}: ${formatCurrency(seg.value)}`}
          />
        ))}
      </p>
      <p className="flex flex-wrap gap-3 text-xs">
        {segments.map((seg) => (
          <span key={seg.label} className="flex items-center gap-1.5 text-navy-600">
            <span className={`w-2.5 h-2.5 rounded-full ${seg.color}`} />
            {seg.label}: {formatCurrency(seg.value)} ({Math.round((seg.value / total) * 100)}%)
          </span>
        ))}
      </p>
    </section>
  )
}
