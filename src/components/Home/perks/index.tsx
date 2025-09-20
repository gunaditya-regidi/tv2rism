import { perksData } from '@/app/api/data'
import Image from 'next/image'

const Perks = () => {
  return (
    <section className='pb-28 pt-28 relative'>
      <div className='container px-4 relative z-2'>
        <div className='text-center'>
          <p className="text-muted sm:text-28 text-18 mb-4 pb-6 relative after:content-[''] after:w-8 after:h-0.5 after:bg-primary after:absolute after:bottom-0 after:left-1/2">
            Future <span className='text-primary'>Enhancements</span>
          </p>
          <h2 className='text-white sm:text-40 text-30 font-medium'>
            Be the first to experience our TV2<span className='text-primary'>RISM</span> Academy!
          </h2>
          <div className='mt-16 border border-border/20 py-20 px-20 rounded-3xl sm:bg-perk bg-dark_grey/35 lg:bg-bottom bg-center bg-no-repeat relative'>
            <div className='grid lg:grid-cols-3 sm:grid-cols-2 gap-16'>
              <div className='text-center relative'>
                <div className='bg-primary/25 backdrop-blur-xs p-4 rounded-full w-fit mx-auto mb-5'>
                  <Image
                    src='/images/perks/icon-academy.svg'
                    alt='Digital University'
                    width={44}
                    height={44}
                  />
                </div>
                <h4 className='text-white text-28 mb-8 leading-tight'>
                  Digital Media University
                </h4>
                <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm text-muted/60 text-18 leading-relaxed'>
                  Online courses for film making, documentary creation, and video production with certified instructors.
                </div>
              </div>
              
              <div className='text-center relative lg:mt-'>
                <div className='bg-primary/25 backdrop-blur-xs p-4 rounded-full w-fit mx-auto mb-5'>
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 7H5C3.89543 7 3 7.89543 3 9V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V9C21 7.89543 20.1046 7 19 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 9L12 14L21 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 4H16V7H8V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4 className='text-white text-28 mb-8 leading-tight'>
                  Professional Training Hub
                </h4>
                <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm text-muted/60 text-18 leading-relaxed'>
                  Modern training center with professional cameras, lighting, and editing equipment for learning film production.
                </div>
              </div>
              
              <div className='text-center relative'>
                <div className='bg-primary/25 backdrop-blur-xs p-4 rounded-full w-fit mx-auto mb-5'>
                  <Image
                    src='/images/perks/icon-support.svg'
                    alt='Corporate Solutions'
                    width={44}
                    height={44}
                  />
                </div>
                <h4 className='text-white text-28 mb-8 leading-tight'>
                  Corporate & Industry Profiles
                </h4>
                <div className='bg-white/5 rounded-xl p-4 backdrop-blur-sm text-muted/60 text-18 leading-relaxed'>
                  Professional video production for companies including promotional videos and business documentaries.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='bg-linear-to-br from-tealGreen to-charcoalGray sm:w-50 w-96 z-0 sm:h-50 h-96 rounded-full sm:-bottom-80 bottom-0 blur-400 absolute sm:-left-48 opacity-60'></div>
    </section>
  )
}

export default Perks