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
  const menuRef = useRef<HTMLDivElement>(null)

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
    { label: 'AI & Software', href: '/#services' },
    { label: 'Film & Media', href: '/#capabilities' },
    { label: 'Digital Marketing', href: '/services/digital-marketing' },
    { label: 'TV2RISM OTT', href: '/ott' },
    { label: 'About Us', href: '/#about' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <header className={`site-header ${sticky ? 'sticky-scrolled' : ''}`}>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Marcellus&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap');
      `}</style>

      <style jsx>{`
        .site-header {
          width: 100%;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 4px 20px rgba(50, 20, 5, 0.16);
          font-family: 'Plus Jakarta Sans', sans-serif;
          transition: all 0.3s ease;
        }

        /* 1. Top Bar (Champagne Sand Strip) */
        .header-topbar {
          background: linear-gradient(180deg, #fce9cd 0%, #fae2be 100%);
          height: 28px;
          min-height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 16px;
          border-bottom: 1px solid #ebd1aa;
        }

        .topbar-center-heading {
          font-size: 0.76rem;
          font-weight: 600;
          color: #4a2107;
          letter-spacing: 0.45px;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .topbar-bullet {
          color: #8f4e15;
          font-size: 0.6rem;
        }

        /* 2. Main Navigation Bar (Rich Terracotta Mahogany #682902) */
        .header-navbar {
          background: #682902;
          background: linear-gradient(90deg, 
            #fae2be 0%, 
            #f5d5ac 6%, 
            #caa051 11%, 
            #8f4e15 14%, 
            #682902 17%, 
            #682902 100%
          );
          padding: 10px 0;
          transition: padding 0.3s ease;
        }

        .navbar-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        /* Brand Logo */
        .navbar-brand-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .brand-text-wrap {
          display: flex;
          flex-direction: column;
        }

        .brand-name {
          font-family: 'Cinzel', 'Marcellus', serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #381306;
          letter-spacing: 2px;
          line-height: 1;
        }

        .brand-sub {
          font-size: 0.65rem;
          font-weight: 700;
          color: #682902;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* Main Menu */
        .nav-menu {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
        }

        .nav-link {
          color: #faefe1;
          text-decoration: none;
          font-size: 0.90rem;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 50px;
          transition: all 0.22s ease-in-out;
          white-space: nowrap;
        }

        .nav-link:hover {
          color: #fed777;
          background: rgba(125, 53, 5, 0.45);
        }

        /* Active Gold Pill Tab */
        .nav-item.active .nav-link,
        .nav-link.active-tab {
          background-color: #f9ce63 !important;
          color: #431b02 !important;
          font-weight: 700 !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        /* Action Buttons */
        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-header-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(180deg, #b05c04 0%, #823800 100%);
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 700;
          padding: 8px 22px;
          border-radius: 50px;
          border: 1.5px solid #d59a22;
          box-shadow: 0 4px 14px rgba(125, 53, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease-in-out;
          white-space: nowrap;
        }

        .btn-header-cta:hover {
          background: linear-gradient(180deg, #c36806 0%, #944101 100%);
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(125, 53, 0, 0.45);
          color: #fff9f0;
        }

        /* Mobile Hamburger */
        .mobile-nav-toggle {
          display: none;
          background: transparent;
          border: none;
          color: #faefe1;
          font-size: 1.6rem;
          cursor: pointer;
          padding: 6px;
        }

        /* Mobile Slide Drawer */
        .drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(30, 10, 2, 0.65);
          backdrop-filter: blur(4px);
          z-index: 1001;
        }

        .mobile-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 290px;
          height: 100vh;
          background: #481c02;
          background: linear-gradient(180deg, #582101 0%, #381306 100%);
          border-left: 2px solid #caa051;
          box-shadow: -8px 0 25px rgba(0, 0, 0, 0.5);
          z-index: 1002;
          padding: 28px 22px;
          display: flex;
          flex-direction: column;
          gap: 28px;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(202, 160, 81, 0.3);
          padding-bottom: 14px;
        }

        .drawer-brand {
          font-family: 'Cinzel', serif;
          font-size: 1.25rem;
          color: #fed777;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .drawer-close-btn {
          background: transparent;
          border: none;
          color: #faefe1;
          cursor: pointer;
          font-size: 1.5rem;
        }

        .drawer-menu {
          display: flex;
          flex-direction: column;
          gap: 12px;
          list-style: none;
          padding: 0;
        }

        .drawer-link {
          color: #faefe1;
          font-size: 0.98rem;
          font-weight: 600;
          text-decoration: none;
          padding: 10px 16px;
          border-radius: 8px;
          transition: all 0.2s;
          display: block;
        }

        .drawer-link:hover, .drawer-link.active-tab {
          background: #f9ce63;
          color: #431b02;
          font-weight: 700;
        }

        @media (max-width: 1080px) {
          .nav-menu, .header-actions {
            display: none;
          }
          .mobile-nav-toggle {
            display: block;
          }
        }
      `}</style>

      {/* 1. Top Bar */}
      <div className="header-topbar">
        <span className="topbar-center-heading">
          <span>Digital Videos AI Labs</span>
          <span className="topbar-bullet">•</span>
          <span>TV2RISM Group</span>
          <span className="topbar-bullet">•</span>
          <span>25+ Years of Media, Film &amp; AI Technology Excellence</span>
        </span>
      </div>

      {/* 2. Main Navbar */}
      <nav className="header-navbar">
        <div className="navbar-container">
          
          {/* Brand Logo & Title */}
          <Link href="/" className="navbar-brand-logo">
            <Image
              src="/images/logo/logo.png"
              alt="TV2RISM Logo"
              width={140}
              height={44}
              style={{ height: '38px', width: 'auto' }}
              priority
            />
            <div className="brand-text-wrap">
              <span className="brand-name">TV2RISM</span>
              <span className="brand-sub">AI Labs &amp; Studios</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="nav-menu">
            {navItems.map((item, idx) => {
              const isActive = (pathname === '/' && item.href === '/') || (item.href !== '/' && pathname?.startsWith(item.href))
              return (
                <li key={idx} className={`nav-item ${isActive ? 'active' : ''}`}>
                  <Link href={item.href} className={`nav-link ${isActive ? 'active-tab' : ''}`}>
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
            const isActive = (pathname === '/' && item.href === '/') || (item.href !== '/' && pathname?.startsWith(item.href))
            return (
              <li key={idx}>
                <Link
                  href={item.href}
                  className={`drawer-link ${isActive ? 'active-tab' : ''}`}
                  onClick={() => setMenuOpen(false)}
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
