'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'

export default function ThanksVisakhaDivineUtsavPage() {
  const [lang, setLang] = useState<'both' | 'en' | 'te'>('both')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'award_nomination', // or 'stall_booking' or 'sponsor'
    serviceOrBrand: '',
    message: ''
  })

  const galleryImages = [
    {
      src: '/images/divine-utsav/ttd-maha-lakshmi-deepapooja-vuda-park.jpg',
      titleEn: 'Brochure Launch at TTD Maha Lakshmi Deepapooja (VUDA Park)',
      titleTe: 'టీటీడీ మహాలక్ష్మి దీపపూజ వేదికపై బ్రోచర్ ఆవిష్కరణ (వుడా పార్క్, విశాఖ)',
      category: 'launch'
    },
    {
      src: '/images/press-new/nigha-aajtak-ap-award-2025-chandrababu-naidu.jpg',
      titleEn: 'AP State Tourism Award 2025 Presented by Hon’ble CM Nara Chandrababu Naidu',
      titleTe: 'ముఖ్యమంత్రి శ్రీ నారా చంద్రబాబు నాయుడు గారి చేతుల మీదుగా రాష్ట్ర పర్యాటక పురస్కారం 2025',
      category: 'awards'
    },
    {
      src: '/images/divine-utsav/satti-ramakrishna-reddy-launch-banner.jpg',
      titleEn: 'Brochure Grand Inauguration by Sri Satti Rama Krishna Reddy & Dr. Mani Bhushan',
      titleTe: 'శ్రీ సత్తి రామకృష్ణ రెడ్డి & డా. మణి భూషణ్ చేతుల మీదుగా బ్రోచర్ ఆవిష్కరణ',
      category: 'launch'
    },
    {
      src: '/images/press-new/greater-today-daspalla-raghavendra-rao.jpg',
      titleEn: 'Poster Release by Hotel Daspalla MD Raghavendra Rao & Dr. Mani Bhushan',
      titleTe: 'హోటల్ దసపల్లా ఎండీ రాఘవేంద్రరావు చేతుల మీదుగా పోస్టర్ విడుదల',
      category: 'press'
    },
    {
      src: '/images/press-new/sudinam-sarada-peetham-swaroopanandendra.jpg',
      titleEn: 'Brochure Launch by Sarada Peetham Pontiff Swaroopanandendra Saraswati',
      titleTe: 'శ్రీ శారదాపీఠం అధిపతి శ్రీ స్వరూపానందేంద్ర సరస్వతి చేతుల మీదుగా ఆవిష్కరణ',
      category: 'launch'
    },
    {
      src: '/images/press-new/visakha-today-4th-anniversary.jpg',
      titleEn: 'Visakha Today: 4th Anniversary Celebrations at Hotel Daspalla',
      titleTe: 'విశాఖ టుడే: ఘనంగా 4వ వార్షికోత్సవ వేడుకలు (దసపల్లా వేదిక)',
      category: 'press'
    },
    {
      src: '/images/celebration-new/i-love-tv2rism-5th-anniversary.jpg',
      titleEn: '5th Anniversary Celebrations: "I ❤️ TV2RISM" Milestone Convocation',
      titleTe: '5వ వార్షికోత్సవ వేడుక: "ఐ లవ్ టీవీ2రిజం" ప్రస్థానం',
      category: 'launch'
    },
    {
      src: '/images/celebration-new/brahma-kumaris-award-stage.jpg',
      titleEn: 'Stage Felicitation Ceremony with Brahma Kumaris Leadership',
      titleTe: 'బ్రహ్మకుమారీస్ ప్రముఖుల సమక్షంలో పురస్కార ప్రదానం',
      category: 'awards'
    },
    {
      src: '/images/divine-utsav/satti-ramakrishna-reddy-launch-photo.jpg',
      titleEn: 'Brochure Inauguration Ceremony with Sri Satti Rama Krishna Reddy',
      titleTe: 'శ్రీ సత్తి రామకృష్ణ రెడ్డి (మాజీ ఛైర్మన్, వేర్‌హౌస్ కార్పొరేషన్) సమక్షంలో వేడుక',
      category: 'launch'
    },
    {
      src: '/images/divine-utsav/awards-stage-banner.jpg',
      titleEn: 'National Seva Samman Award 2027 - Official Stage Banner',
      titleTe: 'నేషనల్ సేవా సమ్మాన్ అవార్డ్స్ 2027 - అధికారిక స్టేజ్ బ్యానర్',
      category: 'awards'
    },
    {
      src: '/images/divine-utsav/dr-srujana-devi-miss-universe-india.jpg',
      titleEn: 'Dr. Srujana Devi (Miss Universe India Winner) with Dr. Mani Bhushan',
      titleTe: 'మిస్ యూనివర్స్ ఇండియా విజేత డా. సృజన దేవి & డా. మణి భూషణ్ ఆహ్వానం',
      category: 'guests'
    },
    {
      src: '/images/divine-utsav/brochure-anniversary-milestones.jpg',
      titleEn: '8th Anniversary Celebrations & 2019-2027 Milestones Brochure',
      titleTe: '8వ వార్షికోత్సవ వేడుకలు & 2019-2027 ప్రస్థానం బ్రోచర్',
      category: 'brochure'
    },
    {
      src: '/images/divine-utsav/local-brands-festival-banner.jpg',
      titleEn: 'Grand Local Brands Festival 2027 (Made in Andhra Shopping)',
      titleTe: 'గ్రాండ్ లోకల్ బ్రాండ్స్ ఫెస్టివల్ 2027 (మేడ్ ఇన్ ఆంధ్ర)',
      category: 'festival'
    },
    {
      src: '/images/divine-utsav/local-brands-festival-vertical.jpg',
      titleEn: 'Local Brands Festival Stall Booking (₹4,999/- Only)',
      titleTe: 'లోకల్ బ్రాండ్స్ ఫెస్టివల్ స్టాల్ బుకింగ్ వివరాలు (₹4,999/-)',
      category: 'festival'
    },
    {
      src: '/images/divine-utsav/stephanie-launch-invitation.jpg',
      titleEn: 'Official Launch with Stephanie Renee dos Santos from Kerala',
      titleTe: 'అంతర్జాతీయ గురువు శ్రీమతి స్టేఫినీ రెనీ డోస్ సెంటోస్ చేతులమీదుగా ఆవిష్కరణ',
      category: 'launch'
    },
    {
      src: '/images/divine-utsav/admin-office-brochure-launch-photo.jpg',
      titleEn: 'Brochure Launch Ceremony at TV2RISM AI Admin Office, MVP Colony',
      titleTe: 'టీవీ2రిజం అడ్మిన్ ఆఫీస్, MVP కాలనీలో బ్రోచర్ ఆవిష్కరణ వేడుక',
      category: 'launch'
    },
    {
      src: '/images/divine-utsav/mbc-news-tourism-officials.jpg',
      titleEn: 'District Tourism & APTDC Officials Launch Brochure (MBC News)',
      titleTe: 'పర్యాటక శాఖ & ఏపీటీడీసీ అధికారులు బ్రోచర్ ఆవిష్కరణ (MBC న్యూస్)',
      category: 'press'
    },
    {
      src: '/images/divine-utsav/news-leader-tourism-officials.jpg',
      titleEn: 'News Leader Daily Coverage on National Seva Samman Award 2027',
      titleTe: 'న్యూస్‌లీడర్ దినపత్రికలో ప్రత్యేక వార్తా కథనం',
      category: 'press'
    },
    {
      src: '/images/divine-utsav/mbc-news-stephanie-launch.jpg',
      titleEn: 'MBC Premium News: Launch with Stephanie Renee dos Santos',
      titleTe: 'ఎం.బి.సి ప్రీమియం న్యూస్ కవరేజ్: స్టేఫినీ చేతుల మీదుగా ఆవిష్కరణ',
      category: 'press'
    },
    {
      src: '/images/divine-utsav/vvip-entry-pass.jpg',
      titleEn: 'VVIP Entry Pass - Admits One (Jan 1, 2027)',
      titleTe: 'వి.వి.ఐ.పి ఎంట్రీ పాస్ - నూతన సంవత్సర వేడుకలు (1-1-2027)',
      category: 'passes'
    },
    {
      src: '/images/divine-utsav/event-sponsor-flyer.jpg',
      titleEn: 'Be a Proud Event Sponsor (Associate Sponsor ₹1,00,000/-)',
      titleTe: 'ఈవెంట్ స్పాన్సర్‌షిప్ వివరాలు (అసోసియేట్ స్పాన్సర్ ₹1,00,000/-)',
      category: 'sponsor'
    }
  ]

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const textMsg = `*THANKS VISAKHA DIVINE UTSAV 2027 INQUIRY*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Category:* ${formData.type}%0A*Service/Brand:* ${formData.serviceOrBrand}%0A*Message:* ${formData.message}`
    window.open(`https://wa.me/919848418582?text=${textMsg}`, '_blank')
    setFormSubmitted(true)
  }

  return (
    <div className="utsav-page-wrapper">
      {/* 1. TOP BILINGUAL TOGGLE & ANNOUNCEMENT BAR */}
      <section className="utsav-lang-bar">
        <div className="utsav-container flex flex-wrap items-center justify-between gap-4 py-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#421903]">
            <Icon icon="tabler:sparkles" className="text-[#c6891e] text-lg animate-pulse" />
            <span>
              {lang === 'te'
                ? 'టీవీ2రిజం ఏఐ 8వ వార్షికోత్సవం • నూతన సంవత్సరం 1-1-2027'
                : lang === 'en'
                ? 'TV2RISM AI 8th Anniversary • New Year 1-1-2027'
                : 'TV2RISM AI 8th Anniversary • 8వ వార్షికోత్సవం (01-01-2027)'}
            </span>
          </div>

          <div className="flex items-center gap-2 bg-[#ebd5b3] p-1 rounded-full border border-[#d6b788]">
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
              onClick={() => setLang('te')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'te' ? 'bg-[#7a3205] text-[#fed777] shadow' : 'text-[#4e2203] hover:text-black'
              }`}
            >
              తెలుగు
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-[#7a3205] text-[#fed777] shadow' : 'text-[#4e2203] hover:text-black'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </section>

      {/* 2. GRAND HERO SECTION */}
      <section className="utsav-hero-section">
        <div className="utsav-container">

          {/* 1. IMAGE & VIDEO SECTION FIRST (2/3 Left Image 2x Bigger, 1/3 Right Vertical Video) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full max-w-[1400px] mx-auto mb-14">
            {/* Left: Official Stage Banner Image (Fills complete 2/3 = col-span-8, 2x bigger) */}
            <div className="lg:col-span-8 w-full">
              <div
                className="relative w-full rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(70,25,3,0.45)] border-4 border-[#caa051] cursor-pointer group bg-[#250d03]"
                onClick={() => setSelectedImage('/images/divine-utsav/awards-stage-banner.jpg')}
              >
                <Image
                  src="/images/divine-utsav/awards-stage-banner.jpg"
                  alt="National Seva Samman Award 2027 Official Stage Banner"
                  width={2400}
                  height={1350}
                  className="w-full h-auto min-h-[420px] sm:min-h-[520px] lg:min-h-[620px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#fed777] text-[#381306] font-extrabold px-6 py-3 rounded-full text-base flex items-center gap-2 shadow-2xl border-2 border-white">
                    <Icon icon="tabler:zoom-in" className="text-xl" />
                    Enlarge Official Stage Banner
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Vertical Video Player (Fills 1/3 = col-span-4, 9:16 Reel Format) */}
            <div className="lg:col-span-4 w-full flex flex-col items-center">
              <div className="w-full max-w-[380px] lg:max-w-[420px] rounded-3xl overflow-hidden border-4 border-[#caa051] shadow-[0_30px_70px_rgba(70,25,3,0.45)] bg-black relative">
                <div className="bg-gradient-to-r from-[#7a2c03] to-[#461701] text-[#fed777] text-xs font-bold py-3 px-4 flex items-center justify-between border-b border-[#caa051]/40">
                  <span className="flex items-center gap-1.5">
                    <Icon icon="tabler:device-mobile" className="text-base text-[#fed777]" />
                    <span>Official Video Reel (9:16)</span>
                  </span>
                  <span className="text-[10px] bg-[#caa051]/25 text-[#fed777] px-2.5 py-0.5 rounded-full border border-[#caa051]/40 font-bold">HD</span>
                </div>
                <div className="relative aspect-[9/16] w-full bg-black flex items-center justify-center">
                  <video
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src="/images/divine-utsav/divine-utsav-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
              <span className="text-xs sm:text-sm text-[#7e4719] mt-3 font-bold flex items-center gap-1.5 bg-[#fdfaf3] px-4 py-1.5 rounded-full border border-[#ebd8be] shadow-sm">
                <Icon icon="tabler:sparkles" className="text-[#caa051]" />
                <span>Watch Official Celebration Reel • వీడియో చూడండి</span>
              </span>
            </div>
          </div>

          {/* 2. TITLE, AWARD RIBBON & DETAILS AFTER IMAGE/VIDEO */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fdeece] border border-[#d8aa53] text-[#783602] font-bold text-xs uppercase tracking-widest shadow-sm mb-4">
              <Icon icon="tabler:award" className="text-lg text-[#b87c0a]" />
              <span>TV2RISM AI Presents • 8th Anniversary Celebrations</span>
            </div>

            <h1 className="utsav-main-title font-serif">
              {lang !== 'te' && (
                <span 
                  className="block text-[#361300] font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight"
                  style={{
                    textShadow: '2px 4px 14px rgba(60, 20, 2, 0.40), 0 2px 6px rgba(0, 0, 0, 0.25), 0 0 28px rgba(254, 215, 119, 0.45)'
                  }}
                >
                  Thanks Visakha Divine Utsav 2027
                </span>
              )}
              {lang !== 'en' && (
                <span 
                  className="block text-[#963c02] font-bold text-2xl sm:text-4xl lg:text-5xl mt-2 leading-snug"
                  style={{
                    textShadow: '2px 4px 14px rgba(60, 20, 2, 0.35), 0 2px 6px rgba(0, 0, 0, 0.20), 0 0 24px rgba(254, 215, 119, 0.40)'
                  }}
                >
                  థాంక్స్ విశాఖ డివైన్ ఉత్సవ్ – 2027
                </span>
              )}
            </h1>

            <div className="utsav-badge-ribbon my-4">
              <span className="text-lg sm:text-2xl font-serif font-bold text-[#fed777] tracking-wider uppercase">
                🏆 NATIONAL SEVA SAMMAN AWARD 2027 🏆
              </span>
              <p className="text-xs sm:text-sm text-[#faefe1] font-medium mt-1">
                {lang === 'te'
                  ? 'ప్రతిభకు గుర్తింపు… సేవకు గౌరవం… పర్యాటకానికి ప్రోత్సాహం… సమాజానికి స్ఫూర్తి!'
                  : 'Recognising Extraordinary Services, Social Work, Art, Culture & Tourism Innovation!'}
              </p>
            </div>

            {/* Event Key Highlights Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6 max-w-4xl mx-auto text-left">
              <div className="utsav-info-card">
                <Icon icon="tabler:calendar-event" className="utsav-card-icon" />
                <div>
                  <span className="text-xs text-[#8f4e15] font-bold uppercase block">Event Date / తేదీ</span>
                  <strong className="text-sm text-[#381306]">01 January 2027</strong>
                  <span className="text-[11px] text-[#6e4e37] block">New Year Celebration</span>
                </div>
              </div>

              <div className="utsav-info-card">
                <Icon icon="tabler:trophy" className="utsav-card-icon" />
                <div>
                  <span className="text-xs text-[#8f4e15] font-bold uppercase block">Nomination / నామినేషన్</span>
                  <strong className="text-sm text-[#802502]">₹4,999/- Only</strong>
                  <span className="text-[11px] text-[#6e4e37] block">Deadline: 25 Dec 2026</span>
                </div>
              </div>

              <div className="utsav-info-card">
                <Icon icon="tabler:ticket" className="utsav-card-icon" />
                <div>
                  <span className="text-xs text-[#8f4e15] font-bold uppercase block">VIP Pass / వి.ఐ.పి పాస్</span>
                  <strong className="text-sm text-[#802502]">₹999/- Only</strong>
                  <span className="text-[11px] text-[#6e4e37] block">Admits One (Jan 1)</span>
                </div>
              </div>

              <div className="utsav-info-card">
                <Icon icon="tabler:phone-call" className="utsav-card-icon" />
                <div>
                  <span className="text-xs text-[#8f4e15] font-bold uppercase block">Contact / సంప్రదించండి</span>
                  <strong className="text-sm text-[#381306]">9848418582</strong>
                  <span className="text-[11px] text-[#6e4e37] block">Dr. Mani Bhushan</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mt-6">
              <a href="#nominate-form" className="btn-utsav-primary">
                <Icon icon="tabler:trophy" className="text-xl" />
                <span>{lang === 'te' ? 'అవార్డు నామినేషన్ (₹4,999/-)' : 'Nominate for Award (₹4,999/-)'}</span>
              </a>

              <a href="#nominate-form" className="btn-utsav-secondary" style={{ background: '#fdf2db', borderColor: '#caa051' }}>
                <Icon icon="tabler:ticket" className="text-xl text-[#b87c0a]" />
                <span>{lang === 'te' ? 'వి.ఐ.పి పాస్ బుకింగ్ (₹999/- మాత్రమే)' : 'VIP Entry Pass (₹999/- Only)'}</span>
              </a>

              <a href="#stall-booking" className="btn-utsav-secondary">
                <Icon icon="tabler:building-store" className="text-xl" />
                <span>{lang === 'te' ? 'స్టాల్ బుక్ చేసుకోండి (₹4,999/-)' : 'Book a Stall (₹4,999/-)'}</span>
              </a>

              <a
                href="https://wa.me/919848418582?text=Hello%20TV2RISM%20AI,%20I%20am%20interested%20in%20Thanks%20Visakha%20Divine%20Utsav%202027,%20National%20Seva%20Samman%20Award%20(Rs.4999)%20and%20VIP%20Pass%20(Rs.999)."
                target="_blank"
                rel="noreferrer"
                className="btn-utsav-whatsapp"
              >
                <Icon icon="tabler:brand-whatsapp" className="text-xl text-green-500" />
                <span>WhatsApp: 9848418582</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT NATIONAL SEVA SAMMAN AWARD 2027 (DUAL LANGUAGE) */}
      <section className="py-16 bg-[#fbf6ec]">
        <div className="utsav-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="utsav-section-tag">
                <Icon icon="tabler:crown" />
                <span>National Prestige • జాతీయ ప్రతిష్ఠ</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#381306] mt-3 mb-4 leading-snug">
                {lang !== 'te' && (
                  <span className="block">National Seva Samman Award 2027</span>
                )}
                {lang !== 'en' && (
                  <span className="block text-[#9c4503] font-bold text-2xl sm:text-3xl mt-1">
                    నేషనల్ సేవా సమ్మాన్ అవార్డ్ – 2027
                  </span>
                )}
              </h2>

              {/* Bilingual Descriptions */}
              {lang !== 'te' && (
                <div className="text-[#512c12] text-base leading-relaxed space-y-3 mb-4">
                  <p>
                    On the joyous occasion of the <strong>8th Anniversary Celebrations of TV2RISM AI</strong>,
                    we are delighted to invite applications and nominations for the prestigious
                    <strong> “NATIONAL SEVA SAMMAN AWARD 2027”</strong>.
                  </p>
                  <p>
                    This national award honours individuals, social reformers, artists, innovators, and leaders
                    who have made outstanding contributions through selfless social dedication, inspiring talent,
                    and exemplary community service.
                  </p>
                  <blockquote className="border-l-4 border-[#caa051] pl-4 italic text-[#773f15] font-serif">
                    “Recognising your service… Honouring your talent… A prestigious national platform for your inspiration!”
                  </blockquote>
                </div>
              )}

              {lang !== 'en' && (
                <div className="text-[#3b1702] text-base leading-relaxed space-y-3 bg-[#fdfaf3] p-5 rounded-xl border border-[#ebd3b2] shadow-sm">
                  <p className="font-semibold text-[#8b3a03]">
                    సేవా భావం, సమాజానికి అంకితభావం, ప్రతిభ, స్ఫూర్తిదాయకమైన కృషితో తమదైన ముద్ర వేసిన వ్యక్తులను గౌరవించేందుకు TV2RISM AI ఆధ్వర్యంలో జాతీయ స్థాయి ప్రతిష్ఠాత్మక “NATIONAL SEVA SAMMAN AWARD 2027” కార్యక్రమానికి దరఖాస్తులు ఆహ్వానిస్తున్నాము.
                  </p>
                  <p>
                    ప్రతిభావంతులు, స్ఫూర్తిదాయక వ్యక్తులు, సమాజ సేవకులు తమ సేవలు మరియు విజయాలను గుర్తింపుగా నిలిపే ఈ గొప్ప వేదికలో భాగస్వాములు కావాలని మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము.
                  </p>
                  <ul className="space-y-1.5 text-sm font-medium text-[#5e2702] pt-2">
                    <li className="flex items-center gap-2">
                      <Icon icon="tabler:calendar" className="text-[#b27606]" />
                      <strong>కార్యక్రమ తేదీ:</strong> 1 జనవరి 2027 (నూతన సంవత్సర వేడుకల సందర్భంగా)
                    </li>
                    <li className="flex items-center gap-2">
                      <Icon icon="tabler:clock" className="text-[#b27606]" />
                      <strong>దరఖాస్తుల చివరి తేదీ:</strong> 25 డిసెంబర్ 2026
                    </li>
                    <li className="flex items-center gap-2">
                      <Icon icon="tabler:users" className="text-[#b27606]" />
                      <strong>పరిమిత సీట్లు మాత్రమే:</strong> నేడే నమోదు చేసుకోండి!
                    </li>
                    <li className="flex items-center gap-2">
                      <Icon icon="tabler:phone" className="text-[#b27606]" />
                      <strong>హెల్ప్‌లైన్:</strong> 9848418582
                    </li>
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="bg-[#faecd7] px-4 py-2.5 rounded-xl border-2 border-[#caa051] shadow-sm">
                  <span className="block text-xs uppercase font-extrabold text-[#7e3f05]">Nomination Fee / నమోదు రుసుము</span>
                  <span className="text-base font-black text-[#802502]">₹4,999/- Only</span>
                </div>
                <div className="bg-[#f5e4cb] px-4 py-2.5 rounded-xl border border-[#dfbe8e]">
                  <span className="block text-xs uppercase font-bold text-[#7e3f05]">Eligibility / అర్హులు</span>
                  <span className="text-sm font-semibold text-[#3a1804]">Social Workers, Artists, Youth, Innovators</span>
                </div>
                <div className="bg-[#f5e4cb] px-4 py-2.5 rounded-xl border border-[#dfbe8e]">
                  <span className="block text-xs uppercase font-bold text-[#7e3f05]">Organizer / నిర్వాహకులు</span>
                  <span className="text-sm font-semibold text-[#3a1804]">Dr. Mani Bhushan (TV2RISM AI)</span>
                </div>
              </div>
            </div>

            {/* Poster Card */}
            <div className="lg:col-span-6">
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#caa051] cursor-pointer group"
                onClick={() => setSelectedImage('/images/divine-utsav/awards-stage-banner.jpg')}
              >
                <Image
                  src="/images/divine-utsav/awards-stage-banner.jpg"
                  alt="National Seva Samman Award 2027"
                  width={900}
                  height={600}
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#fed777] text-[#381306] font-bold px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-lg">
                    <Icon icon="tabler:zoom-in" />
                    Click to Zoom
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GRAND LOCAL BRANDS FESTIVAL 2027 SECTION */}
      <section id="stall-booking" className="py-16 bg-[#f7eedf] border-y border-[#ebd1aa]">
        <div className="utsav-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="utsav-section-tag">
              <Icon icon="tabler:shopping-cart" />
              <span>Made In Andhra • లోకల్ బ్రాండ్స్ ఫెస్టివల్</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#381306] mt-3">
              {lang !== 'te' && <span>Grand Local Brands Festival 2027</span>}
              {lang !== 'en' && (
                <span className="block text-[#a04604] font-bold text-2xl sm:text-4xl mt-1">
                  గ్రాండ్ లోకల్ బ్రాండ్స్ ఫెస్టివల్ – 2027
                </span>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#6b3c1b] font-medium mt-2">
              {lang === 'te'
                ? 'మన ఆంధ్రప్రదేశ్ లో తయారైన స్థానిక ఉత్పత్తులు, హస్తకళలు, స్వదేశీ బ్రాండ్లు, వ్యాపార సేవలకు ఒకే వేదికపై గొప్ప అవకాశం!'
                : 'A Made In Andhra Shopping Mahotsavam – Showcase your handicraft, indigenous brands, products & services to thousands!'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Festival Banner Image */}
            <div className="lg:col-span-7">
              <div
                className="rounded-2xl overflow-hidden border-2 border-[#caa051] shadow-xl cursor-pointer group"
                onClick={() => setSelectedImage('/images/divine-utsav/local-brands-festival-banner.jpg')}
              >
                <Image
                  src="/images/divine-utsav/local-brands-festival-banner.jpg"
                  alt="Grand Local Brands Festival 2027 Banner"
                  width={1100}
                  height={600}
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                <div className="bg-[#fef9f0] p-3 rounded-xl border border-[#e8d2b4] text-center">
                  <Icon icon="tabler:clock" className="text-2xl text-[#b47704] mx-auto mb-1" />
                  <span className="text-[11px] uppercase font-bold text-[#7e3b04] block">Timings / సమయం</span>
                  <strong className="text-xs text-[#381306]">11:00 AM – 5:00 PM</strong>
                </div>

                <div className="bg-[#fef9f0] p-3 rounded-xl border border-[#e8d2b4] text-center">
                  <Icon icon="tabler:calendar" className="text-2xl text-[#b47704] mx-auto mb-1" />
                  <span className="text-[11px] uppercase font-bold text-[#7e3b04] block">Date / తేదీ</span>
                  <strong className="text-xs text-[#381306]">01-01-2027 (Friday)</strong>
                </div>

                <div className="bg-[#fef9f0] p-3 rounded-xl border border-[#e8d2b4] text-center">
                  <Icon icon="tabler:map-pin" className="text-2xl text-[#b47704] mx-auto mb-1" />
                  <span className="text-[11px] uppercase font-bold text-[#7e3b04] block">City / వేదిక</span>
                  <strong className="text-xs text-[#381306]">Visakhapatnam</strong>
                </div>

                <div className="bg-[#fef9f0] p-3 rounded-xl border border-[#e8d2b4] text-center">
                  <Icon icon="tabler:coin" className="text-2xl text-[#b47704] mx-auto mb-1" />
                  <span className="text-[11px] uppercase font-bold text-[#7e3b04] block">Stall Fee / రుసుము</span>
                  <strong className="text-xs text-[#b82703]">₹4,999/- Only</strong>
                </div>
              </div>
            </div>

            {/* Stall Booking Offer Details Card */}
            <div className="lg:col-span-5">
              <div className="utsav-stall-card">
                <div className="flex items-center justify-between pb-3 border-b border-[#eed4b6]">
                  <div>
                    <span className="text-xs font-bold text-[#8d4705] uppercase tracking-wider">Special Festival Offer</span>
                    <h3 className="text-xl font-serif font-bold text-[#381306]">Stall Booking / స్టాల్ బుకింగ్</h3>
                  </div>
                  <span className="text-2xl font-extrabold text-[#c73403] font-serif">₹4,999/-</span>
                </div>

                <ul className="space-y-3 my-5 text-sm text-[#481c03]">
                  <li className="flex items-start gap-2.5">
                    <Icon icon="tabler:circle-check" className="text-green-600 text-lg flex-shrink-0 mt-0.5" />
                    <span><strong>Complimentary Lunch &amp; Table</strong> / ఉచిత భోజనం మరియు టేబుల్ సౌకర్యం</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Icon icon="tabler:certificate" className="text-green-600 text-lg flex-shrink-0 mt-0.5" />
                    <span><strong>Participation Certificate &amp; Award</strong> / ప్రశంసా పత్రం మరియు అవార్డు</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Icon icon="tabler:user-check" className="text-green-600 text-lg flex-shrink-0 mt-0.5" />
                    <span><strong>1 Person Admitted Per Stall</strong> / ఒక్కో స్టాల్ కు ఒకరికి మాత్రమే ప్రవేశం</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Icon icon="tabler:speakerphone" className="text-green-600 text-lg flex-shrink-0 mt-0.5" />
                    <span><strong>Showcase to Thousands</strong> / స్థానిక ఉత్పత్తులు, హస్తకళలకు విస్తృత మార్కెట్ ప్రచారం</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Icon icon="tabler:ticket" className="text-amber-700 text-lg flex-shrink-0 mt-0.5" />
                    <span><strong>Visitor fee applicable</strong> for general public entries</span>
                  </li>
                </ul>

                <div className="bg-[#fce9cd] p-3.5 rounded-lg border border-[#e5be85] mb-5">
                  <p className="text-xs font-semibold text-[#8a3e02]">
                    ⚠️ <strong>పరిమిత సంఖ్యలో మాత్రమే స్టాల్స్ అందుబాటులో ఉన్నాయి!</strong> ముందుగా బుక్ చేసుకున్న వారికి ప్రాధాన్యత ఇవ్వబడుతుంది.
                  </p>
                </div>

                <a
                  href="https://wa.me/919848418582?text=Hello%20Dr.%20Mani%20Bhushan%20Sir,%20I%20want%20to%20book%20a%20stall%20for%20Grand%20Local%20Brands%20Festival%202027%20(Rs.4999)."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-[#ba3903] to-[#8d2701] text-white font-bold text-center flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all text-sm"
                >
                  <Icon icon="tabler:phone-calling" className="text-lg" />
                  <span>Call to Book Stall: 9848418582</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GUESTS OF HONOUR & LAUNCH DIGNITARIES */}
      <section className="py-16 bg-[#fbf6ec]">
        <div className="utsav-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="utsav-section-tag">
              <Icon icon="tabler:users" />
              <span>Dignitaries &amp; Guests of Honour • విశిష్ట అతిథులు</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#381306] mt-3">
              Distinguished Personalities &amp; Patrons
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Guest 1: Dr. Mani Bhushan */}
            <div className="utsav-guest-card">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#caa051] mx-auto mb-4 relative shadow-md">
                <Image
                  src="/images/divine-utsav/dr-srujana-devi-miss-universe-india.jpg"
                  alt="Dr. Mani Bhushan"
                  fill
                  className="object-cover object-right"
                />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#381306]">Dr. Mani Bhushan</h3>
              <span className="text-xs font-semibold text-[#8f4e15] uppercase tracking-wider block mb-2">
                Founder &amp; Director – TV2RISM AI
              </span>
              <p className="text-xs text-[#5c371d] leading-relaxed">
                Visionary, Film Director, 8 Times AP State Tourism Awardee, and passionate promoter dedicated to world-class tourism innovation and culture.
              </p>
            </div>

            {/* Guest 2: Dr. Srujana Devi */}
            <div className="utsav-guest-card">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#caa051] mx-auto mb-4 relative shadow-md">
                <Image
                  src="/images/divine-utsav/dr-srujana-devi-miss-universe-india.jpg"
                  alt="Dr. Srujana Devi"
                  fill
                  className="object-cover object-left"
                />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#381306]">Dr. Srujana Devi</h3>
              <span className="text-xs font-semibold text-[#8f4e15] uppercase tracking-wider block mb-2">
                Winner – Miss Universe India 2025
              </span>
              <p className="text-xs text-[#5c371d] leading-relaxed">
                Guest of Honour supporting the global promotion of Visakhapatnam, Andhra Pradesh traditions, and India’s spiritual tourism.
              </p>
            </div>

            {/* Guest 3: Sri Satti Rama Krishna Reddy */}
            <div className="utsav-guest-card">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#caa051] mx-auto mb-4 relative shadow-md">
                <Image
                  src="/images/divine-utsav/satti-ramakrishna-reddy-launch-photo.jpg"
                  alt="Sri Satti Rama Krishna Reddy"
                  fill
                  className="object-cover object-left"
                />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#381306]">Sri Satti Rama Krishna Reddy</h3>
              <span className="text-xs font-semibold text-[#8f4e15] uppercase tracking-wider block mb-2">
                Ex-Chairman, AP Warehouse Corporation
              </span>
              <p className="text-xs text-[#5c371d] leading-relaxed">
                Chief Patron who presided over the grand brochure inauguration, extending full blessing and leadership support to the divine festival.
              </p>
            </div>

            {/* Guest 4: Stephanie Renee dos Santos */}
            <div className="utsav-guest-card">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#caa051] mx-auto mb-4 relative shadow-md">
                <Image
                  src="/images/divine-utsav/stephanie-launch-invitation.jpg"
                  alt="Stephanie Renee dos Santos"
                  fill
                  className="object-cover object-left"
                />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#381306]">Stephanie Renee dos Santos</h3>
              <span className="text-xs font-semibold text-[#8f4e15] uppercase tracking-wider block mb-2">
                International Guru &amp; Visual Artist
              </span>
              <p className="text-xs text-[#5c371d] leading-relaxed">
                Special Chief Guest from Kerala / Abroad who officially launched the festival brochure at TV2RISM AI Admin Office, MVP Colony.
              </p>
            </div>
          </div>

          {/* Additional Dignitaries Ribbon */}
          <div className="mt-8 bg-[#fdfaf3] p-5 rounded-2xl border border-[#eed4b6] shadow-sm flex flex-wrap items-center justify-around gap-4 text-center">
            <div>
              <strong className="text-sm text-[#381306] block font-serif">District Tourism &amp; APTDC Officials</strong>
              <span className="text-xs text-[#7e4719]">Government Tourism Leadership &amp; Patronage</span>
            </div>
            <div className="h-8 w-px bg-[#eed4b6] hidden md:block"></div>
            <div>
              <strong className="text-sm text-[#381306] block font-serif">Visakhapatnam District Authorities</strong>
              <span className="text-xs text-[#7e4719]">Administrative &amp; Community Support</span>
            </div>
            <div className="h-8 w-px bg-[#eed4b6] hidden md:block"></div>
            <div>
              <strong className="text-sm text-[#381306] block font-serif">Cultural &amp; Media Leaders</strong>
              <span className="text-xs text-[#7e4719]">Film Directors, Editors, Artists &amp; Well-wishers</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TV2RISM AI 8 YEARS MILESTONES (2019 - 2027) */}
      <section className="py-16 bg-[#f7eedf] border-t border-[#ebd1aa]">
        <div className="utsav-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="utsav-section-tag">
              <Icon icon="tabler:timeline" />
              <span>Journey of Excellence • విజయ ప్రస్థానం</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#381306] mt-3">
              8 Glorious Years of TV2RISM AI (2019 – 2027)
            </h2>
            <p className="text-sm text-[#703b14] mt-2">
              From an idea in 2019 to an internationally recognized AI &amp; Nature Tourism Platform.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2019</span>
              <strong className="text-xs text-[#381306] block mt-1">Concept &amp; Foundation</strong>
              <span className="text-[11px] text-[#6d4428]">TV2RISM conceptualised</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2020</span>
              <strong className="text-xs text-[#381306] block mt-1">Digital Tourism</strong>
              <span className="text-[11px] text-[#6d4428]">Web Channel Launched</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2021</span>
              <strong className="text-xs text-[#381306] block mt-1">Tourism Documentaries</strong>
              <span className="text-[11px] text-[#6d4428]">Statewide Partnerships</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2022</span>
              <strong className="text-xs text-[#381306] block mt-1">AI Integration</strong>
              <span className="text-[11px] text-[#6d4428]">AI Media Innovation</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2023</span>
              <strong className="text-xs text-[#381306] block mt-1">1st Anniversary</strong>
              <span className="text-[11px] text-[#6d4428]">Vizag Grand Event</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2024</span>
              <strong className="text-xs text-[#381306] block mt-1">2nd Anniversary</strong>
              <span className="text-[11px] text-[#6d4428]">District Officials Gala</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2025</span>
              <strong className="text-xs text-[#381306] block mt-1">3rd Anniversary</strong>
              <span className="text-[11px] text-[#6d4428]">100s of Talents Honoured</span>
            </div>

            <div className="utsav-milestone-pill">
              <span className="text-base font-bold text-[#caa051]">2026</span>
              <strong className="text-xs text-[#381306] block mt-1">Global Expansion</strong>
              <span className="text-[11px] text-[#6d4428]">Web Series &amp; AI Tools</span>
            </div>

            <div className="utsav-milestone-pill col-span-2 sm:col-span-1 bg-gradient-to-br from-[#772f04] to-[#451600] text-white border-[#fed777]">
              <span className="text-base font-bold text-[#fed777]">2027</span>
              <strong className="text-xs text-[#fed777] block mt-1">8th Anniversary</strong>
              <span className="text-[11px] text-[#faefe1]">National Seva Samman</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PHOTO & MEDIA GALLERY (14 POSTERS & CLIPPINGS) */}
      <section className="py-16 bg-[#fbf6ec]">
        <div className="utsav-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="utsav-section-tag">
              <Icon icon="tabler:photo" />
              <span>Media &amp; Gallery • పత్రికా ప్రచారం</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#381306] mt-3">
              Official Posters, Passes &amp; Press Clippings
            </h2>
            <p className="text-xs sm:text-sm text-[#794825] mt-1">
              Click any poster or photo to expand in full high-resolution detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="utsav-gallery-item group cursor-pointer"
                onClick={() => setSelectedImage(img.src)}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#caa051] bg-[#431b03] shadow-md">
                  <Image
                    src={img.src}
                    alt={img.titleEn}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Icon icon="tabler:zoom-in" className="text-3xl text-[#fed777]" />
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <span className="text-xs font-bold text-[#381306] block line-clamp-1">
                    {lang === 'te' ? img.titleTe : img.titleEn}
                  </span>
                  <span className="text-[11px] text-[#864819] line-clamp-1">
                    {lang === 'te' ? img.titleEn : img.titleTe}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. NOMINATION & STALL REGISTRATION FORM */}
      <section id="nominate-form" className="py-16 bg-[#f7eedf] border-t border-[#ebd1aa]">
        <div className="utsav-container max-w-3xl">
          <div className="bg-[#fdfaf3] rounded-3xl p-6 sm:p-10 border-2 border-[#caa051] shadow-2xl">
            <div className="text-center mb-8">
              <span className="utsav-section-tag">
                <Icon icon="tabler:file-pencil" />
                <span>Quick Registration • దరఖాస్తు ఫారమ్</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#381306] mt-2">
                Nominate for Award or Book a Stall
              </h2>
              <p className="text-xs sm:text-sm text-[#733f1b] mt-1">
                Fill the form below or contact Dr. Mani Bhushan directly at <strong>9848418582</strong>.
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-[#f0fdf4] border border-green-300 text-green-800 p-6 rounded-2xl text-center space-y-2">
                <Icon icon="tabler:circle-check" className="text-4xl text-green-600 mx-auto" />
                <h4 className="font-bold text-lg">Thank You! / ధన్యవాదాలు!</h4>
                <p className="text-sm">
                  Your inquiry has been forwarded to our WhatsApp coordination team. We will get in touch with you shortly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 px-4 py-2 bg-green-700 text-white rounded-full text-xs font-bold hover:bg-green-800"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                      Full Name / పేరు *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sri Ravi Kumar"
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
                      Participation Category / విభాగం *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                    >
                      <option value="award_nomination">National Seva Samman Award 2027 Nomination (₹4,999/-)</option>
                      <option value="vvip_pass">VIP Entry Pass (₹999/- Only)</option>
                      <option value="stall_booking">Grand Local Brands Festival Stall (₹4,999/-)</option>
                      <option value="event_sponsor">Event Associate Sponsor (₹1,00,000/-)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                      Field / Brand / Service Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Social Service / Handloom Brand"
                      value={formData.serviceOrBrand}
                      onChange={(e) => setFormData({ ...formData, serviceOrBrand: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5c2a04] mb-1">
                    Details / Service Description / సందేశం
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your achievements, social contribution or stall requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#d6b788] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#caa051]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ba3903] via-[#8e2e03] to-[#5a1c00] text-white font-bold text-base flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all"
                >
                  <Icon icon="tabler:send" className="text-xl" />
                  <span>Submit Nomination &amp; Send to WhatsApp / సమర్పించండి</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 9. LIGHTBOX MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white bg-black/60 rounded-full p-2 hover:bg-black/90 transition-all"
            >
              <Icon icon="tabler:x" className="text-2xl" />
            </button>
            <div className="relative w-full h-[80vh] flex items-center justify-center">
              <Image
                src={selectedImage}
                alt="Enlarged View"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* COMPONENT STYLES */}
      <style jsx>{`
        .utsav-page-wrapper {
          background-color: #f7eedf;
          color: #381306;
          min-height: 100vh;
        }

        .utsav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .utsav-lang-bar {
          background: linear-gradient(180deg, #fcead0 0%, #f7dcba 100%);
          border-bottom: 1px solid #e2be8e;
        }

        .utsav-hero-section {
          position: relative;
          background: linear-gradient(180deg, rgba(255, 248, 238, 0.35) 0%, rgba(253, 242, 225, 0.30) 50%, rgba(245, 228, 200, 0.55) 100%),
                      url('/images/backgrounds/bg-gala-awards-fireworks.jpg') center/cover no-repeat;
          background-size: cover;
          background-position: center;
          padding: 48px 0 64px 0;
          border-bottom: 2px solid #caa051;
        }

        .utsav-main-title {
          text-shadow: 2px 4px 14px rgba(60, 20, 2, 0.40), 0 2px 6px rgba(0, 0, 0, 0.25), 0 0 25px rgba(254, 215, 119, 0.45);
        }

        .utsav-badge-ribbon {
          background: linear-gradient(135deg, #742903 0%, #461400 100%);
          display: inline-block;
          padding: 12px 28px;
          border-radius: 50px;
          border: 1.5px solid #fed777;
          box-shadow: 0 4px 18px rgba(116, 41, 3, 0.35);
        }

        .utsav-info-card {
          background: #fdfaf3;
          border: 1px solid #e7cdab;
          border-radius: 14px;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 3px 10px rgba(60, 25, 4, 0.05);
        }

        .utsav-card-icon {
          font-size: 1.8rem;
          color: #b5740a;
          flex-shrink: 0;
        }

        .utsav-section-tag {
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
          letter-spacing: 0.5px;
        }

        .btn-utsav-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(180deg, #c77809 0%, #904201 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 12px 26px;
          border-radius: 50px;
          border: 1.5px solid #fed777;
          box-shadow: 0 6px 18px rgba(144, 66, 1, 0.35);
          transition: all 0.2s ease;
        }

        .btn-utsav-primary:hover {
          transform: translateY(-2px);
          filter: brightness(1.1);
          color: #ffffff;
        }

        .btn-utsav-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #783503;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 12px 24px;
          border-radius: 50px;
          border: 1.5px solid #caa051;
          box-shadow: 0 3px 12px rgba(60, 25, 4, 0.08);
          transition: all 0.2s ease;
        }

        .btn-utsav-secondary:hover {
          background: #fbf2e4;
          transform: translateY(-2px);
        }

        .btn-utsav-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #25d366;
          background: linear-gradient(180deg, #2ae06f 0%, #17ad4f 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 12px 24px;
          border-radius: 50px;
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.35);
          transition: all 0.2s ease;
        }

        .btn-utsav-whatsapp:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          color: #ffffff;
        }

        .utsav-stall-card {
          background: #fdfaf3;
          border: 2px solid #caa051;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 10px 30px rgba(60, 25, 4, 0.08);
        }

        .utsav-guest-card {
          background: #fdfaf3;
          border: 1px solid #ebd2b2;
          border-radius: 18px;
          padding: 24px 20px;
          text-align: center;
          box-shadow: 0 4px 16px rgba(60, 25, 4, 0.05);
          transition: transform 0.2s;
        }

        .utsav-guest-card:hover {
          transform: translateY(-4px);
          border-color: #caa051;
        }

        .utsav-milestone-pill {
          background: #fdfaf3;
          border: 1.5px solid #e7cdab;
          border-radius: 16px;
          padding: 14px 12px;
          text-align: center;
          box-shadow: 0 3px 10px rgba(60, 25, 4, 0.05);
        }
      `}</style>
    </div>
  )
}
