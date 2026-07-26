'use client'
import React, { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { webSeries, WebSeriesItem } from '@/app/api/data'

const GENRES = ['All', 'Web Series', 'AI Songs', 'Devotional', 'Drama', 'Comedy', 'Music', 'Cultural']

const PLATFORM_FEATURES = [
  { icon: 'tabler:player-play', title: 'HD Streaming', desc: 'Adaptive quality for any network speed' },
  { icon: 'tabler:devices', title: 'Multi-Device', desc: 'Watch on Web, Android & Smart TV' },
  { icon: 'tabler:subtitles', title: 'AI Subtitles', desc: 'Auto-generated local language captions' },
  { icon: 'tabler:sparkles', title: 'AI Recommendations', desc: 'Personalized content discovery engine' },
  { icon: 'tabler:download', title: 'Offline Mode', desc: 'Download episodes to watch anywhere' },
  { icon: 'tabler:broadcast', title: 'Live Events', desc: 'Real-time cultural & temple broadcast feeds' },
]

const GENRE_ACCENT_MAP: Record<string, string> = {
  'AI Songs': '#5856D6',
  'Music': '#AF52DE',
  'Cultural': '#34C759',
  'Devotional': '#FF9500',
  'Drama': '#007AFF',
  'Web Series': '#30B0C7',
  'Comedy': '#FFCC00',
  'Talk Show': '#FF2D55',
  'Social': '#FF3B30',
  'Romance': '#FF2D55',
  'Spiritual': '#FF9500',
}

export default function OttPage() {
  const [activeGenre, setActiveGenre] = useState('All')
  const [heroIndex, setHeroIndex] = useState(0)
  const heroTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const featuredSeries = webSeries.filter(s => s.featured)
  const currentHero = featuredSeries[heroIndex] ?? featuredSeries[0]

  const startHeroTimer = useCallback(() => {
    if (heroTimer.current) clearInterval(heroTimer.current)
    heroTimer.current = setInterval(() => {
      setHeroIndex(prev => (prev + 1) % featuredSeries.length)
    }, 6000)
  }, [featuredSeries.length])

  useEffect(() => {
    startHeroTimer()
    return () => { if (heroTimer.current) clearInterval(heroTimer.current) }
  }, [startHeroTimer])

  const goToHero = (idx: number) => {
    setHeroIndex(idx)
    startHeroTimer()
  }

  const filteredSeries = activeGenre === 'All'
    ? webSeries
    : webSeries.filter(s => s.genre.includes(activeGenre))

  const heroBgUrl = currentHero
    ? `https://img.youtube.com/vi/${currentHero.episodes[0].videoId}/maxresdefault.jpg`
    : ''

  return (
    <main className="min-h-screen bg-[#050505] text-white overflow-x-hidden">

      {/* ═══════════════════════════════════════════════════ */}
      {/* HERO SPOTLIGHT BANNER                              */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="relative w-full h-[80vh] min-h-[560px] overflow-hidden">

        {/* Blurred background thumbnail */}
        <div
          key={heroBgUrl}
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{
            backgroundImage: `url(${heroBgUrl})`,
            filter: 'blur(3px) brightness(0.35)',
            transform: 'scale(1.08)',
          }}
        />

        {/* Gradient layering */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/30" />

        {/* TV2RISM OTT top-left brand */}
        <div className="absolute top-8 left-6 sm:left-10 z-20 flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#E50914] text-white text-xs font-black uppercase tracking-widest shadow-xl">
            <Icon icon="tabler:device-tv" className="w-4 h-4" />
            TV2RISM OTT
          </div>
        </div>

        {/* Download APK — top right */}
        <div className="absolute top-8 right-6 sm:right-10 z-20">
          <a
            href="/TV2RISM OTT.apk"
            download="TV2RISM OTT.apk"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-all backdrop-blur-md shadow-lg"
          >
            <Icon icon="tabler:brand-android" className="w-4 h-4 text-[#34C759]" />
            Download App
          </a>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-14 sm:pb-20 px-6 sm:px-10 lg:px-16 max-w-3xl">

          {/* Featured badge */}
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#E50914] text-white text-[10px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse block" />
              Featured
            </div>
            <span className="text-white/50 text-xs font-semibold">TV2RISM Original</span>
          </div>

          {/* Series Title */}
          {currentHero && (
            <>
              <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tight mb-3 leading-[0.9] drop-shadow-2xl">
                {currentHero.title}
              </h1>

              {/* Meta row */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="text-[#F5C518] font-black text-sm">★ {currentHero.year}</span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-white/60 text-sm font-medium">{currentHero.episodes.length} Episodes</span>
                {currentHero.genre.map(g => (
                  <span
                    key={g}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                    style={{
                      color: GENRE_ACCENT_MAP[g] || '#fff',
                      borderColor: `${GENRE_ACCENT_MAP[g] || '#fff'}55`,
                      backgroundColor: `${GENRE_ACCENT_MAP[g] || '#fff'}15`,
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-white/65 text-sm sm:text-base leading-relaxed max-w-xl mb-7 font-light line-clamp-2">
                {currentHero.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex items-center gap-4 flex-wrap mb-7">
                <Link
                  href={`/ott/watch/${currentHero.episodes[0].videoId}`}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-white text-black font-black text-sm uppercase tracking-wide hover:bg-white/90 transition-all shadow-2xl"
                >
                  <Icon icon="tabler:player-play-filled" className="w-5 h-5" />
                  Watch Now
                </Link>
                <button className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-white/15 text-white font-bold text-sm uppercase tracking-wide hover:bg-white/25 transition-all border border-white/20 backdrop-blur-sm">
                  <Icon icon="tabler:info-circle" className="w-5 h-5" />
                  More Info
                </button>
              </div>
            </>
          )}

          {/* Dot Indicators */}
          <div className="flex items-center gap-2">
            {featuredSeries.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToHero(idx)}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  idx === heroIndex
                    ? 'w-10 bg-[#E50914]'
                    : 'w-2.5 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Featured thumbnails strip — right side on desktop */}
        <div className="absolute right-8 bottom-1/2 translate-y-1/2 hidden xl:flex flex-col gap-2.5 z-10">
          {featuredSeries.map((series, idx) => (
            <button
              key={series.id}
              onClick={() => goToHero(idx)}
              className={`relative w-28 aspect-video rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                idx === heroIndex
                  ? 'border-white scale-105 shadow-xl'
                  : 'border-white/15 opacity-50 hover:opacity-75 hover:border-white/35'
              }`}
            >
              <img
                src={`https://img.youtube.com/vi/${series.episodes[0].videoId}/mqdefault.jpg`}
                alt={series.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
              <p className="absolute bottom-1 left-1 right-1 text-white text-[8px] font-bold leading-tight truncate">
                {series.title}
              </p>
            </button>
          ))}
        </div>

      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* GENRE TABS                                         */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-xl border-b border-white/8 px-4 sm:px-8 py-0">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none max-w-7xl mx-auto">
          {GENRES.map(genre => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`flex-shrink-0 px-4 py-3.5 text-sm font-semibold transition-all border-b-2 ${
                activeGenre === genre
                  ? 'text-white border-[#E50914]'
                  : 'text-white/45 border-transparent hover:text-white/75'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* CONTENT CATALOG ROWS                               */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="px-4 sm:px-8 py-10 space-y-12 max-w-[1600px] mx-auto">

        {filteredSeries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-white/30">
            <Icon icon="tabler:video-off" className="w-16 h-16 mb-4" />
            <p className="text-xl font-semibold">No series in this category yet</p>
          </div>
        ) : (
          filteredSeries.map(series => (
            <SeriesRow key={series.id} series={series} />
          ))
        )}

      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* PLATFORM FEATURES                                  */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="px-4 sm:px-8 py-16 border-t border-white/6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl font-black text-white">Why TV2RISM OTT?</h2>
            <span className="px-3 py-1 rounded-full bg-[#E50914]/15 border border-[#E50914]/30 text-[#E50914] text-xs font-bold">Platform Features</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {PLATFORM_FEATURES.map((feat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start p-5 rounded-2xl bg-[#111] border border-white/6 hover:border-white/18 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E50914]/10 border border-[#E50914]/20 flex items-center justify-center text-[#E50914] mb-3 group-hover:bg-[#E50914]/15 transition-all">
                  <Icon icon={feat.icon} className="w-5 h-5" />
                </div>
                <h4 className="text-white font-bold text-sm mb-1">{feat.title}</h4>
                <p className="text-white/35 text-xs leading-relaxed font-light">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* APK DOWNLOAD BANNER                                */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="relative overflow-hidden px-4 sm:px-8 py-14 border-t border-white/6 bg-gradient-to-br from-[#001F3F] via-[#050505] to-[#0D0D0D]">
        <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-[#007AFF]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#34C759]/15 border border-[#34C759]/30 text-[#34C759] text-xs font-bold mb-4 uppercase tracking-wider">
              <Icon icon="tabler:brand-android" className="w-3.5 h-3.5" />
              Android App Available
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-2 leading-tight">
              Watch on Your <br className="hidden sm:block" />Android Device
            </h3>
            <p className="text-white/45 text-sm font-light leading-relaxed max-w-md">
              Download the TV2RISM OTT Android app for the premium mobile streaming experience — offline capable, with adaptive quality streaming.
            </p>
          </div>
          <a
            href="/TV2RISM OTT.apk"
            download="TV2RISM OTT.apk"
            className="flex-shrink-0 inline-flex items-center gap-3 px-9 py-4.5 rounded-2xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-black text-sm uppercase tracking-wider hover:opacity-90 transition-all shadow-2xl"
          >
            <Icon icon="tabler:brand-android" className="w-6 h-6" />
            Free Download — Android APK
            <Icon icon="tabler:arrow-right" className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Footer note */}
      <div className="px-4 sm:px-8 py-6 border-t border-white/6 text-center">
        <p className="text-white/20 text-xs font-light">
          TV2RISM OTT — Powered by <span className="text-white/40 font-semibold">Digital Videos AI Labs</span> · All content © Digital Videos · 25+ Years of Excellence
        </p>
      </div>

    </main>
  )
}

/* ─────────────────────────────────────────────────────────────
   Horizontal Scrollable Series Row Component
───────────────────────────────────────────────────────────── */
function SeriesRow({ series }: { series: WebSeriesItem }) {
  const rowRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' })
    }
  }

  const accentColor = GENRE_ACCENT_MAP[series.genre[0]] || '#007AFF'

  return (
    <div>
      {/* Row Header */}
      <div className="flex items-center justify-between mb-4 gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {/* Colored accent bar */}
          <div className="w-1 h-6 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-black text-white truncate">{series.title}</h2>
            <div className="flex items-center gap-2 mt-0.5">
              {series.genre.slice(0, 2).map(g => (
                <span key={g} className="text-[10px] font-semibold" style={{ color: GENRE_ACCENT_MAP[g] || '#8E8E93' }}>
                  {g}
                </span>
              ))}
              <span className="text-white/25 text-[10px]">· {series.year} · {series.episodes.length} Ep</span>
            </div>
          </div>
        </div>

        {/* Scroll arrows */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-white/8 border border-white/12 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-all"
          >
            <Icon icon="tabler:chevron-left" className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-white/8 border border-white/12 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-all"
          >
            <Icon icon="tabler:chevron-right" className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={rowRef}
        className="flex gap-3 overflow-x-auto pb-2"
        style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {series.episodes.map((episode, idx) => (
          <Link
            key={idx}
            href={`/ott/watch/${episode.videoId}`}
            className="flex-shrink-0 w-[200px] sm:w-[230px] group"
            style={{ scrollSnapAlign: 'start' }}
          >
            {/* Thumbnail card */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/6 transition-all duration-250 group-hover:border-white/22 group-hover:scale-[1.03] group-hover:shadow-2xl">
              <img
                src={`https://img.youtube.com/vi/${episode.videoId}/mqdefault.jpg`}
                alt={episode.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />

              {/* Hover overlay with play button */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-200">
                  <Icon icon="tabler:player-play-filled" className="w-5 h-5 text-black ml-0.5" />
                </div>
              </div>

              {/* Bottom gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/70 to-transparent" />

              {/* Episode badge */}
              <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/75 text-white text-[9px] font-black backdrop-blur-sm uppercase tracking-wider">
                EP {idx + 1}
              </div>

              {/* Series genre pill */}
              <div
                className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider"
                style={{ backgroundColor: `${accentColor}30`, color: accentColor, border: `1px solid ${accentColor}50` }}
              >
                {series.genre[0]}
              </div>
            </div>

            {/* Episode title */}
            <div className="mt-2 px-0.5">
              <h4 className="text-white/80 text-xs font-semibold truncate group-hover:text-white transition-colors leading-tight">
                {episode.title}
              </h4>
              <p className="text-white/30 text-[10px] font-light mt-0.5">{series.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
