'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'

export default function KrishnamVandeJagadgurumPage() {
  const [lang, setLang] = useState<'both' | 'en' | 'te'>('both')
  const [selectedImage, setSelectedImage] = useState<{
    src: string
    titleEn: string
    titleTe: string
    descEn: string
  } | null>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Visakhapatnam',
    role: 'request_idol',
    message: ''
  })

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `*KRISHNAM VANDE JAGADGURUM (VTTF) INQUIRY*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*City/Area:* ${formData.city}%0A*Participation Type:* ${formData.role}%0A*Message:* ${formData.message}`
    window.open(`https://wa.me/919848418582?text=${msg}`, '_blank')
    setFormSubmitted(true)
  }

  return (
    <div className="kv-page-wrapper">
      {/* 1. BILINGUAL TOGGLE BAR */}
      <section className="kv-lang-bar">
        <div className="kv-container flex flex-wrap items-center justify-between gap-4 py-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#421903]">
            <Link
              href="/#krishnam-vande"
              className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider bg-[#7a3205] text-[#fed777] px-3 py-1 rounded-full hover:brightness-110 transition-all"
            >
              <Icon icon="tabler:arrow-left" className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <Icon icon="tabler:sparkles" className="text-[#b87c0a] text-lg animate-pulse" />
            <span>
              {lang === 'te'
                ? 'విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్ (VTTF) • ఆధ్యాత్మిక ఉద్యమం'
                : 'Visakha Travel & Tourism Foundation (VTTF) • Sacred Spiritual Movement'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#ebd5b3] p-1 rounded-full border border-[#d6b788]">
            <span className="text-xs font-bold text-[#642d05] px-2">Language / భాష:</span>
            <button
              onClick={() => setLang('both')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'both' ? 'bg-[#7a3205] text-[#fed777] shadow' : 'text-[#4e2203] hover:text-black'
              }`}
            >
              Both (English &amp; తెలుగు)
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-[#7a3205] text-[#fed777] shadow' : 'text-[#4e2203] hover:text-black'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('te')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'te' ? 'bg-[#7a3205] text-[#fed777] shadow' : 'text-[#4e2203] hover:text-black'
              }`}
            >
              తెలుగు
            </button>
          </div>
        </div>
      </section>

      {/* 2. SACRED HERO SECTION */}
      <section className="kv-hero-section">
        <div className="kv-container">
          <div className="text-center max-w-5xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fdf3df] border border-[#caa051] text-[#802502] font-extrabold text-xs uppercase tracking-widest shadow-sm mb-4">
              <Icon icon="tabler:feather" className="text-base text-[#b87c0a]" />
              <span>Press Release • పత్రికా ప్రకటన • VTTF Initiative</span>
            </div>

            <h1 className="font-serif">
              {lang !== 'te' && (
                <span
                  className="block text-[#2b0d00] font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight"
                  style={{
                    textShadow: '2px 4px 14px rgba(60, 20, 2, 0.30), 0 0 26px rgba(254, 215, 119, 0.7)'
                  }}
                >
                  “Krishnam Vande Jagadgurum”
                </span>
              )}
              {lang !== 'en' && (
                <span
                  className="block text-[#8c3602] font-extrabold text-2xl sm:text-4xl lg:text-5xl mt-2 leading-snug"
                  style={{
                    textShadow: '1px 3px 10px rgba(60, 20, 2, 0.25), 0 0 22px rgba(254, 215, 119, 0.65)'
                  }}
                >
                  “కృష్ణం వందే జగద్గురుమ్” – ప్రతి ఇంటికీ ఉచితంగా శ్రీకృష్ణ ప్రతిమ!
                </span>
              )}
            </h1>

            {lang !== 'te' && (
              <p className="mt-3 text-base sm:text-xl font-bold text-[#381306] bg-[#fdfaf3]/85 inline-block px-6 py-2 rounded-full border border-[#caa051] shadow-sm">
                A Historic Spiritual Movement — Free Lord Krishna Idol for Every Home!
              </p>
            )}
          </div>

          {/* Two Campaign Banners Side-by-Side / Stacked Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center max-w-6xl mx-auto mb-10">
            <div className="lg:col-span-7">
              <div
                className="relative rounded-2xl overflow-hidden border-4 border-[#caa051] shadow-2xl cursor-pointer group bg-[#200700]"
                onClick={() =>
                  setSelectedImage({
                    src: '/images/krishnam-vande/krishnam-vande-campaign-banner-full.jpg',
                    titleEn: '“Krishnam Vande Jagadgurum” — Official Free Krishna Idol Campaign Banner',
                    titleTe: '“కృష్ణం వందే జగద్గురుమ్” — ఉచిత శ్రీకృష్ణ ప్రతిమ పంపిణీ ప్రచార పోస్టర్',
                    descEn: 'Visakha Travel & Tourism Foundation (VTTF) divine initiative — Free Lord Krishna Idols Distribution Campaign for Every Home. Helpline: 9848418582.'
                  })
                }
              >
                <Image
                  src="/images/krishnam-vande/krishnam-vande-campaign-banner-full.jpg"
                  alt="Krishnam Vande Jagadgurum Campaign Banner"
                  width={1200}
                  height={675}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#fed777] text-[#381306] font-extrabold px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-xl border border-white">
                    <Icon icon="tabler:zoom-in" className="text-lg" />
                    Enlarge Official Banner
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div
                className="relative rounded-2xl overflow-hidden border-3 border-[#caa051] shadow-xl cursor-pointer group bg-[#200700]"
                onClick={() =>
                  setSelectedImage({
                    src: '/images/krishnam-vande/krishnam-vande-jagadgurum-banner.jpg',
                    titleEn: '“Krishnam Vande Jagadgurum” — Heritage Poster',
                    titleTe: '“కృష్ణం వందే జగద్గురుమ్” — ప్రతి ఇంటిలో శ్రీకృష్ణ ప్రతిమ',
                    descEn: 'Jai Sri Krishna! Spreading bhakti, dharma, and positive energy to every family across Visakhapatnam and India.'
                  })
                }
              >
                <Image
                  src="/images/krishnam-vande/krishnam-vande-jagadgurum-banner.jpg"
                  alt="Krishnam Vande Jagadgurum Heritage Poster"
                  width={1200}
                  height={400}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              {/* Key Info Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="kv-info-card">
                  <Icon icon="tabler:user-star" className="kv-card-icon" />
                  <div>
                    <span className="text-[11px] text-[#8f4e15] font-bold uppercase block">Founder President</span>
                    <strong className="text-sm text-[#381306]">Dr. R. Mani Bhushan</strong>
                  </div>
                </div>
                <div className="kv-info-card">
                  <Icon icon="tabler:users" className="kv-card-icon" />
                  <div>
                    <span className="text-[11px] text-[#8f4e15] font-bold uppercase block">Vice President</span>
                    <strong className="text-sm text-[#381306]">Sri Aditya Bhushan</strong>
                  </div>
                </div>
                <div className="kv-info-card">
                  <Icon icon="tabler:home-heart" className="kv-card-icon" />
                  <div>
                    <span className="text-[11px] text-[#8f4e15] font-bold uppercase block">Distribution</span>
                    <strong className="text-sm text-[#802502]">Free to Every Home</strong>
                  </div>
                </div>
                <div className="kv-info-card">
                  <Icon icon="tabler:phone-call" className="kv-card-icon" />
                  <div>
                    <span className="text-[11px] text-[#8f4e15] font-bold uppercase block">Helpline</span>
                    <strong className="text-sm text-[#381306]">9848418582</strong>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="#request-idol-form" className="btn-kv-primary flex-1 justify-center">
                  <Icon icon="tabler:sparkles" className="text-lg text-[#fed777]" />
                  <span>{lang === 'te' ? 'శ్రీకృష్ణ ప్రతిమ కోసం నమోదు' : 'Request Free Idol'}</span>
                </a>
                <a
                  href="https://wa.me/919848418582?text=Jai%20Sri%20Krishna!%20I%20would%20like%20to%20participate%20in%20the%20Krishnam%20Vande%20Jagadgurum%20Free%20Krishna%20Idol%20Campaign."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kv-whatsapp"
                >
                  <Icon icon="tabler:brand-whatsapp" className="text-lg text-green-600" />
                  <span>WhatsApp: 9848418582</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BILINGUAL OFFICIAL PRESS RELEASE & PHILOSOPHY */}
      <section className="py-16 bg-[#fbf6ec] border-b border-[#ecd8bd]">
        <div className="kv-container max-w-5xl">
          <div className="text-center mb-10">
            <span className="kv-section-tag">
              <Icon icon="tabler:book-2" />
              <span>Official Press Release • అధికారిక పత్రికా ప్రకటన</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#381306] mt-3">
              {lang !== 'te' && (
                <span className="block">Historic Spiritual Movement by VTTF, Visakhapatnam</span>
              )}
              {lang !== 'en' && (
                <span className="block text-[#9c4503] text-xl sm:text-3xl mt-1">
                  విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్ ఆధ్వర్యంలో మహత్తర ఆధ్యాత్మిక ఉద్యమం
                </span>
              )}
            </h2>
          </div>

          <div className="space-y-6">
            {/* English Article Block */}
            {lang !== 'te' && (
              <article className="bg-white rounded-3xl p-6 sm:p-9 border-2 border-[#e4cca8] shadow-lg space-y-5 text-[#381306]">
                <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#f0e0c6] pb-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#802502]">
                    <Icon icon="tabler:map-pin" className="w-5 h-5 text-[#b34805]" />
                    <span>VISAKHAPATNAM — English Edition</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider bg-[#faeed8] text-[#802502] px-3 py-1 rounded-full border border-[#caa051]">
                    Bhagavad Gita Values
                  </span>
                </div>

                <p className="text-base leading-relaxed">
                  The promotional poster for the grand spiritual movement <strong>“Krishnam Vande Jagadgurum”</strong>,
                  organized under the auspices of the <strong>Visakha Travel and Tourism Foundation (VTTF)</strong>,
                  was ceremoniously unveiled by VTTF Founder &amp; President <strong>Dr. R. Mani Bhushan</strong> and
                  Vice President <strong>Sri Aditya Bhushan</strong> in Visakhapatnam.
                </p>

                <blockquote className="bg-[#fcf6ec] border-l-4 border-[#caa051] p-5 sm:p-6 rounded-r-2xl space-y-4">
                  <h3 className="font-serif font-bold text-lg text-[#802502]">
                    Speaking on this occasion, Dr. Mani Bhushan said:
                  </h3>
                  <p className="text-[15px] leading-relaxed italic text-[#4a2107]">
                    &ldquo;Lord Sri Krishna is the essence of human life. His timeless teachings delivered through the
                    <strong> Bhagavad Gita</strong> serve as a guiding lamp of life, prosperity, moral values,
                    self-confidence, love, responsibility, Dharma, and devotion to duty. The philosophy of Sri Krishna
                    instills positive thinking, courage, and unshakable faith in every individual.
                  </p>
                  <p className="text-[15px] leading-relaxed italic text-[#4a2107]">
                    Lord Krishna is not merely a divine form; His teachings are a practical life guide for every human being.
                    It is our heartfelt aspiration that having Lord Krishna’s sacred idol in every home will inspire spiritual
                    reflection, positive energy, self-confidence, universal love, peace, and joyful living.
                  </p>
                  <p className="text-[15px] leading-relaxed italic text-[#4a2107]">
                    With this noble resolve to provide a <strong>Lord Krishna idol free of cost to every household</strong>,
                    the Visakha Travel and Tourism Foundation is launching this monumental movement. This is not merely an idol
                    distribution program—it is a historic spiritual movement spreading devotion, righteousness (Dharma), human
                    values, and Sri Krishna’s living message across every family. We wholeheartedly invite everyone to participate,
                    extend their support, and carry the love of Lord Krishna to every doorstep.&rdquo;
                  </p>
                </blockquote>

                <p className="text-base leading-relaxed">
                  Speaking at the launch, Vice President <strong>Sri Aditya Bhushan</strong> stated that VTTF is committed to taking
                  this spiritual movement deep into communities and delivering Sri Krishna’s divine message to every family.
                </p>
              </article>
            )}

            {/* Telugu Article Block */}
            {lang !== 'en' && (
              <article className="bg-white rounded-3xl p-6 sm:p-9 border-2 border-[#e4cca8] shadow-lg space-y-5 text-[#381306]">
                <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#f0e0c6] pb-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#802502]">
                    <Icon icon="tabler:map-pin" className="w-5 h-5 text-[#b34805]" />
                    <span>విశాఖపట్నం — తెలుగు ప్రకటన</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider bg-[#faeed8] text-[#802502] px-3 py-1 rounded-full border border-[#caa051]">
                    పత్రికా ప్రకటన
                  </span>
                </div>

                <p className="text-base leading-relaxed">
                  విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్ (VTTF) ఆధ్వర్యంలో చేపడుతున్న మహత్తర ఆధ్యాత్మిక ఉద్యమం{' '}
                  <strong>“కృష్ణం వందే జగద్గురుమ్”</strong> కార్యక్రమానికి సంబంధించిన ప్రచార పోస్టర్‌ను ఫౌండేషన్ వ్యవస్థాపక అధ్యక్షులు{' '}
                  <strong>డాక్టర్ మణి భూషణ్</strong> మరియు ఉపాధ్యక్షులు <strong>శ్రీ ఆదిత్య భూషణ్</strong> ఘనంగా ఆవిష్కరించారు.
                </p>

                <blockquote className="bg-[#fcf6ec] border-l-4 border-[#caa051] p-5 sm:p-6 rounded-r-2xl space-y-4">
                  <h3 className="font-serif font-bold text-lg text-[#802502]">
                    ఈ సందర్భంగా డాక్టర్ మణి భూషణ్ మాట్లాడుతూ...
                  </h3>
                  <p className="text-[15px] leading-relaxed italic text-[#4a2107]">
                    &ldquo;శ్రీకృష్ణుడు మానవ జీవితానికి సర్వస్వం. భగవద్గీత ద్వారా మానవాళికి అందించిన ఆయన సందేశాలు జీవన జ్యోతి,
                    శ్రేయస్సు, నైతిక విలువలు, ఆత్మవిశ్వాసం, ప్రేమ, బాధ్యత, ధర్మం మరియు కర్తవ్య నిర్వహణకు మార్గదర్శకాలు. శ్రీకృష్ణ
                    తత్వం ప్రతి మనిషిలో సానుకూల ఆలోచనలను, ధైర్యాన్ని, జీవితంపై నమ్మకాన్ని పెంపొందిస్తుంది.
                  </p>
                  <p className="text-[15px] leading-relaxed italic text-[#4a2107]">
                    శ్రీకృష్ణుడు కేవలం ఒక దైవ స్వరూపం మాత్రమే కాదు; ఆయన బోధనలు ప్రతి మనిషికి జీవన మార్గదర్శకం. ఆయన ప్రతిమ ప్రతి
                    ఇంటిలో ఉండటం ద్వారా ఆధ్యాత్మిక చింతన, సానుకూల శక్తి, ఆత్మవిశ్వాసం, ప్రేమ, ప్రశాంతత మరియు సంతోషకరమైన జీవనానికి
                    స్ఫూర్తి కలగాలని మా ఆకాంక్ష.
                  </p>
                  <p className="text-[15px] leading-relaxed italic text-[#4a2107]">
                    అందుకే ప్రతి ఇంటిలో శ్రీకృష్ణుడి ప్రతిమను ఉచితంగా అందించాలనే గొప్ప సంకల్పంతో విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్
                    ఈ మహత్తర కార్యక్రమాన్ని ప్రారంభిస్తోంది. ఇది కేవలం ప్రతిమల పంపిణీ కార్యక్రమం కాదు. ప్రతి కుటుంబంలో భక్తి, ధర్మం,
                    మానవతా విలువలు మరియు శ్రీకృష్ణుని జీవన సందేశాలను విస్తరించే ఒక చారిత్రాత్మక ఆధ్యాత్మిక ఉద్యమం. ఈ పవిత్ర కార్యక్రమంలో
                    ప్రతి ఒక్కరూ భాగస్వాములై, తమ వంతు సహకారం అందించి, శ్రీకృష్ణ ప్రేమను ప్రతి ఇంటికీ చేరవేయాలని మనస్ఫూర్తిగా కోరుతున్నాము.&rdquo;
                  </p>
                </blockquote>

                <p className="text-base leading-relaxed">
                  ఈ సందర్భంగా ఉపాధ్యక్షులు <strong>శ్రీ ఆదిత్య భూషణ్</strong> మాట్లాడుతూ, ఈ ఉద్యమాన్ని ప్రజల్లోకి విస్తృతంగా తీసుకెళ్లి,
                  ప్రతి కుటుంబానికి శ్రీకృష్ణుని దివ్య సందేశాన్ని చేరవేయడానికి తమ ఫౌండేషన్ కృషి చేస్తుందని పేర్కొన్నారు.
                </p>
              </article>
            )}

            {/* Bilingual Slogan Banner */}
            <div className="bg-gradient-to-r from-[#682301] via-[#a64004] to-[#682301] rounded-2xl p-7 text-white text-center border-2 border-[#fed777] shadow-xl">
              {lang !== 'te' && (
                <div className="mb-3">
                  <div className="text-xl sm:text-2xl font-serif font-extrabold text-[#fed777]">
                    Our Resolve – Lord Krishna in Every Home!
                  </div>
                  <div className="text-lg sm:text-xl font-black tracking-wide mt-0.5">
                    Our Slogan – Krishnam Vande Jagadgurum!
                  </div>
                </div>
              )}
              {lang !== 'en' && (
                <div className={lang === 'both' ? 'pt-3 border-t border-[#fed777]/30' : ''}>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#fed777]">
                    మన సంకల్పం – ప్రతి ఇంటిలో శ్రీకృష్ణుడు!
                  </div>
                  <div className="text-lg sm:text-xl font-black tracking-wide mt-0.5">
                    మన నినాదం – కృష్ణం వందే జగద్గురుమ్!
                  </div>
                </div>
              )}
              <p className="text-xs sm:text-sm text-[#faefe1] mt-3 font-medium">
                Share Krishna’s love • Walk the path of Dharma • Fill every home with spiritual light | Hari Om! Jai Sri Krishna! 🙏🌸
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REQUEST IDOL / JOIN THE MOVEMENT FORM */}
      <section id="request-idol-form" className="py-16 bg-[#f7eedf]">
        <div className="kv-container max-w-3xl">
          <div className="bg-[#fdfaf3] rounded-3xl p-6 sm:p-10 border-2 border-[#caa051] shadow-2xl">
            <div className="text-center mb-8">
              <span className="kv-section-tag">
                <Icon icon="tabler:heart-handshake" />
                <span>Join the Sacred Mission • సేవా కార్యక్రమంలో భాగస్వాములు కండి</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#381306] mt-2">
                {lang === 'te'
                  ? 'ఉచిత శ్రీకృష్ణ ప్రతిమ కోసం నమోదు చేసుకోండి'
                  : 'Request Free Sri Krishna Idol or Join VTTF'}
              </h2>
              <p className="text-xs sm:text-sm text-[#733f1b] mt-1">
                Submit your details below or call/WhatsApp directly at <strong>9848418582</strong>.
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-[#f0fdf4] border border-green-300 text-green-900 p-6 rounded-2xl text-center space-y-2">
                <Icon icon="tabler:circle-check" className="text-4xl text-green-600 mx-auto" />
                <h4 className="font-bold text-lg">Jai Sri Krishna! / జై శ్రీకృష్ణ!</h4>
                <p className="text-sm">
                  Your request has been prepared for WhatsApp (9848418582). Our VTTF coordination team will reach out to you soon.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-3 px-4 py-2 bg-green-700 text-white rounded-full text-xs font-bold hover:bg-green-800"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                      Full Name / పూర్తి పేరు *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sri Rama Krishna"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                      Phone / వాట్సాప్ నెంబర్ *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9848418582"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                      City / Area / ప్రాంతం *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Visakhapatnam / MVP Colony"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                      Participation Option / విభాగం *
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                    >
                      <option value="request_idol">Request Free Sri Krishna Idol for Home</option>
                      <option value="volunteer_distribution">Volunteer for Local Distribution Drive</option>
                      <option value="sponsor_idols">Sponsor Krishna Idols for Families</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                    Address / Notes / సందేశం
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share your full address or how you would like to contribute..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ba3903] via-[#8e2e03] to-[#5a1c00] text-white font-bold text-base flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all border border-[#fed777]"
                >
                  <Icon icon="tabler:brand-whatsapp" className="text-xl text-[#fed777]" />
                  <span>Send Request via WhatsApp (9848418582) / పంపండి</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#fdfaf3] rounded-2xl border-4 border-[#caa051] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#3a1300] to-[#200700] text-[#fed777] border-b-2 border-[#caa051]">
              <span className="font-serif text-sm sm:text-base font-bold text-white truncate">
                {selectedImage.titleEn}
              </span>
              <button
                onClick={() => setSelectedImage(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <Icon icon="tabler:x" className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[70vh] min-h-[280px] flex items-center justify-center bg-[#1e0901] p-4">
              <Image
                src={selectedImage.src}
                alt={selectedImage.titleEn}
                width={1000}
                height={700}
                unoptimized
                className="max-h-[64vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>

            <div className="p-4 sm:p-5 bg-[#fdfaf3] border-t border-[#ecd7bc]">
              <h3 className="font-serif font-black text-lg text-[#381306]">{selectedImage.titleEn}</h3>
              <p className="text-sm font-bold text-[#802502] mt-0.5">{selectedImage.titleTe}</p>
              <p className="text-xs sm:text-sm text-[#552003] mt-1.5">{selectedImage.descEn}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .kv-page-wrapper {
          background-color: #f7eedf;
          color: #381306;
          min-height: 100vh;
        }
        .kv-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 18px;
        }
        .kv-lang-bar {
          background: linear-gradient(180deg, #fcead0 0%, #f7dcba 100%);
          border-bottom: 1px solid #e2be8e;
        }
        .kv-hero-section {
          background: linear-gradient(180deg, rgba(255, 250, 240, 0.42) 0%, rgba(252, 242, 224, 0.40) 50%, rgba(247, 238, 223, 0.72) 100%),
                      url('/images/backgrounds/bg-krishnam-vande-sacred.jpg') center/cover no-repeat;
          padding: 46px 0 58px 0;
          border-bottom: 2px solid #caa051;
        }
        .kv-info-card {
          background: #fdfaf3;
          border: 1.5px solid #e7cdab;
          border-radius: 14px;
          padding: 10px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 3px 10px rgba(60, 25, 4, 0.08);
        }
        .kv-card-icon {
          font-size: 1.55rem;
          color: #b5740a;
          flex-shrink: 0;
        }
        .kv-section-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #fdf1dd;
          border: 1px solid #dcb26c;
          padding: 4px 14px;
          border-radius: 50px;
          color: #7b3803;
          font-weight: 700;
          font-size: 0.76rem;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }
        .btn-kv-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(180deg, #b86205 0%, #893d01 100%);
          color: #ffffff;
          font-weight: 800;
          font-size: 0.9rem;
          padding: 11px 20px;
          border-radius: 50px;
          border: 1.5px solid #fed777;
          box-shadow: 0 4px 14px rgba(125, 53, 0, 0.35);
          text-decoration: none;
          transition: transform 0.2s ease;
        }
        .btn-kv-primary:hover {
          transform: translateY(-2px);
        }
        .btn-kv-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #381306;
          font-weight: 800;
          font-size: 0.9rem;
          padding: 11px 18px;
          border-radius: 50px;
          border: 1.5px solid #caa051;
          box-shadow: 0 4px 12px rgba(60, 25, 4, 0.12);
          text-decoration: none;
          transition: transform 0.2s ease;
        }
        .btn-kv-whatsapp:hover {
          transform: translateY(-2px);
          background: #faefe1;
        }
      `}</style>
    </div>
  )
}
