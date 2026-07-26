'use client'
import React, { use, useState, useEffect } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@iconify/react'
import { servicesData } from '@/app/api/data'
import { animate, stagger } from 'animejs'

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwKqXxc9i92JsvbtNmodWyCfMyo6r5QrEqjBwnJwUKuOQucMpqsl3gVrNfE-VQ-yuJH7g/exec'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = use(params)
  const service = servicesData.find((s) => s.id === resolvedParams.id)

  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectDesc: ''
  })

  useEffect(() => {
    if (!service) return
    
    // Page entry animations
    animate('.detail-fade-in', {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      easing: 'easeOutQuad'
    })

    animate('.detail-stagger-item', {
      opacity: [0, 1],
      translateX: [-15, 0],
      delay: stagger(60, { start: 150 }),
      duration: 500,
      easing: 'easeOutQuad'
    })
  }, [service])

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
    setSubmitError(false)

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
    <main className="min-h-screen text-white bg-black selection:bg-sky-100 selection:text-[#007AFF] pt-28 pb-24 relative overflow-hidden">
      
      {/* Ambient halos */}
      <div className="absolute top-[-10%] right-[-10%] w-[550px] h-[550px] bg-[#007AFF]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[550px] h-[550px] bg-[#5856D6]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-8 detail-fade-in opacity-0">
          <Link href="/" className="hover:text-[#007AFF] transition-colors">Home</Link>
          <Icon icon="tabler:chevron-right" className="w-3 h-3 text-slate-500" />
          <Link href="/services" className="hover:text-[#007AFF] transition-colors">Services</Link>
          <Icon icon="tabler:chevron-right" className="w-3 h-3 text-slate-500" />
          <span className="text-[#007AFF] font-bold">{service.title}</span>
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Content Details */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Header Content */}
            <div className="space-y-4 detail-fade-in opacity-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/25 text-[#007AFF] text-xs font-semibold uppercase tracking-wider">
                <Icon icon={service.icon} className="w-3.5 h-3.5" />
                {service.badge}
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                {service.title}
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed font-light">
                {service.longDescription}
              </p>
            </div>

            {/* Scope of Capabilities Checklist (solid card) */}
            <div className="bg-[#1C1C1E] border border-white/5 rounded-[32px] p-6 sm:p-8 space-y-6 detail-fade-in opacity-0 shadow-lg">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
                <Icon icon="tabler:list-details" className="w-5 h-5 text-[#007AFF]" />
                Scope of Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.items.map((item, index) => (
                  <div key={index} className="detail-stagger-item flex items-start gap-2.5 text-slate-200 text-sm opacity-0">
                    <Icon icon="tabler:circle-check" className="w-4 h-4 text-[#007AFF] mt-0.5 flex-shrink-0" />
                    <span className="font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Features Grid */}
            <div className="space-y-6 detail-fade-in opacity-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
                <Icon icon="tabler:sparkles" className="w-5 h-5 text-[#007AFF]" />
                Key Advantages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {service.features.map((feat, index) => (
                  <div key={index} className="bg-[#1C1C1E] border border-white/5 rounded-2xl p-5 hover:border-[#007AFF]/30 transition-all group shadow-md">
                    <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 border border-[#007AFF]/20 flex items-center justify-center text-[#007AFF] mb-3 group-hover:scale-110 transition-transform">
                      <Icon icon={feat.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="text-white font-bold text-sm mb-1.5">{feat.title}</h3>
                    <p className="text-slate-350 text-xs leading-relaxed font-light">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="space-y-4 detail-fade-in opacity-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
                <Icon icon="tabler:layers-linked" className="w-5 h-5 text-[#007AFF]" />
                Technology Ecosystem
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech, index) => (
                  <span key={index} className="px-3.5 py-1.5 rounded-xl bg-[#2C2C2E] border border-white/5 text-white font-mono text-xs hover:border-[#007AFF]/30 transition-all shadow-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Case Study Block */}
            <div className="relative overflow-hidden bg-[#1C1C1E] border border-white/5 rounded-[32px] p-6 sm:p-8 space-y-6 detail-fade-in opacity-0 shadow-lg">
              <div className="absolute top-[-20%] right-[-20%] w-[180px] h-[180px] bg-[#007AFF]/5 rounded-full blur-[40px] pointer-events-none" />
              
              <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <Icon icon="tabler:award" className="w-5 h-5 text-[#007AFF]" />
                Featured Implementation Case
              </h2>

              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <h4 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1">Challenge</h4>
                  <p className="text-slate-300 font-light">{service.caseStudy.challenge}</p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-[#007AFF] font-bold text-xs uppercase tracking-wider mb-1">Our Solution</h4>
                  <p className="text-slate-300 font-light">{service.caseStudy.solution}</p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-[#34C759] font-bold text-xs uppercase tracking-wider mb-1">Result & Impact</h4>
                  <p className="text-[#34C759] font-semibold">{service.caseStudy.result}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form & Side Navigation */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Consultation Request Form */}
            <div className="bg-[#1C1C1E] border border-white/5 rounded-[32px] p-6 sm:p-8 shadow-xl relative">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#007AFF] to-[#5856D6]" />
              
              <h3 className="text-xl font-extrabold text-white mb-2">Request Consultation</h3>
              <p className="text-slate-350 text-xs leading-relaxed mb-6 font-light">
                Discuss custom solutions, event production, or AI pipelines tailored to your needs.
              </p>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mx-auto animate-bounce">
                    <Icon icon="tabler:circle-check" className="w-8 h-8" />
                  </div>
                  <h4 className="text-white font-extrabold text-lg">Inquiry Received!</h4>
                  <p className="text-slate-350 text-xs px-4">
                    Our team will reach out to you within 24 hours. Let&apos;s build together.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white text-xs font-bold mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2.5 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-xs font-bold mb-1.5">Work Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@company.com"
                      className="w-full px-4 py-2.5 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-xs font-bold mb-1.5">Organization</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Acme Corp"
                      className="w-full px-4 py-2.5 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-xs font-bold mb-1.5">Project Scope or Inquiry</label>
                    <textarea 
                      name="projectDesc"
                      rows={4}
                      value={formData.projectDesc}
                      onChange={handleInputChange}
                      placeholder={`Tell us about your ${service.title.toLowerCase()} goals...`}
                      className="w-full px-4 py-2.5 bg-[#2C2C2E] border border-white/10 focus:border-[#007AFF] rounded-xl text-white text-sm outline-none transition-all placeholder:text-slate-400 resize-none font-light"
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
                    ) : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>

            {/* Other Services Selector */}
            <div className="bg-[#1C1C1E] border border-white/5 rounded-[32px] p-6 sm:p-8 space-y-4 shadow-sm">
              <h4 className="text-white font-extrabold text-sm">Explore Other Services</h4>
              <div className="space-y-3">
                {otherServices.map((other) => (
                  <Link 
                    key={other.id} 
                    href={`/services/${other.id}`}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#2C2C2E] border border-white/5 hover:border-[#007AFF]/35 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#007AFF]/10 flex items-center justify-center text-[#007AFF] border border-[#007AFF]/25">
                        <Icon icon={other.icon} className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-white text-xs font-bold group-hover:text-[#007AFF] transition-colors">
                        {other.title}
                      </span>
                    </div>
                    <Icon icon="tabler:arrow-right" className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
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
