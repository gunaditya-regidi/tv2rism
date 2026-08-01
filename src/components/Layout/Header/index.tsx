'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { headerData } from '../Header/Navigation/menuData'
import Logo from './Logo'
import HeaderLink from '../Header/Navigation/HeaderLink'
import MobileHeaderLink from '../Header/Navigation/MobileHeaderLink'
import { Icon } from '@iconify/react'

import { usePathname } from 'next/navigation'

const Header: React.FC = () => {
  const pathname = usePathname()
  const [navbarOpen, setNavbarOpen] = useState(false)
  const [visibleOnHome, setVisibleOnHome] = useState(false)
  const [sticky, setSticky] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    setSticky(window.scrollY >= 40)
    setVisibleOnHome(window.scrollY >= window.innerHeight * 4)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setNavbarOpen(false)
      }
    }

    // Call handleScroll initially to set correct state
    handleScroll()

    window.addEventListener('scroll', handleScroll)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [navbarOpen])

  if (pathname === '/' && !visibleOnHome) return null

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        sticky
          ? 'bg-[#FFFFFF] border-b border-[#E5E5EA] py-3.5 shadow-sm shadow-slate-100/30'
          : 'bg-transparent py-5'
      }`}>
      <div className='container px-4 sm:px-6 mx-auto max-w-7xl'>
        <div className='flex items-center justify-between gap-4'>
          
          <Logo />

          <nav className='hidden lg:flex items-center gap-8 justify-center'>
            {headerData.map((item, index) => (
              <HeaderLink key={index} item={item} />
            ))}
          </nav>

          <div className='hidden sm:flex items-center gap-4'>
            <Link
              href='/contact'
              className='inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] hover:from-[#0062CC] hover:to-[#4B48C8] text-white font-semibold text-xs transition-all shadow-md'>
              <Icon icon="tabler:headset" className="w-4 h-4" />
              <span>Contact Us</span>
            </Link>
          </div>

          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className='block lg:hidden p-2 rounded-lg text-slate-800 bg-white border border-slate-200'
            aria-label='Toggle mobile menu'>
            <Icon icon={navbarOpen ? "tabler:x" : "tabler:menu-2"} className="w-6 h-6 text-[#007AFF]" />
          </button>

        </div>

        {/* Mobile Navigation Menu */}
        {navbarOpen && (
          <div className='fixed inset-0 bg-slate-900/40 z-40' onClick={() => setNavbarOpen(false)} />
        )}
        <div
          ref={mobileMenuRef}
          className={`lg:hidden fixed top-0 right-0 h-full w-full bg-white border-l border-slate-200 shadow-2xl transform transition-transform duration-300 max-w-xs ${
            navbarOpen ? 'translate-x-0' : 'translate-x-full'
          } z-50 p-6`}>
          <div className='flex items-center justify-between border-b border-slate-100 pb-4 mb-6'>
            <Logo />
            <button
              onClick={() => setNavbarOpen(false)}
              className="text-slate-500 hover:text-slate-800"
              aria-label='Close menu'>
              <Icon icon="tabler:x" className="w-6 h-6" />
            </button>
          </div>
          <nav className='flex flex-col gap-4'>
            {headerData.map((item, index) => (
              <MobileHeaderLink key={index} item={item} />
            ))}
            <div className='pt-6 border-t border-slate-100 mt-4'>
              <Link
                href='/contact'
                onClick={() => setNavbarOpen(false)}
                className='flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-semibold text-sm'>
                <span>Contact Us</span>
              </Link>
            </div>
          </nav>
        </div>

      </div>
    </header>
  )
}

export default Header
