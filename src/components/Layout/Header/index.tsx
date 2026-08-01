'use client'
import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@iconify/react'

const Header: React.FC = () => {
  const pathname = usePathname()
  const [sticky, setSticky] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    setSticky(window.scrollY >= 40)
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

  // Do not render the header on OTT pages
  if (pathname?.startsWith('/ott')) return null

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMenuOpen(false)
    if (pathname === '/') {
      e.preventDefault()
      const webglIntro = document.querySelector('.webgl-intro-section')
      if (webglIntro) {
        const rect = webglIntro.getBoundingClientRect()
        const scrollTop = window.scrollY
        const maxScrollInside = rect.height - window.innerHeight
        
        let scrollFraction = 0
        if (targetId === '#slide-1') scrollFraction = 0.0
        else if (targetId === '#slide-2') scrollFraction = 0.34
        else if (targetId === '#slide-3') scrollFraction = 0.62
        else if (targetId === '#slide-4') scrollFraction = 0.94

        const targetY = scrollTop + rect.top + (maxScrollInside * scrollFraction)
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    }
  }

  return (
    <header className={`global-header ${sticky ? 'sticky-active' : ''}`}>
      <style jsx global>{`
        /* Global font setup for Header */
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&display=swap');
      `}</style>

      <style jsx>{`
        .global-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 999;
          transition: background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      backdrop-filter 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      padding 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 24px 60px;
          box-sizing: border-box;
          font-family: 'Outfit', sans-serif;
          background-color: transparent;
          border-bottom: 1px solid transparent;
        }

        .global-header.sticky-active {
          background-color: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 16px 60px;
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
        }

        .brand-link {
          text-decoration: none;
          color: #ffffff;
        }

        .brand {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 5px;
          text-transform: uppercase;
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-link {
          color: #ffffff;
          text-decoration: none;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 500;
          transition: opacity 0.3s ease;
          opacity: 0.8;
        }

        .nav-link:hover {
          opacity: 1;
        }

        .nav-dot {
          width: 3px;
          height: 3px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
        }

        .header-actions {
          display: flex;
          align-items: center;
        }

        .contact-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 24px;
          background: #ffffff;
          color: #000000;
          text-decoration: none;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
          border-radius: 20px;
          transition: transform 0.3s, background-color 0.3s;
        }

        .contact-btn:hover {
          transform: scale(1.05);
          background-color: #f0f0f0;
        }

        .btn-circle {
          display: inline-block;
          width: 6px;
          height: 6px;
          border: 1px solid #000000;
          border-radius: 50%;
          background: transparent;
        }

        /* Hamburger menu styling */
        .menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: #ffffff;
          cursor: pointer;
          padding: 8px;
        }

        /* Drawer Overlay */
        .drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          backdrop-filter: blur(4px);
        }

        /* Sliding Drawer */
        .mobile-drawer {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          width: 280px;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(20px);
          z-index: 1001;
          box-sizing: border-box;
          padding: 40px 24px;
          display: flex;
          flex-direction: column;
          gap: 40px;
          border-left: 1px solid rgba(255, 255, 255, 0.08);
          transform: translateX(100%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        .drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: #ffffff;
          cursor: pointer;
          font-size: 20px;
        }

        .drawer-nav {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .drawer-nav-link {
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 500;
          transition: opacity 0.3s;
          opacity: 0.8;
        }

        .drawer-nav-link:hover {
          opacity: 1;
        }

        @media (max-width: 991px) {
          .global-header {
            padding: 20px 24px;
          }
          .global-header.sticky-active {
            padding: 14px 24px;
          }
          .header-nav, .header-actions {
            display: none;
          }
          .menu-toggle {
            display: block;
          }
        }
      `}</style>

      <div className="header-container">
        <Link href="/" className="brand-link">
          <div className="brand">TV2RISM</div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav">
          <Link href="/#slide-1" onClick={(e) => handleNavLinkClick(e, '#slide-1')} className="nav-link">Software</Link>
          <span className="nav-dot"></span>
          <Link href="/#slide-2" onClick={(e) => handleNavLinkClick(e, '#slide-2')} className="nav-link">Film</Link>
          <span className="nav-dot"></span>
          <Link href="/#slide-3" onClick={(e) => handleNavLinkClick(e, '#slide-3')} className="nav-link">Marketing</Link>
          <span className="nav-dot"></span>
          <Link href="/#slide-4" onClick={(e) => handleNavLinkClick(e, '#slide-4')} className="nav-link">OTT</Link>
        </nav>

        {/* Desktop Action */}
        <div className="header-actions">
          <Link href="/contact" className="contact-btn">
            Contact <span className="btn-circle"></span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button className="menu-toggle" onClick={() => setMenuOpen(true)}>
          <Icon icon="tabler:menu-2" className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="drawer-overlay" onClick={() => setMenuOpen(false)} />
      )}
      <div ref={menuRef} className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="brand">TV2RISM</div>
          <button className="close-btn" onClick={() => setMenuOpen(false)}>
            <Icon icon="tabler:x" className="w-6 h-6" />
          </button>
        </div>
        <nav className="drawer-nav">
          <Link href="/#slide-1" onClick={(e) => handleNavLinkClick(e, '#slide-1')} className="drawer-nav-link">Software</Link>
          <Link href="/#slide-2" onClick={(e) => handleNavLinkClick(e, '#slide-2')} className="drawer-nav-link">Film</Link>
          <Link href="/#slide-3" onClick={(e) => handleNavLinkClick(e, '#slide-3')} className="drawer-nav-link">Marketing</Link>
          <Link href="/#slide-4" onClick={(e) => handleNavLinkClick(e, '#slide-4')} className="drawer-nav-link">OTT</Link>
          <div style={{ marginTop: '20px' }}>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="contact-btn" style={{ display: 'flex', width: 'fit-content' }}>
              Contact <span className="btn-circle"></span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
