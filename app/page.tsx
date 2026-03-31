import { Suspense } from 'react'
import Hero from '@/components/landing/Hero'
import Problem from '@/components/landing/Problem'
import ThreeCapabilities from '@/components/landing/ThreeCapabilities'
import InteractiveDemo from '@/components/landing/InteractiveDemo'
import HowItWorks from '@/components/landing/HowItWorks'
import Principles from '@/components/landing/Principles'
import WaitlistForm from '@/components/landing/WaitlistForm'
import FAQ from '@/components/landing/FAQ'
import Footer from '@/components/landing/Footer'

export default function Page() {
  return (
    <main>
      <Hero />
      <Problem />
      <ThreeCapabilities />
      <InteractiveDemo />
      <HowItWorks />
      <Principles />
      <Suspense fallback={<div style={{ height: 400 }} />}>
        <WaitlistForm />
      </Suspense>
      <FAQ />
      <Footer />
    </main>
  )
}
