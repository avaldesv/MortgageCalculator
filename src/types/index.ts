export type TabId =
  | 'simple'
  | 'advanced'
  | 'affordability'
  | 'compare'
  | 'homes'
  | 'learn'
  | 'partners'

export interface MortgageInputs {
  homePrice: number
  downPayment: number
  interestRate: number
  loanTermYears: number
  propertyTaxAnnual: number
  homeInsuranceAnnual: number
  pmiMonthly?: number
  hoaMonthly?: number
  closingCosts?: number
  extraMonthlyPayment?: number
  startDate?: Date
}

export interface PaymentBreakdown {
  principalAndInterest: number
  propertyTax: number
  homeInsurance: number
  pmi: number
  hoa: number
  total: number
}

export interface MortgageResult {
  loanAmount: number
  monthlyPayment: number
  breakdown: PaymentBreakdown
  totalInterest: number
  totalCost: number
  payoffYear: number
  payoffDate: Date
}

export interface AmortizationYear {
  year: number
  principalPaid: number
  interestPaid: number
  remainingBalance: number
}

export interface AffordabilityResult {
  affordableHomePrice: number
  comfortablePaymentMin: number
  comfortablePaymentMax: number
  maxPayment: number
  dtiRatio: number
  suggestedDownPayment: number
  affordabilityScore: number
  riskLevel: 'Very Comfortable' | 'Comfortable' | 'Stretch Budget' | 'Risky'
  incomePercentUsed: number
}

export interface ScenarioResult {
  label: string
  loanTermYears: number
  monthlyPayment: number
  totalInterest: number
  payoffYear: number
  downPayment?: number
  interestRate?: number
}

export interface SponsoredHome {
  id: string
  price: number
  city: string
  state: string
  estimatedPayment: number
  bedrooms: number
  bathrooms: number
  sqft: number
  agentName: string
  propertyType: string
}

export interface Article {
  id: string
  title: string
  description: string
  category: string
  readingTime: number
}
