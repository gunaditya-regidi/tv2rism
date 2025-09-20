import React, { FC } from 'react'
import Link from 'next/link'
import { headerData } from '../Header/Navigation/menuData'
import { contactInfo } from '@/app/api/data'
import { Icon } from '@iconify/react'
import Logo from '../Header/Logo'

const Footer: FC = () => {
  return (
    <footer id="footer" className='pt-16 bg-darkmode'>
      <div className='container px-4'>
        <div className='grid grid-cols-1 sm:grid-cols-12 lg:gap-20 md:gap-6 sm:gap-12 gap-6  pb-16'>
          <div className='lg:col-span-4 md:col-span-6 col-span-6'>
            <Logo />
            <div className='flex gap-6 items-center mt-8 relative z-1'>
              <Link href='https://www.facebook.com/tv2rism' className='group'>
                <Icon
                  icon='fa6-brands:facebook-f'
                  width='24'
                  height='24'
                  className='text-white group-hover:text-primary'
                />
              </Link>
              <Link href='https://www.instagram.com/tv2rism' className='group'>
                <Icon
                  icon='fa6-brands:instagram'
                  width='24'
                  height='24'
                  className='text-white group-hover:text-primary'
                />
              </Link>
              <Link href='https://twitter.com/tv2rism' className='group'>
                <Icon
                  icon='fa6-brands:x-twitter'
                  width='24'
                  height='24'
                  className='text-white group-hover:text-primary'
                />
              </Link>
              <Link href='https://www.youtube.com/@tv2rismdigitalvideos' className='group'>
                <Icon
                  icon='fa6-brands:youtube'
                  width='24'
                  height='24'
                  className='text-white group-hover:text-primary'
                />
              </Link>
            </div>
            
            <div className='flex flex-col gap-4 sm:mt-20 mt-12'>
            <h3 className='text-white text-24 font-medium sm:mt-20 mt-12'>
              Contact Information
            </h3>
              {contactInfo.map((item, index) => (
                <div key={index} className='flex items-center gap-3'>
                  <Icon
                    icon={item.icon}
                    width='18'
                    height='18'
                    className='text-primary flex-shrink-0'
                  />
                  <Link
                    href={item.href}
                    className='text-white hover:text-primary text-16 whitespace-nowrap'>
                    {item.value}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className='lg:col-span-2 md:col-span-3 col-span-6'>
            <h4 className='text-white mb-4 font-medium text-24'>Links</h4>
            <ul>
              {headerData.map((item, index) => (
                <li key={index} className='pb-4'>
                  <Link
                    href={item.href}
                    className='text-white hover:text-primary text-17'>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          <div className='lg:col-span-4 md:col-span-4 col-span-6'>
            <h3 className='text-white text-24 font-medium mb-4'>Our Address</h3>
            <div className='relative w-full aspect-square rounded-lg overflow-hidden border border-dark_border/60'>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d215.235379057521!2d83.33095081150529!3d17.743803894860832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1758369758870!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Google Maps Location"
              />
            </div>
          </div>

          
        </div>
        
        {/* Copyright Bottom Bar */}
        <div className='border-t border-dark_border/60 py-6 mt-8'>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8'>
            <h3 className='text-white text-10 font-medium'>
              2025 Copyright | All Rights Reserved TV2RISM |</h3>
            <Link className='text-white text-10 font-medium hover:text-primary' target='_blank' href="https://digitalvideosmsme.com/">Designed by Digital Videos MSME</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
