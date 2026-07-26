'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { ottFeatures } from '@/app/api/data'
import { animate } from 'animejs'

interface PlaybackPin {
  id: number
  top: string
  left: string
  title: string
  detail: string
}

const playbackPinsData: PlaybackPin[] = [
  { id: 1, top: '15%', left: '78%', title: 'Adaptive Bitrate Track', detail: 'HLS adaptive transcoding automatically toggles streams from 1080p to 4K based on local bandwidth.' },
  { id: 2, top: '75%', left: '25%', title: 'Subtitle OCR Sync', detail: 'AI auto-generates multi-lingual regional subtitles directly embedded into index files.' }
]

const OttFlagship = () => {
  const [activePin, setActivePin] = useState<PlaybackPin | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate('.ott-teaser-element', {
              opacity: [0, 1],
              translateY: [35, 0],
              duration: 850,
              easing: 'easeOutQuad'
            })

            animate('.ott-3d-mockup', {
              rotateX: [8, 0],
              rotateY: [10, 0],
              translateZ: [-30, 0],
              opacity: [0, 1],
              duration: 1200,
              easing: 'easeOutExpo'
            })

            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )

    const element = document.querySelector('#ott-flagship')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (activePin) {
      animate('.ott-pin-tooltip', {
        opacity: [0, 1],
        scale: [0.95, 1],
        translateY: [8, 0],
        duration: 300,
        easing: 'easeOutQuad'
      })
    }
  }, [activePin])

  return (
    <section id='ott-flagship' className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#F5F5F5] overflow-hidden'>
      
      {/* Nixtio Dark Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#0A0A0A] p-6 sm:p-12 shadow-2xl z-10'>
        
        {/* Background ambient light */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#007AFF]/5 rounded-full blur-[200px] pointer-events-none'></div>

        {/* Layout Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center'>
          
          {/* Left Block: Info & Features */}
          <div className='lg:col-span-6 space-y-8 ott-teaser-element opacity-0'>
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-sm font-semibold backdrop-blur-md uppercase tracking-wider shadow-sm'>
              <Icon icon="tabler:device-tv" className="w-4 h-4 text-white animate-pulse" />
              <span>Flagship Streaming Product</span>
            </div>
            <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
              TV2RISM <br />
              <span className='bg-gradient-to-r from-[#007AFF] to-[#5856D6] bg-clip-text text-transparent'>OTT Platform</span>
            </h2>
            <p className='text-slate-400 text-base leading-relaxed font-light'>
              A state-of-the-art regional streaming ecosystem delivering Web Series, Documentaries, Cultural Temples, Talk Shows, and Live Events. Designed for high accessibility and premium visual discovery.
            </p>

            {/* Platform Features Bento Grid (glass-card style) */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {ottFeatures.slice(0, 4).map((feat, index) => (
                <div key={index} className='glass-card rounded-2xl p-4 flex gap-3.5 items-start bg-white/5 border-white/10 shadow-sm'>
                  <div className='w-8 h-8 rounded-lg bg-[#007AFF]/10 border border-[#007AFF]/25 flex items-center justify-center text-[#007AFF] flex-shrink-0'>
                    <Icon icon={feat.icon} className="w-4.5 h-4.5" />
                  </div>
                  <div className='text-xs'>
                    <h3 className='text-white font-extrabold mb-1'>{feat.title}</h3>
                    <p className='text-slate-400 leading-normal font-light'>{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className='flex flex-wrap gap-4 pt-2'>
              <Link
                href="/ott"
                className='inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all'
              >
                <Icon icon="tabler:player-play" className="w-4 h-4" />
                <span>Launch OTT Web App</span>
              </Link>
              
              <a
                href="/TV2RISM OTT.apk"
                download="TV2RISM OTT.apk"
                className='inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/15 font-bold text-sm transition-all shadow-sm'
              >
                <Icon icon="tabler:brand-android" className="w-4.5 h-4.5 text-[#007AFF]" />
                <span>Download Android APK</span>
              </a>
            </div>

          </div>

          {/* Right Block: Cinematic UI Preview & Visual 3D OTT Character */}
          <div className='lg:col-span-6 space-y-6'>
            
            {/* Cinematic Mockup (Safari app window glass layout) */}
            <div className='relative group ott-3d-mockup opacity-0 translate-y-8'>
              <div className='absolute -inset-1 bg-gradient-to-r from-[#007AFF] to-[#5856D6] rounded-3xl blur-[12px] opacity-10 group-hover:opacity-20 transition-all duration-500' />
              
              <div className='relative glass-card rounded-3xl overflow-visible shadow-xl p-4 sm:p-5 bg-white/5 border-white/10'>
                
                {/* macOS control buttons */}
                <div className='flex items-center justify-between border-b border-white/10 pb-3 mb-4'>
                  <div className='flex items-center gap-1.5'>
                    <span className='w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E] block' />
                    <span className='w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123] block' />
                    <span className='w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29] block' />
                    <span className='text-[10px] text-slate-500 font-mono ml-2'>tv2rism.com/ott-preview</span>
                  </div>
                </div>

                {/* Mockup Video Frame */}
                <div className='aspect-video w-full rounded-xl overflow-visible bg-slate-950 relative group/video border border-white/10 shadow-inner'>
                  
                  {/* Interactive Plus-Pins */}
                  {playbackPinsData.map((pin) => (
                    <button
                      key={pin.id}
                      onMouseEnter={() => setActivePin(pin)}
                      onMouseLeave={() => setActivePin(null)}
                      style={{ top: pin.top, left: pin.left }}
                      className={`absolute w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all shadow-md z-30 ${
                        activePin?.id === pin.id 
                          ? 'bg-[#007AFF] text-white scale-110' 
                          : 'bg-white text-[#007AFF] border border-[#E5E5EA] hover:bg-[#F5F5F7]'
                      }`}
                    >
                      <span className='absolute w-full h-full rounded-full bg-[#007AFF]/40 animate-ping opacity-25'></span>
                      +
                    </button>
                  ))}

                  <div className='absolute inset-0 bg-black/30 flex items-center justify-center z-10 rounded-xl group-hover/video:bg-black/15 transition-all'>
                    <Link 
                      href="/ott"
                      className='w-14 h-14 rounded-full bg-[#007AFF] text-white flex items-center justify-center shadow-lg transform group-hover/video:scale-110 transition-all'
                    >
                      <Icon icon="tabler:player-play-filled" className="w-6 h-6 text-white" />
                    </Link>
                  </div>
                  <img
                    src='https://img.youtube.com/vi/fcLSGkrGAgg/maxresdefault.jpg'
                    alt='TV2RISM OTT player layout preview'
                    className='w-full h-full object-cover rounded-xl'
                  />
                  <div className='absolute bottom-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-black/60 text-[10px] text-sky-400 font-semibold border border-sky-500/20'>
                    Featured: Chandanotsavam
                  </div>

                  {/* Hotspot details tooltip overlay */}
                  {activePin && (
                    <div className='ott-pin-tooltip absolute top-4 left-4 max-w-[200px] bg-white border border-[#E5E5EA] rounded-xl p-3 shadow-lg z-40 opacity-0'>
                      <h4 className='font-bold text-[#1C1C1E] text-[11px] mb-0.5'>{activePin.title}</h4>
                      <p className='text-[9px] text-[#8E8E93] leading-normal font-light'>{activePin.detail}</p>
                    </div>
                  )}

                </div>

                {/* Mockup Bottom Categories */}
                <div className='mt-4 space-y-2.5'>
                  <div className='flex items-center justify-between text-xs text-slate-400'>
                    <span className='font-bold text-white'>Browse Web Series</span>
                    <Link href="/ott" className='text-[10px] text-[#007AFF] hover:underline font-semibold'>View All</Link>
                  </div>
                  <div className='grid grid-cols-3 gap-2'>
                    <div className='bg-white/5 rounded-xl p-1.5 text-center text-[9px] border border-white/10 hover:border-[#007AFF]/25 transition-all cursor-pointer'>
                      <div className='h-8 bg-white/5 rounded-lg border border-white/10 mb-1 flex items-center justify-center'>
                        <Icon icon="tabler:music" className="text-[#007AFF] w-4 h-4" />
                      </div>
                      <span className='text-white block truncate font-bold'>AI Songs</span>
                    </div>
                    <div className='bg-white/5 rounded-xl p-1.5 text-center text-[9px] border border-white/10 hover:border-[#007AFF]/25 transition-all cursor-pointer'>
                      <div className='h-8 bg-white/5 rounded-lg border border-white/10 mb-1 flex items-center justify-center'>
                        <Icon icon="tabler:mask" className="text-[#007AFF] w-4 h-4" />
                      </div>
                      <span className='text-white block truncate font-bold'>Meelo Nenu</span>
                    </div>
                    <div className='bg-white/5 rounded-xl p-1.5 text-center text-[9px] border border-white/10 hover:border-[#007AFF]/25 transition-all cursor-pointer'>
                      <div className='h-8 bg-white/5 rounded-lg border border-white/10 mb-1 flex items-center justify-center'>
                        <Icon icon="tabler:building-arch" className="text-[#007AFF] w-4 h-4" />
                      </div>
                      <span className='text-white block truncate font-bold'>Sannidhanam</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Visual 3D Character Relaxing & Watching OTT */}
            <div className='glass-card rounded-3xl p-4 flex items-center gap-5 bg-white/5 border-white/10 shadow-sm'>
              <div className='w-24 h-24 rounded-2xl overflow-hidden shadow-md bg-zinc-900 p-1.5 flex-shrink-0'>
                <img
                  src='/images/client/client_ott.png'
                  alt='Client enjoying streaming videos happily'
                  className='w-full h-full object-cover rounded-xl'
                />
              </div>
              <div className='text-xs'>
                <h4 className='font-bold text-white mb-1'>Relaxing Entertainment</h4>
                <p className='text-slate-400 font-light leading-normal'>Our client relaxes at home, streaming high-definition cultural series, travel logs, and live events seamlessly.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default OttFlagship
