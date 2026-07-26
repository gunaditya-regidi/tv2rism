'use client'
import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import { animate, stagger } from 'animejs'
import { aiLabStats } from '@/app/api/data'

const AILabs = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            aiLabStats.forEach((stat, idx) => {
              const el = counterRefs.current[idx]
              if (el) {
                const targetObj = { val: 0 }
                animate(targetObj, {
                  val: stat.value,
                  round: stat.suffix.includes('.') ? 10 : 1,
                  duration: 2200,
                  easing: 'easeOutExpo',
                  onUpdate: () => {
                    if (el) {
                      el.textContent = `${stat.suffix.includes('.') ? targetObj.val.toFixed(1) : Math.floor(targetObj.val)}${stat.suffix}`
                    }
                  }
                })
              }
            })

            animate('.ai-feature-row', {
              opacity: [0, 1],
              translateY: [25, 0],
              delay: stagger(100),
              duration: 1000,
              easing: 'easeOutQuart'
            })

            observer.disconnect()
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const solutions = [
    { title: "Generative AI & LLM Fine-Tuning", desc: "Adapt state-of-the-art open source models for specific business datasets and compliance.", icon: "tabler:message-chatbot" },
    { title: "AI Business Automation & RAG Systems", desc: "Build agentic Retrieval Augmented Generation systems that search corporate documents.", icon: "tabler:database" },
    { title: "Computer Vision & Document OCR", desc: "Automate scan extractions, visual classification, and automatic translation pipelines.", icon: "tabler:scan" }
  ]

  return (
    <section ref={sectionRef} id='ai-labs' className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden'>
      
      {/* Nixtio Dark iOS Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 border border-white/10 shadow-2xl z-10'>
        
        {/* Soft background glow */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#007AFF]/5 rounded-full blur-[140px] pointer-events-none' />

        {/* Section Header */}
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-xs font-semibold mb-4 backdrop-blur-md uppercase tracking-wider shadow-sm'>
            <Icon icon="tabler:cpu" className="w-4 h-4 text-[#007AFF]" />
            <span>25+ Years Innovation Backbone</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight mb-4'>
            Digital Videos <span className='bg-gradient-to-r from-[#007AFF] to-[#5856D6] bg-clip-text text-transparent'>AI Labs</span>
          </h2>
          <p className='text-slate-300 text-lg leading-relaxed font-light'>
            Merging 25 years of legendary media production credibility with modern enterprise AI, machine learning models, and automated software architecture.
          </p>
        </div>

        {/* Stats Grid using iOS Grouped Card Colors */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16'>
          {aiLabStats.map((stat, index) => (
            <div
              key={index}
              className='bg-[#2C2C2E] border border-white/5 hover:border-[#007AFF]/35 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 group shadow-md'>
              <div className='text-4xl sm:text-5xl font-extrabold font-mono text-[#007AFF] mb-2 group-hover:text-[#0062CC] transition-colors'
                   ref={(el) => { counterRefs.current[index] = el }}>
                0{stat.suffix}
              </div>
              <h4 className='text-white font-extrabold text-base mb-1'>{stat.label}</h4>
              <p className='text-slate-350 text-xs leading-normal font-light'>{stat.subtext}</p>
            </div>
          ))}
        </div>

        {/* Core Showcase Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 items-center'>
          
          {/* Left: AI Capabilities List */}
          <div className='lg:col-span-7 space-y-6'>
            <h3 className='text-2xl font-bold text-white mb-6'>
              Enterprise-Grade <span className='text-[#007AFF]'>AI Implementations</span>
            </h3>

            <div className='space-y-4'>
              {solutions.map((sol, index) => (
                <div key={index} className='ai-feature-row opacity-0 bg-[#2C2C2E] border border-white/5 rounded-2xl p-5 flex gap-4 items-start shadow-sm hover:border-[#007AFF]/20 transition-all'>
                  <div className='w-10 h-10 rounded-xl bg-[#007AFF]/10 border border-[#007AFF]/20 flex items-center justify-center text-[#007AFF] flex-shrink-0'>
                    <Icon icon={sol.icon} className='w-5.5 h-5.5' />
                  </div>
                  <div>
                    <h4 className='text-white font-bold text-base mb-1'>{sol.title}</h4>
                    <p className='text-slate-300 text-xs font-light leading-relaxed'>{sol.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Client Tech Picture & Core Highlights */}
          <div className='lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-8 items-center bg-[#2C2C2E] border border-white/5 p-6 rounded-[24px] shadow-lg'>
            
            <div className='space-y-4 flex-1 w-full'>
              <h4 className='text-lg font-bold text-white mb-2'>
                Why Choose <span className='text-[#007AFF]'>Digital Videos AI Labs</span>?
              </h4>
              
              <div className='flex items-start gap-3'>
                <div className='p-2 rounded-lg bg-[#007AFF]/10 border border-[#007AFF]/20 text-[#007AFF] mt-0.5 flex-shrink-0'>
                  <Icon icon="tabler:shield-check" className="w-5 h-5" />
                </div>
                <div>
                  <h5 className='text-white font-bold text-sm'>25+ Years Trusted Credibility</h5>
                  <p className='text-slate-350 text-xs leading-relaxed font-light'>Established legacy in media, institutional communications, and tech integration.</p>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <div className='p-2 rounded-lg bg-[#34C759]/10 border border-[#34C759]/20 text-[#34C759] mt-0.5 flex-shrink-0'>
                  <Icon icon="tabler:rocket" className="w-4 h-4" />
                </div>
                <div>
                  <h5 className='text-white font-bold text-sm'>Full-Stack AI & Automation</h5>
                  <p className='text-slate-350 text-xs leading-relaxed font-light'>From custom LLMs and RAG pipelines to ERPs, CRMs, and web platforms.</p>
                </div>
              </div>
            </div>

            {/* 3D Client Tech Image */}
            <div className='w-40 h-40 rounded-2xl overflow-hidden shadow-md border border-white/10 bg-[#1C1C1E] p-2 flex-shrink-0 transform hover:scale-105 transition-transform'>
              <img
                src='/images/client/client_tech.png'
                alt='Client interacting with technology happily'
                className='w-full h-full object-cover rounded-xl'
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default AILabs
