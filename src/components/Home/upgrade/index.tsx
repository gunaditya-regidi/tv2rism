import { upgradeData } from '@/app/api/data'
import Image from 'next/image'
import { Icon } from '@iconify/react'

const Upgrade = () => {
  return (
    <section className='md:pt-20 pt-0 pb-20' id='upgrade'>
      <div className='container px-4'>
        <div className='grid lg:grid-cols-2 sm:gap-0 gap-10 items-center'>
          <div>
            <p className='text-primary sm:text-28 text-18 mb-3'>Your Story. Our Screen.</p>
            <h2 className='text-white sm:text-40 text-30 font-medium mb-5'>
              Everyone`s Inspiration.
            </h2>
            <p className='text-muted/60 text-18 mb-7'>
              TV2RISM brings real people, untold stories, and forgotten places into the spotlight.
              From villages to cities — we showcase what truly matters.
            </p>
            <div className='grid sm:grid-cols-2 lg:w-70% sm:gap-10 gap-5'>
              {upgradeData.map((item, index) => (
                <div key={index} className='flex gap-3 items-start'>
                  <div className='flex-shrink-0 mt-1'>
                    <Icon
                      icon='la:check-circle-solid'
                      width='24'
                      height='24'
                      className='text-white group-hover:text-primary'
                    />
                  </div>
                  <div className='flex-1'>
                    <h4 className='text-18 text-muted/60 leading-relaxed'>{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className=''>
              <Image
                src='/images/upgrade/mckp.png'
                alt='image'
                width={625}
                height={580}
                className='-mr-5'
              />
            </div>
          </div>

          {/* Removed stray absolute element that overlapped following sections */}
        </div>
      </div>
    </section>
  )
}

export default Upgrade