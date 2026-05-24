import type {
  AffordabilityResult,
  AmortizationYear,
  MortgageInputs,
  MortgageResult,
  PaymentBreakdown,
  ScenarioResult,
} from '../types'

export function calculateMonthlyPI(
  loanAmount: number,
  annualRate: number,
  termYears: number,
): number {
  if (loanAmount <= 0) return 0
  if (annualRate <= 0) return loanAmount / (termYears * 12)

  const r = annualRate / 100 / 12
  const n = termYears * 12
  return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
}

export function estimatePMI(loanAmount: number, homePrice: number): number {
  const downPaymentPercent = ((homePrice - loanAmount) / homePrice) * 100
  if (downPaymentPercent >= 20) return 0
  return (loanAmount * 0.005) / 12
}

export function calculateMortgage(inputs: MortgageInputs): MortgageResult {
  const loanAmount = Math.max(0, inputs.homePrice - inputs.downPayment)
  const principalAndInterest = calculateMonthlyPI(
    loanAmount,
    inputs.interestRate,
    inputs.loanTermYears,
  )
  const propertyTax = inputs.propertyTaxAnnual / 12
  const homeInsurance = inputs.homeInsuranceAnnual / 12
  const pmi = inputs.pmiMonthly ?? estimatePMI(loanAmount, inputs.homePrice)
  const hoa = inputs.hoaMonthly ?? 0

  const breakdown: PaymentBreakdown = {
    principalAndInterest,
    propertyTax,
    homeInsurance,
    pmi,
    hoa,
    total: principalAndInterest + propertyTax + homeInsurance + pmi + hoa,
  }

  const { totalInterest, payoffDate } = calculateAmortizationTotals(
    loanAmount,
    inputs.interestRate,
    inputs.loanTermYears,
    inputs.extraMonthlyPayment ?? 0,
    inputs.startDate ?? new Date(),
  )

  return {
    loanAmount,
    monthlyPayment: breakdown.total,
    breakdown,
    totalInterest,
    totalCost: loanAmount + totalInterest + (inputs.closingCosts ?? 0),
    payoffYear: payoffDate.getFullYear(),
    payoffDate,
  }
}

export function calculateAmortizationTotals(
  loanAmount: number,
  annualRate: number,
  termYears: number,
  extraPayment = 0,
  startDate = new Date(),
): { totalInterest: number; payoffDate: Date } {
  if (loanAmount <= 0) {
    return { totalInterest: 0, payoffDate: startDate }
  }

  const r = annualRate / 100 / 12
  let balance = loanAmount
  let totalInterest = 0
  let months = 0
  const maxMonths = termYears * 12 + 600

  const monthlyPI = calculateMonthlyPI(loanAmount, annualRate, termYears)

  while (balance > 0.01 && months < maxMonths) {
    const interestPayment = r > 0 ? balance * r : 0
    let principalPayment = monthlyPI - interestPayment + extraPayment
    if (principalPayment > balance) principalPayment = balance

    totalInterest += interestPayment
    balance -= principalPayment
    months++
  }

  const payoffDate = new Date(startDate)
  payoffDate.setMonth(payoffDate.getMonth() + months)

  return { totalInterest, payoffDate }
}

export function generateAmortizationSchedule(
  loanAmount: number,
  annualRate: number,
  termYears: number,
  extraPayment = 0,
): AmortizationYear[] {
  if (loanAmount <= 0) return []

  const r = annualRate / 100 / 12
  let balance = loanAmount
  const monthlyPI = calculateMonthlyPI(loanAmount, annualRate, termYears)
  const schedule: AmortizationYear[] = []

  let year = 1
  let yearPrincipal = 0
  let yearInterest = 0
  let month = 0
  const maxMonths = termYears * 12 + 600

  while (balance > 0.01 && month < maxMonths) {
    const interestPayment = r > 0 ? balance * r : 0
    let principalPayment = monthlyPI - interestPayment + extraPayment
    if (principalPayment > balance) principalPayment = balance

    yearPrincipal += principalPayment
    yearInterest += interestPayment
    balance -= principalPayment
    month++

    if (month % 12 === 0 || balance <= 0.01) {
      schedule.push({
        year,
        principalPaid: yearPrincipal,
        interestPaid: yearInterest,
        remainingBalance: Math.max(0, balance),
      })
      year++
      yearPrincipal = 0
      yearInterest = 0
    }
  }

  return schedule
}

