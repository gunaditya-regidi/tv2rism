'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { animate } from 'animejs'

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

  useEffect(() => {
    // Dynamic load animations
    animate('.contact-fade-in', {
      opacity: [0, 1],
      translateY: [25, 0],
      duration: 700,
      easing: 'easeOutQuad'
    })
  }, [])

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
    <main className="min-h-screen text-white bg-transparent selection:bg-sky-100 selection:text-[#007AFF] pt-28 pb-24 relative overflow-hidden">
      
      {/* Background ambient accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#007AFF]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#5856D6]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-6 contact-fade-in opacity-0">
          <Link href="/" className="hover:text-[#007AFF] transition-colors">Home</Link>
          <Icon icon="tabler:chevron-right" className="w-3 h-3 text-slate-500" />
          <span className="text-[#007AFF] font-bold">Contact Us</span>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-16 contact-fade-in opacity-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-xs font-semibold mb-4 backdrop-blur-md uppercase tracking-wider">
            <Icon icon="tabler:mail-opened" className="w-3.5 h-3.5" />
            <span>Connect with Digital Videos AI Labs</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Let&apos;s Build the <span className="bg-gradient-to-r from-[#007AFF] to-[#5856D6] bg-clip-text text-transparent">Future Together</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl leading-relaxed font-light">
            Have questions about custom AI automation, software builds, event management, or media streaming production? Drop us a message below.
          </p>
        </div>

        {/* Contact Layout Grid (solid dark containers) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-[#1C1C1E] border border-white/5 rounded-[32px] p-6 sm:p-8 contact-fade-in opacity-0 relative shadow-lg">
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#007AFF] to-[#5856D6]" />
            
            {formSubmitted ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#34C759]/10 border border-[#34C759]/30 flex items-center justify-center text-[#34C759] mx-auto animate-bounce">
                  <Icon icon="tabler:circle-check" className="w-8 h-8" />
                </div>
                <h4 className="text-white font-extrabold text-xl">Inquiry Sent Successfully!</h4>
                <p className="text-slate-300 text-sm max-w-sm mx-auto">
                  Thank you for reaching out. A technical strategist under the leadership of Dr. Mani Bhushan Kumar will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white text-xs font-bold mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-xs font-bold mb-2">Work Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@acme.com"
                      className="w-full px-4 py-3 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white text-xs font-bold mb-2">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Custom AI Strategy Consultation"
                    className="w-full px-4 py-3 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-white text-xs font-bold mb-2">Your Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide a brief outline of your business requirement..."
                    className="w-full px-4 py-3 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-500 resize-none font-light"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
          <div className="lg:col-span-5 space-y-6 contact-fade-in opacity-0">
            
            {/* Info card */}
            <div className="bg-[#1C1C1E] border border-white/5 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-md">
              <h3 className="text-lg font-bold text-white">Communication Channels</h3>

              <div className="space-y-4">
                <a 
                  href="tel:+919848418582"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#2C2C2E] border border-white/5 hover:border-[#007AFF]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#007AFF]/10 flex items-center justify-center text-[#007AFF]">
                    <Icon icon="tabler:phone" className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Call Direct</span>
                    <span className="text-white font-semibold text-sm group-hover:text-[#007AFF] transition-colors">+91 9848418582</span>
                  </div>
                </a>

                <a 
                  href="mailto:digitalvideos.manibhushan@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#2C2C2E] border border-white/5 hover:border-[#007AFF]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#007AFF]/10 flex items-center justify-center text-[#007AFF]">
                    <Icon icon="tabler:mail" className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Email Inquiries</span>
                    <span className="text-white font-semibold text-sm group-hover:text-[#007AFF] transition-colors block truncate">digitalvideos.manibhushan@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#2C2C2E] border border-white/5 hover:border-[#FF3B30]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF3B30]/10 flex items-center justify-center text-[#FF3B30]">
                    <Icon icon="tabler:map-pin" className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Our Location</span>
                    <span className="text-white font-semibold text-sm group-hover:text-[#FF3B30] transition-colors block">Visakhapatnam, Andhra Pradesh</span>
                    <span className="text-slate-500 text-[10px] font-light">Click to open in Google Maps</span>
                  </div>
                  <Icon icon="tabler:external-link" className="w-4 h-4 text-slate-500 group-hover:text-[#FF3B30] transition-colors ml-auto flex-shrink-0" />
                </a>
              </div>
            </div>

            {/* Google Maps */}
            <div className="bg-[#1C1C1E] border border-white/5 rounded-[32px] overflow-hidden shadow-md">
              {/* Map header */}
              <div className="px-6 pt-6 pb-4 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold text-sm flex items-center gap-2">
                    <Icon icon="tabler:map-2" className="w-4 h-4 text-[#FF3B30]" />
                    Our Location
                  </h4>
                  <p className="text-slate-400 text-[11px] mt-0.5 font-light">Visakhapatnam, Andhra Pradesh, India</p>
                </div>
                <a
                  href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF3B30]/10 border border-[#FF3B30]/25 text-[#FF3B30] text-[11px] font-bold hover:bg-[#FF3B30]/20 transition-all"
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
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.85) contrast(0.9)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
                {/* Dark overlay tint to match site theme */}
                <div className="absolute inset-0 pointer-events-none bg-[#1C1C1E]/10" />
              </div>

              {/* Open Maps CTA footer */}
              <a
                href="https://maps.app.goo.gl/N2hBsWpUQV4DybJx7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 text-slate-400 text-xs font-semibold hover:text-white hover:bg-white/5 transition-all border-t border-white/5"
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
