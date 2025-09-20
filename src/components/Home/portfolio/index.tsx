'use client'
import Image from 'next/image'
import { portfolioData } from '@/app/api/data'
import { motion } from 'framer-motion'

const Portfolio = () => {
  return (
    <section className='md:pt-30 sm:pt-28 pt-12' id='portfolio'>
      <div className='container px-4 sm:px-6'>
        <div className='grid lg:grid-cols-2 items-center gap-20'>
          <motion.div
            whileInView={{ y: 0, opacity: 1 }}
            initial={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.6 }}
            className='lg:-ml-32'>
            <Image
              src='/images/portfolio/wbo.png'
              alt='Crypto Portfolio'
              width={780}
              height={700}
            />
          </motion.div>

          <motion.div
            whileInView={{ y: 0, opacity: 1 }}
            initial={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.6 }}>
            <p className='sm:text-28 text-18 text-muted mb-4'>
            TV2RISM<span className='text-primary'> Web Originals</span>
            </p>
            <h2 className='text-white sm:text-40 text-30 mb-4 font-medium'>
            Explore the Pulse of India — One Story at a 
              <span className='text-primary'>Time.</span>!
            </h2>
            <p className='text-muted/60 text-18'>
            TV2RISM Web Originals bring you authentic, untold, and inspiring narratives from every corner of the country,
              <br className='md:block hidden' /> from grassroots heroes to divine journeys, child prodigies to thriving townships.
            </p>

            <table className='w-full sm:w-[80%]'>
              <tbody>
                {portfolioData.map((item, index) => (
                  <tr key={index} className='border-b border-dark_border/10'>
                    <td className='py-5'>
                      <div className='bg-primary/20 p-4 rounded-full w-fit'>
                        <h4 className='font-size-35 text-white'>
                          <b>{item.number}</b>
                        </h4>
                      </div>
                    </td>
                    <td className='py-5'>
                      <h4 className='text-muted sm:text-28 text-22 ml-5'>
                        {item.title}
                      </h4>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
