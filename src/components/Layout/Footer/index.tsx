'use client'
import React, { FC } from 'react'
import Link from 'next/link'
import { headerData } from '../Header/Navigation/menuData'
import { contactInfo } from '@/app/api/data'
import { Icon } from '@iconify/react'
import Logo from '../Header/Logo'
import { usePathname } from 'next/navigation'

const Footer: FC = () => {
  const pathname = usePathname()
  if (pathname === '/') return null

  return (
    <footer id="footer" className="relative bg-slate-100 border-t border-slate-200 text-slate-700 pt-20 pb-10">
      
      {/* Decorative Wave Divider at Top */}
      <div className="absolute top-0 left-0 right-0 h-4 overflow-hidden pointer-events-none transform -translate-y-[15px]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-4 text-slate-100 fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-10 pb-16">
          
          {/* Brand Info & Socials */}
          <div className="lg:col-span-4 sm:col-span-6 space-y-6">
            <Logo />
            <p className="text-sm text-slate-650 leading-relaxed max-w-md font-light">
              TV2RISM — AI • Media • Technology. Powered by <strong className="text-sky-600 font-bold">Digital Videos AI Labs</strong> with 25+ years of enterprise innovation and media production excellence.
            </p>
            
            <div className="flex gap-3.5 items-center">
              <Link href="https://www.facebook.com/tv2rism" className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-500/50 hover:bg-sky-50/20 transition-all shadow-sm">
                <Icon icon="fa6-brands:facebook-f" width="18" height="18" />
              </Link>
              <Link href="https://www.instagram.com/tv2rism" className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-500/50 hover:bg-sky-50/20 transition-all shadow-sm">
                <Icon icon="fa6-brands:instagram" width="18" height="18" />
              </Link>
              <Link href="https://twitter.com/tv2rism" className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-500/50 hover:bg-sky-50/20 transition-all shadow-sm">
                <Icon icon="fa6-brands:x-twitter" width="18" height="18" />
              </Link>
              <Link href="https://www.youtube.com/@tv2rismdigitalvideos" className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-500/50 hover:bg-sky-50/20 transition-all shadow-sm">
                <Icon icon="fa6-brands:youtube" width="18" height="18" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 sm:col-span-6 space-y-4">
            <h4 className="text-slate-900 font-extrabold text-base mb-4">Navigation</h4>
            <ul className="space-y-3 text-sm">
              {headerData.map((item, index) => (
                <li key={index}>
                  <Link href={item.href} className="text-slate-650 hover:text-sky-600 transition-colors flex items-center gap-1.5 font-light">
                    <Icon icon="tabler:chevron-right" className="w-3.5 h-3.5 text-sky-500" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Portfolio Quick Routing */}
          <div className="lg:col-span-3 sm:col-span-6 space-y-4">
            <h4 className="text-slate-900 font-extrabold text-base mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services/ai-solutions" className="text-slate-650 hover:text-sky-600 transition-colors flex items-center gap-1.5 font-light">
                  <Icon icon="tabler:brain" className="w-3.5 h-3.5 text-sky-500" />
                  <span>Artificial Intelligence</span>
                </Link>
              </li>
              <li>
                <Link href="/services/software-dev" className="text-slate-650 hover:text-sky-600 transition-colors flex items-center gap-1.5 font-light">
                  <Icon icon="tabler:code" className="w-3.5 h-3.5 text-sky-500" />
                  <span>Software Development</span>
                </Link>
              </li>
              <li>
                <Link href="/services/web-dev" className="text-slate-650 hover:text-sky-600 transition-colors flex items-center gap-1.5 font-light">
                  <Icon icon="tabler:world-code" className="w-3.5 h-3.5 text-sky-500" />
                  <span>Website Development</span>
                </Link>
              </li>
              <li>
                <Link href="/services/media-production" className="text-slate-650 hover:text-sky-600 transition-colors flex items-center gap-1.5 font-light">
                  <Icon icon="tabler:video" className="w-3.5 h-3.5 text-sky-500" />
                  <span>Media Production</span>
                </Link>
              </li>
              <li>
                <Link href="/services/event-tech" className="text-slate-650 hover:text-sky-600 transition-colors flex items-center gap-1.5 font-light">
                  <Icon icon="tabler:antenna" className="w-3.5 h-3.5 text-sky-500" />
                  <span>Event Technology</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Official Map link */}
          <div className="lg:col-span-3 sm:col-span-6 space-y-4">
            <h4 className="text-slate-900 font-extrabold text-base mb-4">Contact Office</h4>
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sky-600 flex-shrink-0">
                    <Icon icon={item.icon} width="16" height="16" />
                  </div>
                  <Link href={item.href} className="text-slate-650 hover:text-sky-600 text-sm transition-colors font-medium">
                    {item.value}
                  </Link>
                </div>
              ))}
            </div>
            
            <div className="pt-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Headquarters</span>
              <span className="text-xs text-slate-650 leading-relaxed font-light block">
                Visakhapatnam, Andhra Pradesh, India
              </span>
            </div>
          </div>

        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-6 text-center text-xs text-slate-500 flex flex-wrap items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} TV2RISM & Digital Videos AI Labs. All Rights Reserved.</p>
          <Link target="_blank" href="https://digitalvideosmsme.com/" className="text-slate-500 hover:text-sky-600 transition-colors font-bold">
            Powered by Digital Videos MSME (20+ Years Credibility)
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
