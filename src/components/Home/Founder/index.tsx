'use client'
import React, { useState, useEffect } from 'react'
import { Icon } from '@iconify/react'
import { animate } from 'animejs'

export default function Founder() {
  const [activeTab, setActiveTab] = useState<'vision' | 'expertise' | 'awards' | 'clients'>('vision')

  useEffect(() => {
    // Dynamic fade-in on load
    animate('.founder-fade-in', {
      opacity: [0, 1],
      translateY: [25, 0],
      duration: 700,
      easing: 'easeOutQuad'
    })
  }, [activeTab])

  const expertiseList = [
    { name: "Artificial Intelligence Strategy", icon: "tabler:brain" },
    { name: "Enterprise Business Automation", icon: "tabler:cpu" },
    { name: "Software Consulting & Architecture", icon: "tabler:code" },
    { name: "Commercial & Corporate Films", icon: "tabler:movie" },
    { name: "Large Scale Event Technology", icon: "tabler:antenna" },
    { name: "Regional branding & Identity", icon: "tabler:palette" }
  ]

  const clientSectors = [
    { name: "Government (Vizag Airport, INS Kalinga, GVMC, RARS, KVKs)", icon: "tabler:building-government" },
    { name: "Education (Andhra University, GITAM, Veda Patasalas)", icon: "tabler:school" },
    { name: "Tourism (Destination branding campaigns and tourism promotion films)", icon: "tabler:map" },
    { name: "Manufacturing, Renewable Energy, and Drone Technology industries", icon: "tabler:building-factory" }
  ]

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
    <section id="founder" className="relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden">
      
      {/* Nixtio Dark iOS Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 border border-white/10 shadow-2xl z-10'>
        
        {/* Soft gradient accent halos */}
        <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[550px] h-[550px] bg-[#007AFF]/5 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-[#34C759]/5 rounded-full blur-[140px] pointer-events-none" />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-sm font-semibold mb-4 backdrop-blur-md uppercase tracking-wider">
            <Icon icon="tabler:user-star" className="w-4 h-4" />
            <span>Leadership & Vision</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Meet Our <span className="bg-gradient-to-r from-[#007AFF] to-[#5856D6] bg-clip-text text-transparent">Founder</span>
          </h2>
          <p className="text-slate-350 text-lg leading-relaxed font-light">
            Bringing nearly three decades of award-winning multidisciplinary expertise across artificial intelligence, enterprise software, event tech, and cinematic media.
          </p>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Portrait & Major Legacy details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative group rounded-[32px] overflow-hidden bg-[#2C2C2E] border border-white/5 p-6 flex flex-col items-center text-center shadow-xl">
              
              {/* Profile Initials Avatar */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#007AFF] via-[#30B0C7] to-[#5856D6] flex items-center justify-center text-white text-3xl font-black shadow-lg mb-6">
                MBK
              </div>

              <h3 className="text-2xl font-extrabold text-white mb-1">Dr. Mani Bhushan Kumar</h3>
              <p className="text-[#007AFF] text-sm font-semibold mb-4">Founder, Digital Videos & TV2RISM OTT</p>
              
              {/* Experience badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1C1E] border border-white/5 text-white text-xs font-bold mb-6">
                <Icon icon="tabler:award" className="w-4 h-4 text-[#007AFF]" />
                <span>25+ Years Delivered Legacy</span>
              </div>

              {/* Quote Block */}
              <div className="bg-[#007AFF]/10 border border-[#007AFF]/20 rounded-2xl p-5 text-left relative">
                <Icon icon="tabler:quote" className="absolute top-3 right-3 w-8 h-8 text-[#007AFF]/25" />
                <p className="text-white text-sm italic font-medium leading-relaxed">
                  &quot;Technology should not replace human creativity—it should amplify it. Every innovation should create meaningful value for businesses, communities, and society.&quot;
                </p>
              </div>

            </div>

            {/* State Awards Recognition Badge */}
            <div className="bg-[#2C2C2E] border border-white/5 rounded-[32px] p-5 flex gap-4 items-center shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#FF9500]/10 border border-[#FF9500]/30 flex items-center justify-center text-[#FF9500] flex-shrink-0">
                <Icon icon="tabler:medal" className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">8-Time State-Level Award Winner</h4>
                <p className="text-slate-350 text-xs font-light">Honored by the Government of Andhra Pradesh for excellence in tourism promotional films.</p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Details Panel */}
          <div className="lg:col-span-7 space-y-8 bg-[#2C2C2E] border border-white/5 rounded-[32px] p-6 sm:p-8 shadow-sm">
            
            {/* Tabs selector */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
              <button
                onClick={() => setActiveTab('vision')}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'vision'
                    ? 'bg-[#007AFF] text-white shadow-md'
                    : 'bg-[#1C1C1E] hover:bg-[#3A3A3C] border border-white/5 text-slate-300'
                }`}
              >
                Leadership Vision
              </button>

              <button
                onClick={() => setActiveTab('expertise')}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'expertise'
                    ? 'bg-[#007AFF] text-white shadow-md'
                    : 'bg-[#1C1C1E] hover:bg-[#3A3A3C] border border-white/5 text-slate-300'
                }`}
              >
                Areas of Expertise
              </button>

              <button
                onClick={() => setActiveTab('clients')}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'clients'
                    ? 'bg-[#007AFF] text-white shadow-md'
                    : 'bg-[#1C1C1E] hover:bg-[#3A3A3C] border border-white/5 text-slate-300'
                }`}
              >
                Clients & Sectors
              </button>
            </div>

            {/* Tab content area */}
            <div className="founder-fade-in space-y-6">
              
              {activeTab === 'vision' && (
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-white">Dr. Mani Bhushan Kumar&apos;s Leadership Vision</h4>
                  <p className="text-slate-300 text-sm leading-relaxed font-light">
                    Building a next-generation corporate model where innovation and technology solve complex real-world challenges, creating sustainable progress for local and global communities.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#1C1C1E] border border-white/5 rounded-xl p-4 flex gap-3">
                      <Icon icon="tabler:sparkles" className="w-5 h-5 text-[#007AFF] flex-shrink-0" />
                      <div className="text-xs">
                        <h5 className="font-bold text-white mb-1">Empowering Business via AI</h5>
                        <p className="text-slate-400">Injecting practical agentic workflows and intelligent RAG systems.</p>
                      </div>
                    </div>

                    <div className="bg-[#1C1C1E] border border-white/5 rounded-xl p-4 flex gap-3">
                      <Icon icon="tabler:device-tv" className="w-5 h-5 text-[#30B0C7] flex-shrink-0" />
                      <div className="text-xs">
                        <h5 className="font-bold text-white mb-1">Digital Media Innovation</h5>
                        <p className="text-slate-400">Broadcasting local stories and promoting regional culture worldwide.</p>
                      </div>
                    </div>

                    <div className="bg-[#1C1C1E] border border-white/5 rounded-xl p-4 flex gap-3">
                      <Icon icon="tabler:lock-check" className="w-5 h-5 text-[#5856D6] flex-shrink-0" />
                      <div className="text-xs">
                        <h5 className="font-bold text-white mb-1">Ethical Technology</h5>
                        <p className="text-slate-400">Guaranteeing secure, transparent cloud services and clean pipelines.</p>
                      </div>
                    </div>

                    <div className="bg-[#1C1C1E] border border-white/5 rounded-xl p-4 flex gap-3">
                      <Icon icon="tabler:heart-handshake" className="w-5 h-5 text-[#FF2D55] flex-shrink-0" />
                      <div className="text-xs">
                        <h5 className="font-bold text-white mb-1">Social Responsibility</h5>
                        <p className="text-slate-400">Providing accessible software resources to setups of every scale.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'expertise' && (
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-white">Dr. Mani Bhushan Kumar&apos;s Core Domains</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {expertiseList.map((exp, index) => (
                      <div key={index} className="bg-[#1C1C1E] border border-white/5 rounded-xl p-4 flex items-center gap-3.5">
                        <div className="w-9 h-9 rounded-lg bg-[#007AFF]/10 flex items-center justify-center text-[#007AFF]">
                          <Icon icon={exp.icon} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-white">{exp.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'clients' && (
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-white">Clients & Associated Sectors</h4>
                  <div className="grid grid-cols-1 gap-3.5">
                    {clientSectors.map((sec, index) => (
                      <div key={index} className="bg-[#1C1C1E] border border-white/5 rounded-xl p-4 flex items-center gap-3.5">
                        <div className="w-9 h-9 rounded-lg bg-[#34C759]/10 flex items-center justify-center text-[#34C759] flex-shrink-0">
                          <Icon icon={sec.icon} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-white">{sec.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
