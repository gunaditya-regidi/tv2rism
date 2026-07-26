'use client'
import Image from 'next/image'
import { Icon } from '@iconify/react'

const Perks = () => {
  return (
    <section className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden'>
      
      {/* Nixtio Dark Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 shadow-2xl z-10'>
        
        {/* Soft background glows */}
        <div className='absolute bottom-[-10%] left-[-10%] w-[380px] h-[380px] bg-[#007AFF]/10 rounded-full blur-[100px] pointer-events-none' />
        <div className='absolute top-[-10%] right-[-10%] w-[420px] h-[420px] bg-[#5856D6]/8 rounded-full blur-[120px] pointer-events-none' />

        <div className='text-center max-w-3xl mx-auto mb-16'>
          <span className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold mb-4 backdrop-blur-md uppercase tracking-wider'>
            <Icon icon="tabler:school" className="w-4 h-4 text-[#007AFF]" />
            <span>Future Enhancements</span>
          </span>
          <h2 className='text-white text-3xl sm:text-5xl font-black tracking-tight mb-4'>
            Be the first to experience <br />our <span className='bg-gradient-to-r from-[#007AFF] to-[#30B0C7] bg-clip-text text-transparent'>TV2RISM Academy</span>!
          </h2>
          <p className='text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto'>
            Building a dedicated knowledge sharing ecosystem offering certified digital media production, corporate profiling, and full-stack software training programs.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          
          {/* Perk 1 */}
          <div className='text-center bg-[#2C2C2E] border border-white/5 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between h-[360px] relative overflow-hidden group hover:border-[#007AFF]/35 transition-all duration-300 shadow-lg'>
            <div>
              <div className='bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-fit mx-auto mb-6 text-[#007AFF] group-hover:scale-110 transition-transform'>
                <Image
                  src='/images/perks/icon-academy.svg'
                  alt='Digital University'
                  width={36}
                  height={36}
                />
              </div>
              <h4 className='text-white text-xl font-bold mb-4 leading-tight'>
                Digital Media University
              </h4>
              <p className='text-slate-200 text-xs sm:text-sm font-light leading-relaxed'>
                Online courses for film making, documentary creation, and video production with certified instructors.
              </p>
            </div>
            <div className='text-[10px] uppercase font-mono font-bold text-[#007AFF] tracking-wider pt-4 border-t border-white/10'>
              COMING SOON
            </div>
          </div>
          
          {/* Perk 2 */}
          <div className='text-center bg-[#2C2C2E] border border-white/5 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between h-[360px] relative overflow-hidden group hover:border-[#30B0C7]/35 transition-all duration-300 shadow-lg'>
            <div>
              <div className='bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-fit mx-auto mb-6 text-[#30B0C7] flex items-center justify-center group-hover:scale-110 transition-transform' style={{ width: '68px', height: '68px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 7H5C3.89543 7 3 7.89543 3 9V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V9C21 7.89543 20.1046 7 19 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 9L12 14L21 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 4H16V7H8V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className='text-white text-xl font-bold mb-4 leading-tight'>
                Professional Training Hub
              </h4>
              <p className='text-slate-200 text-xs sm:text-sm font-light leading-relaxed'>
                Modern training center with professional cameras, lighting, and editing equipment for learning film production.
              </p>
            </div>
            <div className='text-[10px] uppercase font-mono font-bold text-[#30B0C7] tracking-wider pt-4 border-t border-white/10'>
              COMING SOON
            </div>
          </div>
          
          {/* Perk 3 */}
          <div className='text-center bg-[#2C2C2E] border border-white/5 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between h-[360px] relative overflow-hidden group hover:border-[#5856D6]/35 transition-all duration-300 shadow-lg'>
            <div>
              <div className='bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-fit mx-auto mb-6 text-[#5856D6] group-hover:scale-110 transition-transform'>
                <Image
                  src='/images/perks/icon-support.svg'
                  alt='Corporate Solutions'
                  width={36}
                  height={36}
                />
              </div>
              <h4 className='text-white text-xl font-bold mb-4 leading-tight'>
                Corporate & Industry Profiles
              </h4>
              <p className='text-slate-200 text-xs sm:text-sm font-light leading-relaxed'>
                Professional video production for companies including promotional videos and business documentaries.
              </p>
            </div>
            <div className='text-[10px] uppercase font-mono font-bold text-[#5856D6] tracking-wider pt-4 border-t border-white/10'>
              COMING SOON
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Perks