export function generateMonthlyAmortization(
  loanAmount: number,
  annualRate: number,
  termYears: number,
  extraPayment = 0,
): { month: number; principal: number; interest: number; balance: number }[] {
  if (loanAmount <= 0) return []

  const r = annualRate / 100 / 12
  let balance = loanAmount
  const monthlyPI = calculateMonthlyPI(loanAmount, annualRate, termYears)
  const data: { month: number; principal: number; interest: number; balance: number }[] = []
  let month = 0
  const maxMonths = termYears * 12 + 600

  while (balance > 0.01 && month < maxMonths) {
    const interestPayment = r > 0 ? balance * r : 0
    let principalPayment = monthlyPI - interestPayment + extraPayment
    if (principalPayment > balance) principalPayment = balance

    balance -= principalPayment
    month++
    data.push({
      month,
      principal: principalPayment,
      interest: interestPayment,
      balance: Math.max(0, balance),
    })
  }

  return data
}

export function calculateAffordability(
  annualIncome: number,
  monthlyDebts: number,
  downPaymentAvailable: number,
  interestRate: number,
  loanTermYears: number,
  propertyTaxRate: number,
  insuranceAnnual: number,
): AffordabilityResult {
  const monthlyIncome = annualIncome / 12
  const comfortableMax = monthlyIncome * 0.28
  const maxPayment = monthlyIncome * 0.36 - monthlyDebts
  const targetPayment = Math.min(comfortableMax, maxPayment)

  const insuranceMonthly = insuranceAnnual / 12

  const estimatedTaxRate = propertyTaxRate / 100
  let affordableHomePrice = 0

  for (let price = 50000; price <= 5000000; price += 5000) {
    const loanAmount = Math.max(0, price - downPaymentAvailable)
    const pi = calculateMonthlyPI(loanAmount, interestRate, loanTermYears)
    const tax = (price * estimatedTaxRate) / 12
    const pmi = estimatePMI(loanAmount, price)
    const total = pi + tax + insuranceMonthly + pmi

    if (total <= targetPayment) {
      affordableHomePrice = price
    } else {
      break
    }
  }

  const loanAmount = Math.max(0, affordableHomePrice - downPaymentAvailable)
  const pi = calculateMonthlyPI(loanAmount, interestRate, loanTermYears)
  const tax = (affordableHomePrice * estimatedTaxRate) / 12
  const pmi = estimatePMI(loanAmount, affordableHomePrice)
  const actualPayment = pi + tax + insuranceMonthly + pmi

  const dtiRatio =
    monthlyIncome > 0
      ? ((actualPayment + monthlyDebts) / monthlyIncome) * 100
      : 0

  const incomePercentUsed =
    monthlyIncome > 0 ? (actualPayment / monthlyIncome) * 100 : 0

  let affordabilityScore = 100
  if (incomePercentUsed > 28) affordabilityScore -= (incomePercentUsed - 28) * 2
  if (dtiRatio > 36) affordabilityScore -= (dtiRatio - 36) * 3
  if (downPaymentAvailable < affordableHomePrice * 0.1) affordabilityScore -= 10
  affordabilityScore = Math.max(0, Math.min(100, Math.round(affordabilityScore)))

  let riskLevel: AffordabilityResult['riskLevel']
  if (affordabilityScore >= 90) riskLevel = 'Very Comfortable'
  else if (affordabilityScore >= 70) riskLevel = 'Comfortable'
  else if (affordabilityScore >= 50) riskLevel = 'Stretch Budget'
  else riskLevel = 'Risky'

  return {
    affordableHomePrice,
    comfortablePaymentMin: comfortableMax * 0.85,
    comfortablePaymentMax: comfortableMax,
    maxPayment,
    dtiRatio,
    suggestedDownPayment: affordableHomePrice * 0.2,
    affordabilityScore,
    riskLevel,
    incomePercentUsed,
  }
}

