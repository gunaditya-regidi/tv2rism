import React from 'react'
import Hero from '@/components/Home/Hero'
import AILabs from '@/components/Home/AILabs'
import ServicesBento from '@/components/Home/ServicesBento'
import Founder from '@/components/Home/Founder'
import OttFlagship from '@/components/Home/OttFlagship'
import BrandArchitecture from '@/components/Home/BrandArchitecture'
import Industries from '@/components/Home/Industries'
import Perks from '@/components/Home/perks'
import Work from '@/components/Home/work'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TV2RISM | AI • Media • Technology & Digital Videos AI Labs',
  description: 'Full-stack AI, software engineering, digital marketing, high-impact media production, and TV2RISM OTT platform powered by 25+ years of Digital Videos credibility.',
}

export default function Home() {
  return (
    <main className="bg-[#F5F5F5] min-h-screen text-[#1C1C1E] selection:bg-sky-100 selection:text-[#007AFF]">
      <Hero />
      <AILabs />
      <ServicesBento />
      <Founder />
      <OttFlagship />
      <BrandArchitecture />
      <Industries />
      <Perks />
      <Work />
    </main>
  )
}
