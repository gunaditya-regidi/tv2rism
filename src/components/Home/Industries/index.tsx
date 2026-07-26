'use client'
import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import { animate, stagger } from 'animejs'

const Industries = () => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate('.tall-industry-card', {
              opacity: [0, 1],
              translateY: [35, 0],
              delay: stagger(120),
              duration: 900,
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

  return (
    <section 
      ref={sectionRef} 
      id='industries' 
      className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden'
    >
      {/* Nixtio Dark iOS Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 border border-white/10 shadow-2xl z-10'>
        
        {/* Soft background glows */}
        <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#34C759]/5 rounded-full blur-[140px] pointer-events-none' />

        {/* Section Header */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-16'>
          <div className='md:col-span-6'>
            <span className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-bold uppercase tracking-wider mb-4'>
              <Icon icon="tabler:rocket" className="w-3.5 h-3.5 text-[#34C759]" />
              Operational Results
            </span>
            <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
              Why We Deliver <br />Proven Growth
            </h2>
          </div>
          <div className='md:col-span-6 text-left md:text-right md:max-w-md md:ml-auto'>
            <p className='text-slate-300 text-sm leading-relaxed font-light'>
              AI-driven autonomous workflows and media platforms from Digital Videos AI Labs address the challenges of legacy scaling, reducing overheads, and maximizing performance.
            </p>
          </div>
        </div>

        {/* Three Tall Cards (AeroSense bottom grid style in iOS Dark Group Colors) */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          
          {/* Card 1 */}
          <div className='tall-industry-card bg-[#2C2C2E] border border-white/5 rounded-3xl pt-8 px-6 shadow-xl flex flex-col justify-between overflow-hidden opacity-0 h-[420px] transition-transform duration-500 hover:scale-[1.01] hover:border-white/10'>
            <div>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-white font-black text-xl leading-tight'>
                  AI-assisted <br />solution
                </h3>
                <span className='text-2xl font-black text-[#34C759] font-mono'>1.</span>
              </div>
              <p className='text-slate-300 text-xs leading-relaxed font-light'>
                AI solutions reduce maintenance and administration costs, increase data tag accuracy, and save time by eliminating manual inputs in hard-to-reach database systems.
              </p>
            </div>
            
            {/* Cropped Image Box at bottom-left */}
            <div className='w-full h-36 rounded-t-2xl overflow-hidden mt-6 shadow-inner border border-white/10'>
              <img 
                src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop' 
                alt='Analytics visualization' 
                className='w-full h-full object-cover opacity-90' 
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className='tall-industry-card bg-[#2C2C2E] border border-white/5 rounded-3xl pt-8 px-6 shadow-xl flex flex-col justify-between overflow-hidden opacity-0 h-[420px] transition-transform duration-500 hover:scale-[1.01] hover:border-white/10'>
            <div>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-white font-black text-xl leading-tight'>
                  Safety and <br />Time Efficiency
                </h3>
                <span className='text-2xl font-black text-[#34C759] font-mono'>2.</span>
              </div>
              <p className='text-slate-300 text-xs leading-relaxed font-light'>
                Autonomous pipelines eliminate the need for manual task verification in complex projects, speeding up invoice sync, deployment, and live streaming workflows.
              </p>
            </div>
            
            {/* Cropped Image Box at bottom-left */}
            <div className='w-full h-36 rounded-t-2xl overflow-hidden mt-6 shadow-inner border border-white/10'>
              <img 
                src='https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop' 
                alt='Workspace efficiency' 
                className='w-full h-full object-cover opacity-90' 
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className='tall-industry-card bg-[#2C2C2E] border border-white/5 rounded-3xl pt-8 px-6 shadow-xl flex flex-col justify-between overflow-hidden opacity-0 h-[420px] transition-transform duration-500 hover:scale-[1.01] hover:border-white/10'>
            <div>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-white font-black text-xl leading-tight'>
                  Data Quality <br />and Visualization
                </h3>
                <span className='text-2xl font-black text-[#34C759] font-mono'>3.</span>
              </div>
              <p className='text-slate-300 text-xs leading-relaxed font-light'>
                High-quality telemetry and real-time visualization dashboards allow for more precise and detailed campaign analysis, reporting directly to management systems.
              </p>
            </div>
            
            {/* Cropped Image Box at bottom-left */}
            <div className='w-full h-36 rounded-t-2xl overflow-hidden mt-6 shadow-inner border border-white/10'>
              <img 
                src='https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=400&auto=format&fit=crop' 
                alt='Data dashboard visual representation' 
                className='w-full h-full object-cover opacity-90' 
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Industries
