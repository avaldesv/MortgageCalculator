import { useState } from 'react'
import type { TabId } from './types'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/layout/HeroSection'
import { SimpleCalculator } from './components/calculators/SimpleCalculator'
import { AdvancedCalculator } from './components/calculators/AdvancedCalculator'
import { AffordabilityCalculator } from './components/calculators/AffordabilityCalculator'
import { CompareScenarios } from './components/calculators/CompareScenarios'
import { HomesByPayment } from './components/calculators/HomesByPayment'
import { LearningCenter } from './components/calculators/LearningCenter'
import { PartnerPage } from './components/calculators/PartnerPage'

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('simple')

  const renderTab = () => {
    switch (activeTab) {
      case 'simple':
        return <SimpleCalculator />
      case 'advanced':
        return <AdvancedCalculator />
      case 'affordability':
        return <AffordabilityCalculator />
      case 'compare':
        return <CompareScenarios />
      case 'homes':
        return <HomesByPayment />
      case 'learn':
        return <LearningCenter />
      case 'partners':
        return <PartnerPage />
      default:
        return <SimpleCalculator />
    }
  }

  return (
    <>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        <HeroSection activeTab={activeTab} onTabChange={setActiveTab} />
        {renderTab()}
      </main>
      <Footer onTabChange={setActiveTab} />
    </>
  )
}

export default App
