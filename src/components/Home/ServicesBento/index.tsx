'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { animate, stagger } from 'animejs'
import { servicesData } from '@/app/api/data'

// Apple System Accents Map
interface StyleMap {
  color: string
  bg: string
  border: string
  iconBg: string
  text: string
  hoverBorder: string
  solid?: boolean
  solidBg?: string
  solidBorder?: string
}

const colorStyles: Record<string, StyleMap> = {
  'software-dev': {
    color: '#007AFF',
    bg: 'bg-[#007AFF]/10',
    border: 'border-[#007AFF]/30',
    iconBg: 'bg-[#007AFF]/20 text-[#007AFF]',
    text: 'text-[#007AFF]',
    hoverBorder: 'hover:border-[#007AFF]/60',
  },
  'web-dev': {
    color: '#30B0C7',
    bg: 'bg-[#30B0C7]/10',
    border: 'border-[#30B0C7]/30',
    iconBg: 'bg-[#30B0C7]/20 text-[#30B0C7]',
    text: 'text-[#30B0C7]',
    hoverBorder: 'hover:border-[#30B0C7]/60',
  },
  'digital-marketing': {
    color: '#22C55E',
    bg: 'bg-[#22C55E]/10',
    border: 'border-[#22C55E]/30',
    iconBg: 'bg-[#22C55E]/20 text-[#22C55E]',
    text: 'text-[#22C55E]',
    hoverBorder: 'hover:border-[#22C55E]/60',
    solid: true,
    solidBg: '#166534',
    solidBorder: '#22C55E',
  },
  'film-making': {
    color: '#A855F7',
    bg: 'bg-[#A855F7]/10',
    border: 'border-[#A855F7]/30',
    iconBg: 'bg-[#A855F7]/20 text-[#A855F7]',
    text: 'text-[#A855F7]',
    hoverBorder: 'hover:border-[#A855F7]/60',
    solid: true,
    solidBg: '#4B0082',
    solidBorder: '#A855F7',
  },
}

const defaultStyle: StyleMap = {
  color: '#007AFF',
  bg: 'bg-[#007AFF]/10',
  border: 'border-[#007AFF]/30',
  iconBg: 'bg-[#007AFF]/20 text-[#007AFF]',
  text: 'text-[#007AFF]',
  hoverBorder: 'hover:border-[#007AFF]/60',
}

const ServicesBento = () => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate('.bento-service-card', {
              opacity: [0, 1],
              translateY: [40, 0],
              delay: stagger(80, { start: 100 }),
              easing: 'easeOutExpo',
              duration: 1100
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Explicitly pick the 4 featured services for the bento grid
  const BENTO_IDS = ['software-dev', 'web-dev', 'digital-marketing', 'film-making']
  const coreServices = BENTO_IDS.map(id => servicesData.find(s => s.id === id)).filter(Boolean) as typeof servicesData

  return (
    <section ref={sectionRef} id='services' className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden'>
      
      {/* Nixtio Dark Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 border border-white/10 shadow-2xl z-10'>
        
        {/* Background Glow */}
        <div className='absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#007AFF]/5 rounded-full blur-[160px] pointer-events-none'></div>

        {/* Section Header */}
        <div className='max-w-4xl mb-16'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold mb-4 backdrop-blur-md uppercase tracking-wider shadow-sm'>
            <Icon icon="tabler:briefcase" className="w-4 h-4 text-white" />
            <span>Digital Videos AI Labs Service Portfolio</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight mb-4'>
            Key Capabilities in <br />Digital Integration
          </h2>
          <p className='text-slate-400 text-base font-light'>Click any service to explore the full details and request a consultation.</p>
        </div>

        {/* 2x2 Grid — each card navigates directly to its service page */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch'>
          
          {coreServices.map((service) => {
            const style = colorStyles[service.id] || defaultStyle

            // Solid vibrant card (green for digital-marketing, purple for film-making)
            if (style.solid && style.solidBg) {
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className={`bento-service-card block rounded-3xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl relative overflow-hidden shadow-sm opacity-0 h-[240px] flex flex-col justify-between border`}
                  style={{ backgroundColor: style.solidBg, borderColor: style.solidBorder }}
                >
                  <div>
                    <div className='flex items-center justify-between mb-3.5'>
                      <div className='w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/25' style={{ color: style.color }}>
                        <Icon icon={service.icon} className="w-5.5 h-5.5" />
                      </div>
                      <span className='text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-white uppercase tracking-wider'>
                        {service.badge}
                      </span>
                    </div>

                    <h3 className='text-white font-black text-lg mb-1.5'>
                      {service.title}
                    </h3>
                    <p className='text-white/80 text-xs leading-relaxed font-light line-clamp-3'>
                      {service.description}
                    </p>
                  </div>

                  <div className='pt-2 border-t border-white/20 flex items-center justify-between text-[11px] font-black text-white'>
                    <span>View Full Details</span>
                    <Icon icon="tabler:arrow-right" className="w-3.5 h-3.5" />
                  </div>
                </Link>
              )
            }

            return (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className={`bento-service-card block bg-[#2C2C2E] border border-white/5 rounded-3xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl relative overflow-hidden group shadow-sm opacity-0 h-[240px] flex flex-col justify-between hover:border-white/20`}
                style={{ ['--hover-color' as string]: style.color }}
              >
                <div>
                  <div className='flex items-center justify-between mb-3.5'>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border font-bold ${style.iconBg}`} style={{ borderColor: `${style.color}35` }}>
                      <Icon icon={service.icon} className="w-5.5 h-5.5" />
                    </div>
                    <span 
                      className='text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/5 border uppercase tracking-wider'
                      style={{ color: style.color, borderColor: `${style.color}45` }}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3 className='text-white font-extrabold text-lg mb-1.5 transition-colors'>
                    {service.title}
                  </h3>
                  <p className='text-slate-300 text-xs leading-relaxed font-light line-clamp-3'>
                    {service.description}
                  </p>
                </div>

                <div className='pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-bold' style={{ color: style.color }}>
                  <span>View Full Details</span>
                  <Icon icon="tabler:arrow-right" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}

        </div>

        {/* View All Services CTA */}
        <div className='mt-10 flex justify-center'>
          <Link
            href='/services'
            className='inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5'
          >
            <Icon icon="tabler:apps" className="w-4 h-4" />
            <span>Explore All Services</span>
            <Icon icon="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default ServicesBento
