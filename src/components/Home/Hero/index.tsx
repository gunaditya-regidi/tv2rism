'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { animate, stagger } from 'animejs'

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Reveal animations on mount matching Nixtio's transitions
    animate('.nixtio-fade-up', {
      opacity: [0, 1],
      translateY: [40, 0],
      duration: 1000,
      delay: stagger(120, { start: 200 }),
      easing: 'easeOutQuart'
    })
  }, [])

  // Magnetic button attraction physics
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    animate(e.currentTarget, {
      translateX: x * 0.35,
      translateY: y * 0.35,
      duration: 100,
      easing: 'easeOutQuad'
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    animate(e.currentTarget, {
      translateX: 0,
      translateY: 0,
      duration: 450,
      easing: 'easeOutElastic(1, 0.7)'
    })
  }

  return (
    <section
      ref={heroRef}
      className='relative w-full min-h-[95vh] pt-[95px] px-2.5 sm:px-4 pb-2.5 bg-[#F5F5F5] overflow-hidden flex flex-col justify-stretch'
      id='main-banner'
    >
      {/* Nixtio Black Rounded Container */}
      <div className='relative w-full flex-1 rounded-[28px] overflow-hidden bg-[#0A0A0A] p-6 sm:p-12 flex flex-col justify-between items-stretch z-10 shadow-2xl'>
        
        {/* Looping video showreel poster background */}
        <div className='absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen'>
          <div className='absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10' />
          <img
            src='https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop'
            alt='Abstract neon loop backdrop'
            className='w-full h-full object-cover'
          />
        </div>

        {/* Top block: Large SVG Logo, description & action links */}
        <div className='relative z-20 flex flex-col lg:flex-row justify-between items-start lg:items-end w-full gap-8 border-b border-white/10 pb-8'>
          
          {/* Nixtio-Style Large Styled TV2RISM Title */}
          <div className='nixtio-fade-up opacity-0 w-full max-w-2xl'>
            <h1 className='font-black text-white tracking-tight uppercase leading-none'>
              <span className='block text-5xl sm:text-7xl'>TV2RISM</span>
              <span className='block text-4xl sm:text-6xl mt-1'>Digital Videos AI Labs</span>
            </h1>
          </div>

          {/* Core capability overview */}
          <div className='nixtio-fade-up opacity-0 max-w-sm lg:text-right lg:ml-auto'>
            <p className='text-white text-base sm:text-lg font-bold leading-snug tracking-tight'>
              Custom branding, web & app design, development, 3D solutions.
            </p>
            <div className='flex gap-4 mt-4 lg:justify-end flex-wrap'>
              <Link
                href='/services'
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className='inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0A0A0A] hover:bg-[#F5F5F5] font-extrabold text-xs uppercase tracking-wider transition-all'
              >
                <span>Services Portfolio</span>
                <Icon icon="tabler:arrow-right" className="w-4 h-4 text-[#007AFF]" />
              </Link>

              <Link
                href='/ott'
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className='inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/15 font-extrabold text-xs uppercase tracking-wider transition-all'
              >
                <Icon icon="tabler:device-tv" className="w-4 h-4 text-sky-400" />
                <span>Launch OTT App</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Mid block: Nixtio Stats Row */}
        <div className='relative z-20 grid grid-cols-2 md:grid-cols-4 gap-6 py-12 nixtio-fade-up opacity-0 border-b border-white/10'>
          <div>
            <span className='text-[10px] uppercase font-mono font-bold text-white/40 tracking-wider block mb-1'>legacy</span>
            <span className='text-white font-extrabold text-xl sm:text-2xl'>25+ Years Experience</span>
          </div>
          <div>
            <span className='text-[10px] uppercase font-mono font-bold text-white/40 tracking-wider block mb-1'>companies served</span>
            <span className='text-white font-extrabold text-xl sm:text-2xl'>50+ Companies</span>
            <span className='text-white/40 text-[9px] font-mono block mt-0.5'>Public, Private &amp; NGO&apos;s</span>
          </div>
          <div>
            <span className='text-[10px] uppercase font-mono font-bold text-white/40 tracking-wider block mb-1'>projects</span>
            <span className='text-white font-extrabold text-xl sm:text-2xl'>150+ Finished Sites</span>
          </div>
          <div>
            <span className='text-[10px] uppercase font-mono font-bold text-white/40 tracking-wider block mb-1'>recognition</span>
            <span className='text-white font-extrabold text-xl sm:text-2xl'>AP Government Award</span>
          </div>
        </div>

        {/* Bottom block: Giant Nixtio Hero Statement */}
        <div className='relative z-20 pt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 nixtio-fade-up opacity-0'>
          
          <div className='max-w-2xl'>
            <h2 className='text-2xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight mb-3'>
              We create digital brands that stand out and scale up.
            </h2>
            <p className='text-white/60 text-xs sm:text-sm font-light leading-relaxed'>
              Through bespoke design, development, and animation that turn visitors into buyers, leads into returning clients, and startups into success stories.
            </p>
          </div>

          {/* Quick interactive links badge */}
          <div className='inline-flex items-center gap-4 text-xs font-mono font-bold text-white/40'>
            <div className='flex items-center gap-1.5'>
              <span className='w-2 h-2 rounded-full bg-[#34C759] block animate-pulse' />
              <span>Available for Hire</span>
            </div>
            <span>•</span>
            <span>Secured Backend</span>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
