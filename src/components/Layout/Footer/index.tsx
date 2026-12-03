'use client'
import React, { FC } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'

const Footer: FC = () => {
  return (
    <footer id="footer" className="heritage-footer">
      <style jsx>{`
        .heritage-footer {
          position: relative;
          background: #5a2606;
          background: linear-gradient(180deg, #652b07 0%, #431b02 100%);
          border-top: 2px solid #caa051;
          color: #faefe1;
          padding-top: 60px;
          overflow: hidden;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        /* Ambient glow for warmth */
        .heritage-footer::before {
          content: "";
          position: absolute;
          top: 0;
          left: 20%;
          width: 60%;
          height: 100%;
          background: radial-gradient(ellipse at 50% 0%, rgba(202, 160, 81, 0.12) 0%, transparent 65%);
          pointer-events: none;
        }

        .footer-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 2;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.3fr;
          gap: 40px;
          padding-bottom: 50px;
        }

        /* Brand Column */
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .footer-brand-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .footer-brand-name {
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fed777;
          letter-spacing: 2px;
          line-height: 1.1;
        }

        .footer-brand-desc {
          font-size: 0.90rem;
          line-height: 1.65;
          color: #e0ceb8;
          max-width: 380px;
        }

        .footer-social-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .footer-social-link {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: linear-gradient(180deg, #743208 0%, #4f1e03 100%);
          border: 1px solid #945322;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #f9ce63;
          transition: all 0.25s ease;
          text-decoration: none;
        }

        .footer-social-link:hover {
          background: #f9ce63;
          color: #431b02;
          border-color: #ffd875;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(249, 206, 99, 0.35);
        }

        /* Column Headings */
        .footer-col-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #fed777;
          letter-spacing: 0.5px;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .footer-col-title::after {
          content: "";
          display: inline-block;
          width: 30px;
          height: 1.5px;
          background: linear-gradient(90deg, #caa051 0%, transparent 100%);
        }

        /* Links List */
        .footer-links-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .footer-nav-link {
          color: #faefe1;
          font-size: 0.88rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .footer-nav-link:hover {
          color: #f9ce63;
          transform: translateX(4px);
        }

        .footer-link-bullet {
          color: #caa051;
          font-size: 0.75rem;
        }

        /* Contact Items */
        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #faefe1;
          font-size: 0.88rem;
          margin-bottom: 12px;
          line-height: 1.5;
        }

        .footer-contact-icon {
          color: #f9ce63;
          font-size: 1.1rem;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-contact-link {
          color: #faefe1;
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-contact-link:hover {
          color: #f9ce63;
        }

        .map-badge-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: linear-gradient(180deg, #aa5800 0%, #7d3500 100%);
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 50px;
          border: 1px solid #d59a22;
          margin-top: 8px;
          text-decoration: none;
          box-shadow: 0 3px 10px rgba(125, 53, 0, 0.3);
          transition: all 0.22s ease;
        }

        .map-badge-link:hover {
          background: linear-gradient(180deg, #be6300 0%, #903c00 100%);
          transform: translateY(-2px);
          color: #fff9f0;
        }

        /* Copyright Bar */
        .footer-bottom-bar {
          background: #351301;
          border-top: 1px solid #6b330f;
          padding: 18px 0;
        }

        .bottom-bar-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 0.82rem;
          color: #d8c2b0;
        }

        .bottom-bar-highlight {
          color: #fed777;
          font-weight: 600;
        }

        @media (max-width: 1080px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 34px;
          }
        }

        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .bottom-bar-container {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <div className="footer-container">
        <div className="footer-grid">
          
          {/* Brand Info & Socials */}
          <div className="footer-brand-col">
            <Link href="/" className="footer-brand-wrap">
              <Image
                src="/images/logo/logo.png"
                alt="TV2RISM Logo"
                width={140}
                height={44}
                style={{ height: '40px', width: 'auto' }}
              />
              <span className="footer-brand-name">TV2RISM</span>
            </Link>

            <p className="footer-brand-desc">
              AI • Media • Technology. Powered by <strong style={{ color: '#fed777' }}>Digital Videos AI Labs</strong> with over 25 years of visual media storytelling, enterprise software engineering, and next-generation agentic intelligence.
            </p>

            <div className="footer-social-row">
              <Link href="https://www.facebook.com/tv2rism" target="_blank" className="footer-social-link" title="Facebook">
                <Icon icon="fa6-brands:facebook-f" width="16" height="16" />
              </Link>
              <Link href="https://www.instagram.com/tv2rism" target="_blank" className="footer-social-link" title="Instagram">
                <Icon icon="fa6-brands:instagram" width="16" height="16" />
              </Link>
              <Link href="https://twitter.com/tv2rism" target="_blank" className="footer-social-link" title="X (Twitter)">
                <Icon icon="fa6-brands:x-twitter" width="16" height="16" />
              </Link>
              <Link href="https://www.youtube.com/@tv2rismdigitalvideos" target="_blank" className="footer-social-link" title="YouTube">
                <Icon icon="fa6-brands:youtube" width="16" height="16" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> All Services
                </Link>
              </li>
              <li>
                <Link href="/ott" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> TV2RISM OTT
                </Link>
              </li>
              <li>
                <Link href="/krishnam-vande-jagadgurum" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> CSR Activities (Krishnam Vande)
                </Link>
              </li>
              <li>
                <Link href="/press-gallery" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Press Gallery &amp; Archives
                </Link>
              </li>
              <li>
                <Link href="/thanks-visakha-divine-utsav-2027" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Divine Utsav 2027
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Preserved Core Services */}
          <div>
            <h4 className="footer-col-title">Our Services</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/services/ai-solutions" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link href="/services/film-making" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Film Making
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/software-dev" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Software Development
                </Link>
              </li>
              <li>
                <Link href="/services/media-production" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Media &amp; Drone Production
                </Link>
              </li>
              <li>
                <Link href="/services/event-tech" className="footer-nav-link">
                  <span className="footer-link-bullet">✦</span> Event Technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Official Map Link */}
          <div>
            <h4 className="footer-col-title">Contact Office</h4>
            
            <div className="footer-contact-item">
              <Icon icon="tabler:map-pin" className="footer-contact-icon" />
              <div>
                <span>Visakhapatnam, Andhra Pradesh, India</span>
                <div>
                  <Link 
                    href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="map-badge-link"
                  >
                    <Icon icon="tabler:location" className="w-3.5 h-3.5" />
                    <span>Our Location on Maps</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="footer-contact-item">
              <Icon icon="tabler:phone" className="footer-contact-icon" />
              <Link href="tel:+919849123456" className="footer-contact-link">
                +91 98491 23456
              </Link>
            </div>

            <div className="footer-contact-item">
              <Icon icon="tabler:mail" className="footer-contact-icon" />
              <Link href="mailto:info@tv2rism.com" className="footer-contact-link">
                info@tv2rism.com
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Teak Bar */}
      <div className="footer-bottom-bar">
        <div className="bottom-bar-container">
          <p>© {new Date().getFullYear()} TV2RISM &amp; Digital Videos AI Labs. All Rights Reserved.</p>
          <p>
            Heritage Design &amp; Architecture by <span className="bottom-bar-highlight">Sri Gunaditya Regidi</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
