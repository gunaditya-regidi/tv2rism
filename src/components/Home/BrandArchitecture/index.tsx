'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { brandPillars, BrandPillar } from '@/app/api/data'
import { animate } from 'animejs'

const BrandArchitecture = () => {
  const [activeTab, setActiveTab] = useState<BrandPillar>(brandPillars[0])

  // Magnetic button attraction physics
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    animate(e.currentTarget, {
      translateX: x * 0.25,
      translateY: y * 0.25,
      duration: 100,
      easing: 'easeOutQuad'
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    animate(e.currentTarget, {
      translateX: 0,
      translateY: 0,
      duration: 450,
      easing: 'easeOutElastic(1, 0.7)'
    })
  }

  return (
    <section id='architecture' className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden'>
      
      {/* Nixtio Dark iOS Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 border border-white/10 shadow-2xl z-10'>
        
        {/* Section Header */}
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-sm font-semibold mb-4 backdrop-blur-md uppercase tracking-wider'>
            <Icon icon="tabler:sitemap" className="w-4 h-4 text-[#007AFF]" />
            <span>Structured Brand Architecture</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight mb-4'>
            TV2RISM <span className='bg-gradient-to-r from-[#007AFF] to-[#5856D6] bg-clip-text text-transparent'>Core Pillars</span>
          </h2>
          <p className='text-slate-300 text-lg leading-relaxed font-light'>
            A multi-divisional structure delivering specialized excellence across AI, software, media, marketing, and event technology.
          </p>
        </div>

        {/* Tab Navigation Pill Selector */}
        <div className='flex flex-wrap items-center justify-center gap-3 mb-12'>
          {brandPillars.map((pillar) => (
            <button
              key={pillar.id}
              onClick={() => setActiveTab(pillar)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2.5 backdrop-blur-md ${
                activeTab.id === pillar.id
                  ? 'bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white shadow-md scale-105'
                  : 'bg-[#2C2C2E] hover:bg-[#3A3A3C] border border-white/5 text-slate-350 hover:text-white'
              }`}>
              <Icon icon={pillar.icon} className='w-4 h-4' />
              <span>{pillar.title}</span>
            </button>
          ))}
        </div>

        {/* Active Pillar Card (solid iOS dark container) */}
        <div className='max-w-4xl mx-auto bg-[#2C2C2E] border border-white/5 rounded-[32px] p-8 shadow-md relative overflow-hidden transition-all duration-500'>
          <div className='flex items-center gap-4 border-b border-white/10 pb-6 mb-6'>
            <div className='w-14 h-14 rounded-2xl bg-[#007AFF]/10 border border-[#007AFF]/20 flex items-center justify-center text-[#007AFF]'>
              <Icon icon={activeTab.icon} className='w-8 h-8' />
            </div>
            <div>
              <h3 className='text-2xl font-extrabold text-white'>{activeTab.title}</h3>
              <p className='text-xs text-[#007AFF] font-mono font-semibold'>{activeTab.tagline}</p>
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            {activeTab.services.map((srv, idx) => (
              <div key={idx} className='p-4 rounded-xl bg-[#1C1C1E] border border-white/5 flex items-center gap-3 shadow-inner'>
                <Icon icon="tabler:shield-check" className="w-5 h-5 text-[#007AFF] flex-shrink-0" />
                <span className='text-sm text-slate-200 font-bold'>{srv}</span>
              </div>
            ))}
          </div>

          <div className='mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 flex-wrap gap-4'>
            <span>Powered by 25+ years of Digital Videos industry credibility</span>
            <Link href='/services' className='text-[#007AFF] font-bold hover:underline flex items-center gap-1'>
              <span>Explore Services</span>
              <Icon icon="tabler:arrow-right" className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  )
}

export default BrandArchitecture
