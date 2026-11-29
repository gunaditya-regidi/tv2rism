'use client'
import React from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { servicesData } from '@/app/api/data'

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-12 pb-24 relative overflow-hidden" style={{ background: '#f7eedf', color: '#381306' }}>
      {/* Background subtle warmth gradient */}
      <div 
        className="absolute top-0 left-0 right-0 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(250, 228, 193, 0.7) 0%, transparent 75%)'
        }}
      />

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm mb-8 font-medium">
          <Link href="/" className="hover:underline transition-colors" style={{ color: '#682902' }}>Home</Link>
          <Icon icon="tabler:chevron-right" className="w-3.5 h-3.5" style={{ color: '#caa051' }} />
          <span className="font-bold" style={{ color: '#8f4e15' }}>Services</span>
        </div>

        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <div 
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider shadow-xs"
            style={{
              background: '#fae4c1',
              border: '1.2px solid #ecd8bd',
              color: '#7b3203'
            }}
          >
            <Icon icon="tabler:cpu" className="w-4 h-4 text-[#8f4e15]" />
            <span>Digital Videos AI Labs Suite</span>
          </div>
          
          <h1 
            className="text-4xl sm:text-6xl font-black tracking-tight mb-5"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
              color: '#200700'
            }}
          >
            Our Core <span style={{ color: '#8f4e15', fontStyle: 'italic' }}>Capabilities</span>
          </h1>
          
          <p 
            className="text-lg sm:text-xl leading-relaxed font-normal"
            style={{ color: '#4a3222' }}
          >
            Backed by over 25 years of digital media credibility and powered by state-of-the-art Agentic AI research, we build, design, and market future-proof digital architectures.
          </p>
        </div>

        {/* Services Grid (Luxury Heritage Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <Link 
              key={service.id} 
              href={`/services/${service.id}`}
              className="group block relative rounded-2xl p-6 lg:p-8 transition-all duration-300 transform hover:-translate-y-1"
              style={{
                background: 'linear-gradient(180deg, #ffffff 0%, #faf3e8 100%)',
                border: '1.5px solid #ebd8be',
                boxShadow: '0 8px 24px rgba(70, 30, 5, 0.07)',
                color: '#381306'
              }}
            >
              {/* Top Accent Line */}
              <div 
                className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl opacity-80 group-hover:opacity-100 transition-opacity"
                style={{
                  background: 'linear-gradient(90deg, #caa051 0%, #8f4e15 100%)'
                }}
              />
              
              <div className="flex items-start justify-between mb-6">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
                  style={{
                    background: 'linear-gradient(180deg, #fde2aa 0%, #f6ca79 100%)',
                    border: '1.5px solid #ecc06d',
                    color: '#4a1c02',
                    boxShadow: '0 4px 10px rgba(120, 60, 10, 0.15)'
                  }}
                >
                  <Icon icon={service.icon} className="w-7 h-7" />
                </div>
                <span 
                  className="text-[11px] uppercase font-bold px-3 py-1 rounded-full tracking-wider"
                  style={{
                    background: '#fae4c1',
                    border: '1px solid #eccfb0',
                    color: '#7b3203'
                  }}
                >
                  {service.badge}
                </span>
              </div>

              <h2 
                className="text-xl sm:text-2xl font-bold mb-3 transition-colors group-hover:text-[#8f4e15]"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                {service.title}
              </h2>

              <p 
                className="text-sm leading-relaxed mb-6 font-normal line-clamp-3"
                style={{ color: '#552003' }}
              >
                {service.description}
              </p>

              {/* Sub-items Preview List */}
              <div 
                className="space-y-2.5 pt-4 mb-6"
                style={{ borderTop: '1px solid #ebd8be' }}
              >
                {service.items.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs font-semibold" style={{ color: '#4a2810' }}>
                    <Icon icon="tabler:circle-check" className="w-4 h-4 flex-shrink-0 text-[#8f4e15]" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
                {service.items.length > 3 && (
                  <span className="text-[11px] font-bold italic block pl-6" style={{ color: '#8f4e15' }}>
                    + {service.items.length - 3} more capabilities
                  </span>
                )}
              </div>

              {/* Bottom Interactive Trigger */}
              <div 
                className="flex items-center gap-2 text-xs font-bold transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: '#8f4e15' }}
              >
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
