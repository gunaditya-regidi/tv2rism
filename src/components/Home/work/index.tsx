'use client'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Icon } from '@iconify/react'

interface PortfolioItem {
  id: number
  title: string
  category: string
  tags: string[]
  img: string
  color: string
}

const portfolioList: PortfolioItem[] = [
  {
    id: 1,
    title: 'Regional Cultural OTT Launch',
    category: 'Streaming & Media Platforms',
    tags: ['Next.js', 'AI Transcode', 'AWS Cloudfront'],
    img: '/images/work/img-work-with-us1.png',
    color: '#007AFF'
  },
  {
    id: 2,
    title: 'Enterprise AI Logistics Resource Sync',
    category: 'AI Labs & Custom Software',
    tags: ['Python (Django)', 'LangChain RAG', 'PostgreSQL'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    color: '#5856D6'
  }
]

const Work = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section className='relative w-full px-2.5 sm:px-4 py-2.5 bg-[#000000] overflow-hidden' id='work'>
      
      {/* Nixtio Dark iOS Panel Container */}
      <div className='relative w-full rounded-[28px] overflow-hidden bg-[#1C1C1E] p-6 sm:p-12 border border-white/10 shadow-2xl z-10'>
        
        {/* Header Block matching Outcrowd portfolio grids */}
        <div ref={ref} className='flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6'>
          <div>
            <span className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-xs font-semibold mb-4 backdrop-blur-md uppercase tracking-wider'>
              <Icon icon="tabler:briefcase" className="w-3.5 h-3.5" />
              Selected Portfolio
            </span>
            <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
              Outcrowd Style <br />Portfolio & Case Studies
            </h2>
          </div>
          <p className='text-slate-300 text-sm md:text-base font-light max-w-sm text-left md:text-right md:ml-auto leading-relaxed'>
            We build and design high-performance digital projects that combine visual elegance with robust enterprise architecture.
          </p>
        </div>

        {/* Outcrowd Case Studies Horizontal Panels Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {portfolioList.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: idx * 0.15, easing: 'easeOutQuad' }}
              className='group bg-[#2C2C2E] border border-white/5 rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between h-[520px]'
            >
              {/* Image Frame with Zoom scale-up transitions */}
              <div className='relative w-full h-[280px] bg-slate-900 overflow-hidden border-b border-white/5'>
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className='object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90'
                  unoptimized={item.img.startsWith('http')}
                />
                <div className='absolute top-5 left-5 z-20 px-3 py-1 rounded-full bg-[#1C1C1E] text-white text-[10px] font-mono font-bold border border-white/10 shadow-sm uppercase tracking-wider'>
                  {item.category}
                </div>
              </div>

              {/* Text Description Box */}
              <div className='p-8 flex flex-col justify-between flex-1 bg-[#2C2C2E]'>
                <div>
                  <h3 className='text-white font-black text-2xl mb-3 leading-snug group-hover:text-[#007AFF] transition-colors'>
                    {item.title}
                  </h3>
                  
                  {/* Category tags */}
                  <div className='flex flex-wrap gap-2.5 mt-4'>
                    {item.tags.map((tag, i) => (
                      <span key={i} className='px-3 py-1 rounded-xl bg-[#1C1C1E] border border-white/5 text-slate-300 font-mono text-[10px] shadow-inner'>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Interactive CTA Link */}
                <div className='pt-6 border-t border-white/5 flex items-center justify-between'>
                  <span className='text-xs text-slate-400 font-semibold'>Case Study details welcome</span>
                  <Link
                    href='/services'
                    className='inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm'
                    style={{ backgroundColor: item.color }}
                  >
                    <span>View Project</span>
                    <Icon icon="tabler:arrow-right" className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Work