export function compareLoanTerms(
  homePrice: number,
  downPayment: number,
  interestRate15: number,
  interestRate30: number,
  propertyTaxAnnual: number,
  homeInsuranceAnnual: number,
): { scenarioA: ScenarioResult; scenarioB: ScenarioResult; savingsMessage: string } {
  const base = {
    homePrice,
    downPayment,
    propertyTaxAnnual,
    homeInsuranceAnnual,
  }

  const result15 = calculateMortgage({ ...base, interestRate: interestRate15, loanTermYears: 15 })
  const result30 = calculateMortgage({ ...base, interestRate: interestRate30, loanTermYears: 30 })

  const scenarioA: ScenarioResult = {
    label: '30-Year Mortgage',
    loanTermYears: 30,
    monthlyPayment: result30.monthlyPayment,
    totalInterest: result30.totalInterest,
    payoffYear: result30.payoffYear,
    interestRate: interestRate30,
  }

  const scenarioB: ScenarioResult = {
    label: '15-Year Mortgage',
    loanTermYears: 15,
    monthlyPayment: result15.monthlyPayment,
    totalInterest: result15.totalInterest,
    payoffYear: result15.payoffYear,
    interestRate: interestRate15,
  }

  const interestSavings = result30.totalInterest - result15.totalInterest
  const paymentDiff = result15.monthlyPayment - result30.monthlyPayment

  const savingsMessage = `Choosing the 15-year loan could save you ${formatCurrency(interestSavings)} in interest, but your monthly payment would be ${formatCurrency(paymentDiff)} higher.`

  return { scenarioA, scenarioB, savingsMessage }
}

export function compareDownPayments(
  homePrice: number,
  interestRate: number,
  loanTermYears: number,
  propertyTaxAnnual: number,
  homeInsuranceAnnual: number,
  percentages: number[],
): ScenarioResult[] {
  return percentages.map((pct) => {
    const downPayment = homePrice * (pct / 100)
    const result = calculateMortgage({
      homePrice,
      downPayment,
      interestRate,
      loanTermYears,
      propertyTaxAnnual,
      homeInsuranceAnnual,
    })
    return {
      label: `${pct}% Down`,
      loanTermYears,
      monthlyPayment: result.monthlyPayment,
      totalInterest: result.totalInterest,
      payoffYear: result.payoffYear,
      downPayment,
      interestRate,
    }
  })
}

export function compareInterestRates(
  homePrice: number,
  downPayment: number,
  loanTermYears: number,
  propertyTaxAnnual: number,
  homeInsuranceAnnual: number,
  rates: number[],
): (ScenarioResult & { differenceFromBase: number })[] {
  const baseRate = rates[Math.floor(rates.length / 2)] ?? rates[0]
  const baseResult = calculateMortgage({
    homePrice,
    downPayment,
    interestRate: baseRate,
    loanTermYears,
    propertyTaxAnnual,
    homeInsuranceAnnual,
  })

  return rates.map((rate) => {
    const result = calculateMortgage({
      homePrice,
      downPayment,
      interestRate: rate,
      loanTermYears,
      propertyTaxAnnual,
      homeInsuranceAnnual,
    })
    return {
      label: `${rate}%`,
      loanTermYears,
      monthlyPayment: result.monthlyPayment,
      totalInterest: result.totalInterest,
      payoffYear: result.payoffYear,
      interestRate: rate,
      differenceFromBase: result.monthlyPayment - baseResult.monthlyPayment,
    }
  })
}

export function homePriceFromPayment(
  targetPayment: number,
  downPayment: number,
  interestRate: number,
  loanTermYears: number,
  propertyTaxRate: number,
  insuranceAnnual: number,
): number {
  for (let price = 50000; price <= 5000000; price += 5000) {
    const result = calculateMortgage({
      homePrice: price,
      downPayment,
      interestRate,
      loanTermYears,
      propertyTaxAnnual: price * (propertyTaxRate / 100),
      homeInsuranceAnnual: insuranceAnnual,
    })
    if (result.monthlyPayment > targetPayment) {
      return Math.max(50000, price - 5000)
    }
  }
  return 5000000
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatCurrencyDetailed(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export const DISCLAIMER =
  'This calculator provides estimates for educational purposes only. Actual mortgage payments may vary based on lender terms, taxes, insurance, credit profile, loan type, and other factors.'

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
]

export const LOAN_TYPES = ['Conventional', 'FHA', 'VA', 'USDA', 'Jumbo'] as const
export const CREDIT_SCORE_RANGES = ['760+', '700-759', '660-699', '620-659', 'Below 620'] as const
export const PROPERTY_TYPES = [
  'Single-family home',
  'Condo',
  'Townhouse',
  'Multi-family',
  'New construction',
] as const
