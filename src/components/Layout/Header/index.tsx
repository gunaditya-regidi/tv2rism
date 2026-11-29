'use client'
import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Icon } from '@iconify/react'

const Header: React.FC = () => {
  const pathname = usePathname()
  const [sticky, setSticky] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentHash, setCurrentHash] = useState('')
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash)
    updateHash()
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  const handleScroll = () => {
    setSticky(window.scrollY >= 30)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [menuOpen])

  // Hide header on OTT standalone view
  if (pathname?.startsWith('/ott')) return null

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Divine Utsav 2027', href: '/thanks-visakha-divine-utsav-2027' },
    { label: 'Explore India', href: '/#explore-india' },
    { label: 'Tourism Videos', href: '/#tourism-videos' },
    { label: 'TV2RISM OTT', href: '/ott' },
    { label: 'AI Labs', href: '/#services' },
    { label: 'Archives', href: '/#archives' },
    { label: 'About Us', href: '/#about' },
    { label: 'Contact', href: '/contact' },
  ]

  const isItemActive = (href: string) => {
    if (href.includes('#')) {
      const hash = href.substring(href.indexOf('#'))
      return pathname === '/' && currentHash === hash
    }
    if (href === '/') {
      return pathname === '/' && (!currentHash || currentHash === '#')
    }
    return pathname?.startsWith(href)
  }

  return (
    <header className={`site-header ${sticky ? 'sticky-scrolled' : ''}`}>
      {/* 1. Top Bar */}
      <div className="header-topbar">
        <div className="topbar-container">
          <div className="topbar-info-item">
            <Icon icon="tabler:map-pin" className="w-3.5 h-3.5 text-[#8f4e15]" />
            <span>Andhra Pradesh</span>
          </div>
          <span className="topbar-center-heading">
            <span>Digital Videos AI Labs</span>
            <span className="topbar-bullet">•</span>
            <span>TV2RISM Group</span>
            <span className="topbar-bullet">•</span>
            <span>25+ Years of Excellence</span>
          </span>
          <div className="topbar-info-item">
            <Icon icon="tabler:mail" className="w-3.5 h-3.5 text-[#8f4e15]" />
            <span>talentcomputers2013@gmail.com</span>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar */}
      <nav className="header-navbar">
        <div className="navbar-container">
          
          {/* Brand Logo & Title */}
          <Link href="/" className="navbar-brand-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <Image
              src="/images/logo/tv2rism-ai-golden-crest-logo.png"
              alt="TV2RISM AI Crest"
              width={40}
              height={40}
              style={{ height: '36px', width: 'auto', borderRadius: '6px' }}
              priority
            />
            <Image
              src="/images/logo/logo.png"
              alt="TV2RISM Logo"
              width={130}
              height={40}
              style={{ height: '32px', width: 'auto' }}
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="nav-menu">
            {navItems.map((item, idx) => {
              const isActive = isItemActive(item.href)
              return (
                <li key={idx} className={`nav-item ${isActive ? 'active' : ''}`}>
                  <Link 
                    href={item.href} 
                    className={`nav-link ${isActive ? 'active-tab' : ''}`}
                    style={{
                      color: isActive ? '#fed777' : '#ffffff',
                      backgroundColor: isActive ? 'rgba(254, 215, 119, 0.16)' : 'transparent',
                      border: isActive ? '1.5px solid #fed777' : '1.5px solid transparent',
                      fontWeight: isActive ? 700 : 600,
                      boxShadow: isActive ? '0 0 12px rgba(254, 215, 119, 0.35)' : 'none',
                    }}
                    onClick={() => {
                      if (item.href.includes('#')) {
                        setCurrentHash(item.href.substring(item.href.indexOf('#')))
                      } else {
                        setCurrentHash('')
                      }
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Action CTA */}
          <div className="header-actions">
            <Link href="/contact" className="btn-header-cta">
              <span>Contact Us</span>
              <Icon icon="tabler:arrow-right" className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="mobile-nav-toggle" 
            onClick={() => setMenuOpen(true)}
            aria-label="Open Navigation Menu"
          >
            <Icon icon="tabler:menu-2" className="w-7 h-7" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="drawer-overlay" onClick={() => setMenuOpen(false)} />
      )}
      <div ref={menuRef} className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <span className="drawer-brand">TV2RISM</span>
          <button className="drawer-close-btn" onClick={() => setMenuOpen(false)}>
            <Icon icon="tabler:x" className="w-6 h-6" />
          </button>
        </div>
        <ul className="drawer-menu">
          {navItems.map((item, idx) => {
            const isActive = isItemActive(item.href)
            return (
              <li key={idx}>
                <Link
                  href={item.href}
                  className={`drawer-link ${isActive ? 'active-tab' : ''}`}
                  style={{
                    color: isActive ? '#fed777' : '#ffffff',
                    backgroundColor: isActive ? 'rgba(254, 215, 119, 0.16)' : 'transparent',
                    border: isActive ? '1px solid #fed777' : '1px solid transparent',
                    fontWeight: isActive ? 700 : 500,
                  }}
                  onClick={() => {
                    setMenuOpen(false)
                    if (item.href.includes('#')) {
                      setCurrentHash(item.href.substring(item.href.indexOf('#')))
                    } else {
                      setCurrentHash('')
                    }
                  }}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
        <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
          <Link
            href="/contact"
            className="btn-header-cta"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => setMenuOpen(false)}
          >
            <span>Get In Touch</span>
            <Icon icon="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
