'use client'
import React, { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import { webSeries } from '@/app/api/data'

const GENRES = [
  'All',
  'Tourism',
  'Originals',
  'Web Series',
  'AI Songs',
  'Devotional',
  'Cultural',
  'Drama',
  'Music'
]

const PLATFORM_FEATURES = [
  { icon: 'tabler:player-play', title: '4K Ultra HD', desc: 'Cinematic clarity optimized for web & smart screens' },
  { icon: 'tabler:devices', title: 'Multi-Device Ready', desc: 'Watch seamlessly on Web, Android & TV displays' },
  { icon: 'tabler:map-pin', title: 'Tourism Documentaries', desc: 'Exclusive regional & national destination showcases' },
  { icon: 'tabler:sparkles', title: 'AI-Enhanced Media', desc: 'Next-gen generative visuals and cultural soundscapes' },
  { icon: 'tabler:trophy', title: 'Award-Winning Content', desc: 'Backed by 4 State Tourism Excellence honors' },
  { icon: 'tabler:broadcast', title: 'Live Temple Feeds', desc: 'Sacred darshans and cultural festival coverage' },
]

export default function OttPage() {
  const [activeGenre, setActiveGenre] = useState('All')
  const [heroIndex, setHeroIndex] = useState(0)
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const heroTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const featuredSeries = webSeries.filter(s => s.featured)
  const currentHero = featuredSeries[heroIndex] ?? webSeries[0]

  const startHeroTimer = useCallback(() => {
    if (heroTimer.current) clearInterval(heroTimer.current)
    heroTimer.current = setInterval(() => {
      setHeroIndex(prev => (prev + 1) % featuredSeries.length)
    }, 7000)
  }, [featuredSeries.length])

  useEffect(() => {
    startHeroTimer()
    return () => { if (heroTimer.current) clearInterval(heroTimer.current) }
  }, [startHeroTimer])

  // Filter series and their episodes based on active genre and search query
  const trimmedSearch = searchQuery.trim().toLowerCase()

  const filteredSeries = webSeries
    .map(s => {
      const matchesGenre = activeGenre === 'All' || s.genre.some(g => g.toLowerCase().includes(activeGenre.toLowerCase()))
      if (!matchesGenre) return null

      if (!trimmedSearch) {
        return { ...s, matchingEpisodes: s.episodes }
      }

      const titleMatches = s.title.toLowerCase().includes(trimmedSearch)
      const descMatches = s.description.toLowerCase().includes(trimmedSearch)
      const genreMatches = s.genre.some(g => g.toLowerCase().includes(trimmedSearch))
      const matchingEps = s.episodes.filter(ep => ep.title.toLowerCase().includes(trimmedSearch))

      // If series title/desc matches, include all episodes, otherwise only matching episodes
      if (titleMatches || descMatches || genreMatches) {
        return { ...s, matchingEpisodes: s.episodes }
      } else if (matchingEps.length > 0) {
        return { ...s, matchingEpisodes: matchingEps }
      }

      return null
    })
    .filter((s): s is (typeof webSeries[0] & { matchingEpisodes: typeof webSeries[0]['episodes'] }) => s !== null)

  const heroVideoId = currentHero?.episodes[0]?.videoId || 'Dqzejzxim9I'

  return (
    <main className="min-h-screen bg-[#f7eedf] text-[#381306] overflow-x-hidden font-sans">
      <style jsx global>{`
        :root {
          --font-ott-brand: 'Cinzel', 'Marcellus', serif;
          --font-ott-heading: 'Marcellus', Georgia, serif;
        }
        html, body {
          overflow-x: hidden;
          max-width: 100vw;
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════ */}
      {/* 1. TOP NAV BAR (Heritage Luxury Style)              */}
      {/* ═══════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-40 bg-[#3a1300] border-b-2 border-[#caa051] shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          
          <div className="flex items-center gap-3">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#fed777] hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-full border border-[#caa051]/40 flex-shrink-0"
            >
              <Icon icon="tabler:arrow-left" className="w-4 h-4" />
              <span>Back</span>
            </Link>

            <Link href="/ott" className="flex items-center gap-2">
              <Image
                src="/images/logo/tv2rism-ai-golden-crest-logo.png"
                alt="TV2RISM AI Emblem"
                width={32}
                height={32}
                className="w-8 h-8 rounded"
                priority
              />
              <span className="font-serif text-lg sm:text-2xl font-black text-white tracking-wide">
                TV2RISM <span className="text-[#fed777]">OTT</span>
              </span>
              <span className="text-[10px] uppercase font-bold text-[#fed777] bg-[#caa051]/20 px-2 py-0.5 rounded border border-[#caa051]/50 hidden md:inline">
                Network
              </span>
            </Link>
          </div>

          {/* Search Input on Navbar (Visible on all screens) */}
          <div className="flex items-center relative flex-1 max-w-sm min-w-[180px] order-3 sm:order-2 w-full sm:w-auto">
            <Icon icon="tabler:search" className="absolute left-3 w-4 h-4 text-[#fed777] pointer-events-none" />
            <input 
              type="text" 
              placeholder="Search series, shows, temples..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 rounded-full bg-black/40 border border-[#caa051]/60 text-white placeholder-white/60 text-xs focus:outline-none focus:border-[#fed777] focus:bg-black/60 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-white/70 hover:text-white"
                aria-label="Clear Search"
              >
                <Icon icon="tabler:x" className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Android APK Download */}
          <div className="flex items-center gap-2 order-2 sm:order-3 ml-auto sm:ml-0">
            <a
              href="/TV2RISM OTT.apk"
              download="TV2RISM OTT.apk"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#b34805] to-[#802502] border border-[#fed777] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:scale-105 transition-all flex-shrink-0"
            >
              <Icon icon="tabler:brand-android" className="w-4 h-4 text-[#fed777]" />
              <span>Get App</span>
            </a>
          </div>

        </div>
      </header>

      {/* ═══════════════════════════════════════════════════ */}
      {/* 2. CINEMATIC HERO SPOTLIGHT (Open-Air Cinema Background) */}
      {/* ═══════════════════════════════════════════════════ */}
      <section 
        className="relative w-full py-10 sm:py-16 border-b-2 border-[#caa051]"
        style={{
          background: 'linear-gradient(180deg, rgba(20, 8, 2, 0.40) 0%, rgba(35, 14, 4, 0.45) 50%, rgba(15, 6, 2, 0.65) 100%), url("/images/backgrounds/bg-ott-cinema-stars.jpg") center/cover no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Col: Hero Information inside a luxury glassmorphism card */}
            <div className="lg:col-span-5 flex flex-col items-start text-left bg-[#250d03]/90 backdrop-blur-md p-6 sm:p-7 rounded-2xl border-2 border-[#caa051] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              
              <div className="flex items-center gap-2 mb-2.5">
                <span className="px-3 py-1 rounded-full bg-[#802502] text-[#fed777] text-[11px] font-bold uppercase tracking-widest border border-[#fed777]/50 shadow-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#fed777] animate-pulse" />
                  Featured Spotlight
                </span>
                <span className="text-xs font-bold text-[#fed777]">★ {currentHero.year}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-serif font-black text-[#ffffff] tracking-tight leading-tight mb-2.5 drop-shadow-md">
                {currentHero.title}
              </h1>

              {/* Genre Pills */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {currentHero.genre.map((g, i) => (
                  <span 
                    key={i} 
                    className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#421703] border border-[#caa051] text-[#fed777]"
                  >
                    {g}
                  </span>
                ))}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#802502] border border-[#fed777] text-[#ffffff]">
                  {currentHero.episodes.length} Episodes
                </span>
              </div>

              <p className="text-[#faefe1] text-xs sm:text-sm leading-relaxed mb-5 font-medium line-clamp-3">
                {currentHero.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setPlayingVideo(heroVideoId)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#b34805] via-[#c75508] to-[#802502] text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all border border-[#fed777]"
                >
                  <Icon icon="tabler:player-play-filled" className="w-4 h-4 text-[#fed777]" />
                  <span>Play Episode 1</span>
                </button>

                <a
                  href={`https://www.youtube.com/watch?v=${heroVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#381306] font-bold text-xs border-2 border-[#caa051] shadow-sm hover:bg-[#faefe1] transition-all"
                >
                  <Icon icon="tabler:brand-youtube-filled" className="w-4 h-4 text-red-600" />
                  <span>Watch on YouTube</span>
                </a>

                <a
                  href="https://github.com/gunaditya-regidi/tv2rism/releases/download/apk-latest/TV2RISM-AI-OTT.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#3a1300] text-[#fed777] font-bold text-xs border-2 border-[#fed777] shadow-md hover:bg-[#521c01] transition-all"
                >
                  <Icon icon="tabler:brand-android" className="w-4 h-4 text-[#fed777]" />
                  <span>Download Android App (.apk)</span>
                </a>
              </div>

              {/* Carousel Indicators */}
              <div className="flex items-center gap-2 mt-5">
                {featuredSeries.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => { setHeroIndex(idx); startHeroTimer(); }}
                    className={`h-2 rounded-full transition-all ${
                      idx === heroIndex ? 'w-7 bg-[#802502]' : 'w-2 bg-[#caa051]/50'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>

            {/* Right Col: Video Player / Featured Frame */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border-3 border-[#caa051] shadow-xl bg-[#200700] group">
                <div className="relative pb-[56.25%] h-0">
                  <iframe
                    src={`https://www.youtube.com/embed/${heroVideoId}?rel=0&modestbranding=1`}
                    title={currentHero.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-none"
                  />
                </div>
                <div className="px-4 py-2.5 bg-gradient-to-r from-[#3a1300] to-[#200700] flex items-center justify-between text-[11px] text-[#fed777]">
                  <span className="font-bold flex items-center gap-1.5">
                    <Icon icon="tabler:sparkles" className="w-3.5 h-3.5" />
                    HD Streaming • TV2RISM Originals
                  </span>
                  <span className="opacity-80">Director: Dr. R. Mani Bhushan</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* 3. GENRE & CATEGORY SELECTOR                        */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="sticky top-[52px] z-30 bg-[#fdfaf3]/95 backdrop-blur-md border-b border-[#ecd7bc] py-3 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold uppercase tracking-wider text-[#802502] flex items-center gap-1 flex-shrink-0 pr-2">
            <Icon icon="tabler:filter" className="w-3.5 h-3.5" />
            Genres:
          </span>
          {GENRES.map((genre) => {
            const isActive = activeGenre === genre
            return (
              <button
                key={genre}
                onClick={() => setActiveGenre(genre)}
                className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                  isActive 
                    ? 'bg-[#802502] text-[#fed777] border-2 border-[#fed777] shadow-md scale-105' 
                    : 'bg-white text-[#552003] border border-[#ebd8be] hover:bg-[#faefe1]'
                }`}
              >
                {genre}
              </button>
            )
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* 4. SERIES CATALOG & HORIZONTAL VIDEO CAROUSELS      */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Search status notice */}
        {searchQuery.trim() && (
          <div className="mb-6 p-3.5 rounded-xl bg-[#faeed8] border border-[#caa051] flex items-center justify-between gap-3 text-xs">
            <span className="text-[#381306] font-semibold">
              Showing search results for &ldquo;<strong>{searchQuery}</strong>&rdquo; ({filteredSeries.length} series matched)
            </span>
            <button
              onClick={() => setSearchQuery('')}
              className="text-[#802502] font-bold hover:underline flex items-center gap-1"
            >
              <Icon icon="tabler:x" className="w-3.5 h-3.5" />
              <span>Clear Filter</span>
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mb-8 pb-3 border-b-2 border-[#caa051]/30">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#802502]">
              {activeGenre === 'All' ? 'Complete Library' : `${activeGenre} Productions`}
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-[#200700]">
              {filteredSeries.length} Series &amp; Collections Available
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#802502]">
            <Icon icon="tabler:device-tv" className="w-4 h-4" />
            <span className="hidden sm:inline">100+ Free Episodes</span>
          </div>
        </div>

        {/* Empty Search State */}
        {filteredSeries.length === 0 && (
          <div className="text-center py-16 px-4 bg-white/70 rounded-2xl border-2 border-dashed border-[#caa051]/40">
            <Icon icon="tabler:search-off" className="w-12 h-12 text-[#caa051] mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-[#381306] mb-1">
              No matching shows found
            </h3>
            <p className="text-xs text-[#552003] mb-4">
              Try searching with another keyword or reset your genre filter.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveGenre('All'); }}
              className="px-4 py-2 rounded-full bg-[#802502] text-[#fed777] font-bold text-xs"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        )}

        {/* Series List */}
        <div className="space-y-10">
          {filteredSeries.map((series) => (
            <div 
              key={series.id}
              className="bg-[#fdfaf3] rounded-2xl border-2 border-[#ebd8be] p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Series Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg sm:text-xl font-serif font-extrabold text-[#381306]">
                      {series.title}
                    </h3>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#faeed8] text-[#802502] border border-[#caa051]/40">
                      ★ {series.year}
                    </span>
                  </div>
                  <p className="text-xs text-[#552003] max-w-3xl leading-relaxed">
                    {series.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 flex-shrink-0">
                  {series.genre.map((g, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white border border-[#ebd8be] text-[#802502]">
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Matching Episodes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {series.matchingEpisodes.map((ep, idx) => (
                  <div
                    key={idx}
                    onClick={() => setPlayingVideo(ep.videoId)}
                    className="group cursor-pointer rounded-xl overflow-hidden border border-[#ecd7bc] bg-white shadow-sm hover:shadow-md hover:border-[#caa051] transition-all hover:-translate-y-1"
                  >
                    {/* Thumbnail */}
                    <div className="relative pb-[56.25%] h-0 bg-[#200700] overflow-hidden">
                      <Image
                        src={`https://img.youtube.com/vi/${ep.videoId}/hqdefault.jpg`}
                        alt={ep.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                      
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-9 h-9 rounded-full bg-[#802502]/90 text-[#fed777] border border-[#fed777] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Icon icon="tabler:player-play-filled" className="w-4 h-4 ml-0.5" />
                        </div>
                      </div>

                      <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                        Ep {idx + 1}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="p-2.5">
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-[#381306] group-hover:text-[#b34805] transition-colors truncate">
                        {ep.title}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] text-[#8f4e15] mt-1">
                        <span>Click to Watch</span>
                        <Icon icon="tabler:arrow-right" className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* 5. PLATFORM ADVANTAGES / FEATURES                   */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="bg-[#f0e3ce] border-y border-[#ebd8be] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#802502]">Why TV2RISM OTT</span>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-[#200700] mt-1">
              Engineered for Tourism, Heritage &amp; Culture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {PLATFORM_FEATURES.map((feat, idx) => (
              <div 
                key={idx}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#ebd8be] shadow-sm flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#caa051] to-[#fed777] text-[#381306] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Icon icon={feat.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#381306] mb-0.5">{feat.title}</h3>
                  <p className="text-[11px] text-[#552003] leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* 6. MODAL VIDEO PLAYER (When clicked)                */}
      {/* ═══════════════════════════════════════════════════ */}
      {playingVideo && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-[#200700] rounded-2xl border-2 border-[#caa051] overflow-hidden shadow-2xl">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-[#3a1300] to-[#200700] border-b border-[#caa051]/40">
              <span className="font-serif font-bold text-sm text-[#fed777] flex items-center gap-2">
                <Icon icon="tabler:player-play-filled" className="w-4 h-4 text-[#fed777]" />
                TV2RISM OTT Player • HD Stream
              </span>
              <button
                onClick={() => setPlayingVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Close Player"
              >
                <Icon icon="tabler:x" className="w-5 h-5" />
              </button>
            </div>

            {/* Video Iframe */}
            <div className="relative pb-[56.25%] h-0 bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${playingVideo}?autoplay=1&rel=0`}
                title="TV2RISM OTT Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-none"
              />
            </div>

          </div>
        </div>
      )}

    </main>
  )
}
