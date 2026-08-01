'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { servicesData } from '@/app/api/data'
import { animate, stagger } from 'animejs'

export default function ServicesPage() {
  useEffect(() => {
    // Dynamic entry animation using Anime.js
    animate('.service-directory-card', {
      opacity: [0, 1],
      translateY: [30, 0],
      scale: [0.97, 1],
      delay: stagger(60, { start: 100 }),
      easing: 'easeOutCubic',
      duration: 700
    })
  }, [])

  return (
    <main className="min-h-screen text-white bg-transparent selection:bg-sky-100 selection:text-[#007AFF] pt-28 pb-20 relative overflow-hidden">
      {/* Background ambient halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#007AFF]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#5856D6]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
          <Link href="/" className="hover:text-[#007AFF] transition-colors">Home</Link>
          <Icon icon="tabler:chevron-right" className="w-3 h-3 text-slate-500" />
          <span className="text-[#007AFF] font-bold">Services</span>
        </div>

        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-xs font-semibold mb-5 backdrop-blur-md uppercase tracking-wider">
            <Icon icon="tabler:cpu" className="w-3.5 h-3.5" />
            <span>Digital Videos AI Labs Suite</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Our Core <span className="bg-gradient-to-r from-[#007AFF] to-[#5856D6] bg-clip-text text-transparent">Capabilities</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl leading-relaxed font-light">
            Backed by over 25 years of digital media credibility and powered by state-of-the-art Agentic AI research, we build, design, and market future-proof digital architectures.
          </p>
        </div>

        {/* Services Grid (Solid iOS Dark Card Layouts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <Link 
              key={service.id} 
              href={`/services/${service.id}`}
              className="service-directory-card group block relative bg-[#1C1C1E] border border-white/5 hover:border-[#007AFF]/35 rounded-[32px] p-6 lg:p-8 transition-all duration-300 transform hover:-translate-y-1 opacity-0 shadow-lg"
            >
              {/* Dynamic top gradient line */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#007AFF]/0 via-[#007AFF]/0 to-[#007AFF]/0 group-hover:from-[#007AFF]/50 group-hover:via-[#5856D6]/50 group-hover:to-[#007AFF]/0 transition-all duration-500" />
              
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#007AFF]/10 border border-[#007AFF]/20 flex items-center justify-center text-[#007AFF] group-hover:scale-110 group-hover:bg-[#007AFF]/15 transition-all duration-300">
                  <Icon icon={service.icon} className="w-6 h-6" />
                </div>
                <span className="text-[9px] uppercase font-mono font-bold px-2.5 py-1 rounded-full bg-[#2C2C2E] border border-white/10 text-white tracking-wider">
                  {service.badge}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#007AFF] transition-colors">
                {service.title}
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light line-clamp-3">
                {service.description}
              </p>

              {/* Sub-items Preview List */}
              <div className="space-y-2 border-t border-white/10 pt-4 mb-6">
                {service.items.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-white font-medium">
                    <Icon icon="tabler:circle-chevron-right" className="w-3.5 h-3.5 text-[#007AFF]/80" />
                    <span className="truncate font-light text-slate-200">{item}</span>
                  </div>
                ))}
                {service.items.length > 3 && (
                  <span className="text-[10px] text-slate-400 italic block pl-5">
                    + {service.items.length - 3} more capabilities
                  </span>
                )}
              </div>

              {/* Bottom Interactive Trigger */}
              <div className="flex items-center gap-2 text-[#007AFF] text-xs font-bold group-hover:translate-x-1.5 transition-transform duration-300">
                <span>Explore Service Details</span>
                <Icon icon="tabler:arrow-right" className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  )
}
