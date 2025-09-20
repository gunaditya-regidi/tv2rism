'use client'
import Image from 'next/image'
import { timelineData } from '@/app/api/data'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TimeLine = () => {
  const ref = useRef(null)
  const inView = useInView(ref)

  const TopAnimation = {
    initial: { y: '-100%', opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: '-100%', opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  }
  return (
    <section className='md:pt-20 pt-2' id='development'>
      <div className='container lg:px-16 px-4'>
        <div className='text-center'>
          <motion.div
            whileInView={{ y: 0, opacity: 1 }}
            initial={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.6 }}>
            <p className='text-muted sm:text-28 text-18 mb-9'>
            TV2RISM`s Content <span className='text-primary'>Design Workflow</span>
            </p>
            <h2 className='text-white sm:text-40 text-30 font-medium lg:w-80% mx-auto mb-20'>
            From Vision to Viewers : <br></br> The TV2RISM Production Path
            </h2>
          </motion.div>
          <motion.div
            whileInView={{ scale: 1, opacity: 1 }}
            initial={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.6 }}>
            <div className='md:block hidden relative overflow-hidden'>
              <div>
                <Image
                  src='/images/timeline/tim.png'
                  alt='image'
                  width={1220}
                  height={1000}
                  className='w-80% mx-auto'
                />
              </div>
              <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm absolute lg:top-20 top-16 left-1 w-64'>
                <div className='text-left'>
                  <h5 className='text-muted text-24 mb-2'>Concept & Scripting</h5>
                  <p className='text-16 text-muted/60'>
                  Collaborate to shape compelling &apos; storylines or brand narratives
                  </p>
                </div>
              </div>
              <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm absolute lg:top-20 top-16 right-1 w-64'>
                <div className='text-left'>
                  <h5 className='text-muted text-24 mb-2'>Creative Refinement</h5>
                  <p className='text-16 text-muted/60'>
                  Improve visuals, scripts, direction with professional feedback
                  </p>
                </div>
              </div>
              <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm absolute lg:bottom-20 bottom-16 left-2 w-64'>
                <div className='text-left'>
                  <h5 className='text-muted text-24 mb-2'>Promotion & Analytics</h5>
                  <p className='text-16 text-muted/60'>
                  Use social media, reels, and insights to grow your audience
                  </p>
                </div>
              </div>
              <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm absolute lg:bottom-20 bottom-16 right-1 w-64'>
                <div className='text-left'>
                  <h5 className='text-muted text-24 mb-2'>
                  Publishing & Launch
                  </h5>
                  <p className='text-16 text-muted/60'>
                  Distribute via YouTube, local TV, OTT platforms, and more
                  </p>
                </div>
              </div>
            </div>
            <div className='grid sm:grid-cols-2 gap-8 md:hidden'>
              {timelineData.map((item, index) => (
                <div key={index} className='flex items-center gap-6'>
                  <div className='bg-light_grey/45 p-6 rounded-full'>
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={44}
                      height={44}
                    />
                  </div>
                  <div className='text-start'>
                    <h4 className='text-28 text-muted mb-2'>{item.title}</h4>
                    <p className='text-muted/60 text-18'>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TimeLine