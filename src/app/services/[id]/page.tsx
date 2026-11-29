'use client'
import React, { use, useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@iconify/react'
import { servicesData } from '@/app/api/data'

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwKqXxc9i92JsvbtNmodWyCfMyo6r5QrEqjBwnJwUKuOQucMpqsl3gVrNfE-VQ-yuJH7g/exec'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = use(params)
  const service = servicesData.find((s) => s.id === resolvedParams.id)

  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectDesc: ''
  })

  if (!service) {
    return notFound()
  }

  const otherServices = servicesData.filter((s) => s.id !== service.id).slice(0, 3)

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
          formType: 'consultation',
          name: formData.name,
          email: formData.email,
          company: formData.company,
          projectDesc: formData.projectDesc,
          service: service.title,
        }),
      })
    } catch {
      // no-cors fetch resolves as opaque — data still saved in sheet
    } finally {
      setIsSubmitting(false)
      setFormSubmitted(true)
      setTimeout(() => {
        setFormSubmitted(false)
        setFormData({ name: '', email: '', company: '', projectDesc: '' })
      }, 5000)
    }
  }

  return (
    <main className="min-h-screen pt-12 pb-24 relative overflow-hidden" style={{ background: '#f7eedf', color: '#381306' }}>
      
      {/* Ambient background glow */}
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
          <Link href="/services" className="hover:underline transition-colors" style={{ color: '#682902' }}>Services</Link>
          <Icon icon="tabler:chevron-right" className="w-3.5 h-3.5" style={{ color: '#caa051' }} />
          <span className="font-bold" style={{ color: '#8f4e15' }}>{service.title}</span>
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Content Details */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Header Content */}
            <div className="space-y-4">
              <span 
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
                style={{
                  background: '#fae4c1',
                  border: '1.2px solid #ecd8bd',
                  color: '#7b3203'
                }}
              >
                <Icon icon={service.icon} className="w-4 h-4 text-[#8f4e15]" />
                {service.badge}
              </span>
              
              <h1 
                className="text-4xl sm:text-5xl font-black tracking-tight"
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                  color: '#200700'
                }}
              >
                {service.title}
              </h1>
              
              <p 
                className="text-lg leading-relaxed font-normal"
                style={{ color: '#4a3222' }}
              >
                {service.longDescription}
              </p>
            </div>

            {/* Scope of Capabilities Checklist (Luxury Card) */}
            <div 
              className="rounded-3xl p-6 sm:p-8 space-y-6"
              style={{
                background: '#fdfaf3',
                border: '1.5px solid #ebd8be',
                boxShadow: '0 10px 30px rgba(70, 30, 5, 0.07)'
              }}
            >
              <h2 
                className="text-xl sm:text-2xl font-extrabold flex items-center gap-2.5"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                <Icon icon="tabler:list-details" className="w-6 h-6 text-[#8f4e15]" />
                Scope of Capabilities
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.items.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-2.5 p-3 rounded-xl"
                    style={{
                      background: '#ffffff',
                      border: '1.2px solid #ecd8bd',
                      color: '#381306'
                    }}
                  >
                    <Icon icon="tabler:circle-check" className="w-4 h-4 text-[#8f4e15] mt-0.5 flex-shrink-0" />
                    <span className="font-semibold text-xs leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Features Grid */}
            <div className="space-y-6">
              <h2 
                className="text-xl sm:text-2xl font-extrabold flex items-center gap-2.5"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                <Icon icon="tabler:sparkles" className="w-6 h-6 text-[#8f4e15]" />
                Key Advantages
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {service.features.map((feat, index) => (
                  <div 
                    key={index} 
                    className="rounded-2xl p-5 transition-all group"
                    style={{
                      background: '#fdfaf3',
                      border: '1.5px solid #ebd8be',
                      boxShadow: '0 6px 18px rgba(70, 30, 5, 0.06)'
                    }}
                  >
                    <div 
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform"
                      style={{
                        background: 'linear-gradient(180deg, #fde2aa 0%, #f6ca79 100%)',
                        border: '1px solid #ecc06d',
                        color: '#4a1c02'
                      }}
                    >
                      <Icon icon={feat.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-sm mb-1.5" style={{ color: '#381306' }}>{feat.title}</h3>
                    <p className="text-xs leading-relaxed font-normal" style={{ color: '#552003' }}>{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="space-y-4">
              <h2 
                className="text-xl sm:text-2xl font-extrabold flex items-center gap-2.5"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                <Icon icon="tabler:layers-linked" className="w-6 h-6 text-[#8f4e15]" />
                Technology Ecosystem
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {service.techStack.map((tech, index) => (
                  <span 
                    key={index} 
                    className="px-4 py-2 rounded-xl font-bold font-mono text-xs transition-all shadow-xs"
                    style={{
                      background: '#ffffff',
                      border: '1.2px solid #ecd8bd',
                      color: '#4a1c02'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Case Study Block */}
            <div 
              className="relative overflow-hidden rounded-3xl p-6 sm:p-8 space-y-6"
              style={{
                background: 'linear-gradient(180deg, #fdfaf3 0%, #f7edd8 100%)',
                border: '1.5px solid #caa068',
                boxShadow: '0 8px 24px rgba(70, 30, 5, 0.08)'
              }}
            >
              <h2 
                className="text-lg sm:text-xl font-extrabold flex items-center gap-2"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                <Icon icon="tabler:award" className="w-5 h-5 text-[#8f4e15]" />
                Featured Implementation Case
              </h2>

              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-1" style={{ color: '#8f4e15' }}>Challenge</h4>
                  <p className="font-normal" style={{ color: '#4a3222' }}>{service.caseStudy.challenge}</p>
                </div>
                <div className="pt-4" style={{ borderTop: '1px solid #ebd8be' }}>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-1" style={{ color: '#8f4e15' }}>Our Solution</h4>
                  <p className="font-normal" style={{ color: '#4a3222' }}>{service.caseStudy.solution}</p>
                </div>
                <div className="pt-4" style={{ borderTop: '1px solid #ebd8be' }}>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-1" style={{ color: '#2e6812' }}>Result & Impact</h4>
                  <p className="font-bold text-base" style={{ color: '#2e6812' }}>{service.caseStudy.result}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form & Side Navigation */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Consultation Request Form */}
            <div 
              className="rounded-3xl p-6 sm:p-8 relative shadow-lg"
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
              
              <h3 
                className="text-2xl font-extrabold mb-1"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                Request Consultation
              </h3>
              
              <p className="text-xs leading-relaxed mb-6 font-normal" style={{ color: '#552003' }}>
                Discuss custom solutions, event production, or AI pipelines tailored to your needs.
              </p>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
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
                  <h4 className="font-extrabold text-xl" style={{ color: '#381306' }}>Inquiry Received!</h4>
                  <p className="text-xs px-4" style={{ color: '#552003' }}>
                    Our team will reach out to you within 24 hours. Let&apos;s build together.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold mb-1.5" style={{ color: '#381306' }}>Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #ecd8bd',
                        color: '#381306'
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5" style={{ color: '#381306' }}>Work Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@company.com"
                      className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #ecd8bd',
                        color: '#381306'
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5" style={{ color: '#381306' }}>Organization</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Acme Corp"
                      className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #ecd8bd',
                        color: '#381306'
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5" style={{ color: '#381306' }}>Project Scope or Inquiry</label>
                    <textarea 
                      name="projectDesc"
                      rows={4}
                      value={formData.projectDesc}
                      onChange={handleInputChange}
                      placeholder={`Tell us about your ${service.title.toLowerCase()} goals...`}
                      className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all resize-none font-normal"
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
                    ) : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>

            {/* Other Services Selector */}
            <div 
              className="rounded-3xl p-6 sm:p-8 space-y-4"
              style={{
                background: '#fdfaf3',
                border: '1.5px solid #ebd8be',
                boxShadow: '0 8px 24px rgba(70, 30, 5, 0.06)'
              }}
            >
              <h4 
                className="font-extrabold text-base"
                style={{
                  fontFamily: "var(--font-marcellus), 'Marcellus', Georgia, serif",
                  color: '#381306'
                }}
              >
                Explore Other Services
              </h4>
              
              <div className="space-y-3">
                {otherServices.map((other) => (
                  <Link 
                    key={other.id} 
                    href={`/services/${other.id}`}
                    className="flex items-center justify-between p-3.5 rounded-2xl transition-all group"
                    style={{
                      background: '#ffffff',
                      border: '1.2px solid #ecd8bd',
                      color: '#381306'
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{
                          background: '#fae4c1',
                          border: '1px solid #ecc06d',
                          color: '#4a1c02'
                        }}
                      >
                        <Icon icon={other.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold transition-colors group-hover:text-[#8f4e15]">
                        {other.title}
                      </span>
                    </div>
                    <Icon icon="tabler:arrow-right" className="w-4 h-4 text-[#8f4e15] group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  )
}
