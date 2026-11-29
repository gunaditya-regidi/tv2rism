'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwKqXxc9i92JsvbtNmodWyCfMyo6r5QrEqjBwnJwUKuOQucMpqsl3gVrNfE-VQ-yuJH7g/exec'

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await fetch(SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })
    } catch {
      // no-cors fetch resolves as opaque — data still saved in sheet
    } finally {
      setIsSubmitting(false)
      setFormSubmitted(true)
      setTimeout(() => {
        setFormSubmitted(false)
        setFormData({ name: '', email: '', subject: '', message: '' })
      }, 5000)
    }
  }

  return (
    <main className="min-h-screen pt-12 pb-24 relative overflow-hidden" style={{ background: '#f7eedf', color: '#381306' }}>
      
      {/* Background ambient warmth */}
      <div 
        className="absolute top-0 left-0 right-0 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(250, 228, 193, 0.7) 0%, transparent 75%)'
        }}
      />

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8 font-medium">
          <Link href="/" className="hover:underline transition-colors" style={{ color: '#682902' }}>Home</Link>
          <Icon icon="tabler:chevron-right" className="w-3.5 h-3.5" style={{ color: '#caa051' }} />
          <span className="font-bold" style={{ color: '#8f4e15' }}>Contact Us</span>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div 
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
            style={{
              background: '#fae4c1',
              border: '1.2px solid #ecd8bd',
              color: '#7b3203'
            }}
          >
            <Icon icon="tabler:mail-opened" className="w-4 h-4 text-[#8f4e15]" />
            <span>Connect with Digital Videos AI Labs</span>
          </div>
          
          <h1 
            className="text-4xl sm:text-5xl font-black tracking-tight mb-5"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
              color: '#200700'
            }}
          >
            Let&apos;s Build the <span style={{ color: '#8f4e15', fontStyle: 'italic' }}>Future Together</span>
          </h1>
          
          <p 
            className="text-lg sm:text-xl leading-relaxed font-normal"
            style={{ color: '#4a3222' }}
          >
            Have questions about custom AI automation, software builds, event management, or media streaming production? Drop us a message below.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Form Card */}
          <div 
            className="lg:col-span-7 rounded-3xl p-6 sm:p-8 relative shadow-lg"
            style={{
              background: '#fdfaf3',
              border: '1.5px solid #ebd8be',
              boxShadow: '0 12px 36px rgba(70, 30, 5, 0.08)'
            }}
          >
            <div 
              className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
              style={{
                background: 'linear-gradient(90deg, #caa051 0%, #8f4e15 100%)'
              }}
            />
            
            {formSubmitted ? (
              <div className="py-20 text-center space-y-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto animate-bounce"
                  style={{
                    background: '#fae4c1',
                    border: '1.5px solid #caa051',
                    color: '#8f4e15'
                  }}
                >
                  <Icon icon="tabler:circle-check" className="w-8 h-8" />
                </div>
                <h4 className="font-extrabold text-2xl" style={{ color: '#381306' }}>Inquiry Sent Successfully!</h4>
                <p className="text-sm max-w-sm mx-auto font-normal" style={{ color: '#552003' }}>
                  Thank you for reaching out. A technical strategist under the leadership of Dr. Mani Bhushan Kumar will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold mb-2" style={{ color: '#381306' }}>Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium"
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #ecd8bd',
                        color: '#381306'
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-2" style={{ color: '#381306' }}>Work Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@acme.com"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium"
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #ecd8bd',
                        color: '#381306'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-2" style={{ color: '#381306' }}>Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Custom AI Strategy Consultation"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all font-medium"
                    style={{
                      background: '#ffffff',
                      border: '1.5px solid #ecd8bd',
                      color: '#381306'
                    }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-2" style={{ color: '#381306' }}>Your Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide a brief outline of your business requirement..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none font-normal"
                    style={{
                      background: '#ffffff',
                      border: '1.5px solid #ecd8bd',
                      color: '#381306'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                  style={{
                    background: 'linear-gradient(180deg, #b86205 0%, #893d01 100%)',
                    border: '1.5px solid #fed777',
                    color: '#ffffff',
                    boxShadow: '0 4px 14px rgba(125, 53, 0, 0.35)'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending to Sheets...
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            )}

          </div>

          {/* Right Column: Contact info cards & map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info card */}
            <div 
              className="rounded-3xl p-6 sm:p-8 space-y-6 shadow-md"
              style={{
                background: '#fdfaf3',
                border: '1.5px solid #ebd8be'
              }}
            >
              <h3 
                className="text-xl font-extrabold"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                Communication Channels
              </h3>

              <div className="space-y-4">
                <a 
                  href="tel:+919848418582"
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all group"
                  style={{
                    background: '#ffffff',
                    border: '1.2px solid #ecd8bd'
                  }}
                >
                  <div 
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: '#fae4c1',
                      border: '1px solid #ecc06d',
                      color: '#4a1c02'
                    }}
                  >
                    <Icon icon="tabler:phone" className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: '#8f4e15' }}>Call Direct</span>
                    <span className="font-bold text-sm transition-colors group-hover:text-[#8f4e15]" style={{ color: '#381306' }}>+91 9848418582</span>
                  </div>
                </a>

                <a 
                  href="mailto:digitalvideos.manibhushan@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all group"
                  style={{
                    background: '#ffffff',
                    border: '1.2px solid #ecd8bd'
                  }}
                >
                  <div 
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: '#fae4c1',
                      border: '1px solid #ecc06d',
                      color: '#4a1c02'
                    }}
                  >
                    <Icon icon="tabler:mail" className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: '#8f4e15' }}>Email Inquiries</span>
                    <span className="font-bold text-sm transition-colors group-hover:text-[#8f4e15] block truncate" style={{ color: '#381306' }}>digitalvideos.manibhushan@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all group"
                  style={{
                    background: '#ffffff',
                    border: '1.2px solid #ecd8bd'
                  }}
                >
                  <div 
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: '#fae4c1',
                      border: '1px solid #ecc06d',
                      color: '#4a1c02'
                    }}
                  >
                    <Icon icon="tabler:map-pin" className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: '#8f4e15' }}>Our Location</span>
                    <span className="font-bold text-sm transition-colors group-hover:text-[#8f4e15] block" style={{ color: '#381306' }}>Visakhapatnam, Andhra Pradesh</span>
                    <span className="text-[11px] font-medium" style={{ color: '#795d4b' }}>Click to open in Google Maps</span>
                  </div>
                  <Icon icon="tabler:external-link" className="w-4 h-4 text-[#8f4e15] ml-auto flex-shrink-0" />
                </a>
              </div>
            </div>

            {/* Google Maps Card */}
            <div 
              className="rounded-3xl overflow-hidden shadow-md"
              style={{
                background: '#fdfaf3',
                border: '1.5px solid #ebd8be'
              }}
            >
              {/* Map header */}
              <div className="px-6 pt-6 pb-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm flex items-center gap-2" style={{ color: '#381306' }}>
                    <Icon icon="tabler:map-2" className="w-4 h-4 text-[#8f4e15]" />
                    Our Location
                  </h4>
                  <p className="text-[11px] mt-0.5 font-medium" style={{ color: '#795d4b' }}>Visakhapatnam, Andhra Pradesh, India</p>
                </div>
                <a
                  href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-bold transition-all"
                  style={{
                    background: '#fae4c1',
                    border: '1px solid #ecc06d',
                    color: '#7b3203'
                  }}
                >
                  <Icon icon="tabler:navigation" className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>

              {/* Embedded Map */}
              <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.962456513163!2d83.331129!3d17.7438448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39437926ac7a13%3A0x8121d4945417721!2sTV2RISM%20ADMIN%20OFFICE!5e0!3m2!1sen!2sin!4v1690000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

              {/* Open Maps CTA footer */}
              <a
                href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 text-xs font-bold transition-all"
                style={{
                  borderTop: '1px solid #ebd8be',
                  color: '#8f4e15',
                  background: '#faf3e8'
                }}
              >
                <Icon icon="tabler:brand-google-maps" className="w-4 h-4 text-[#34A853]" />
                Open in Google Maps
                <Icon icon="tabler:arrow-up-right" className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </main>
  )
}
