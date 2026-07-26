'use client'
import React, { useMemo } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Icon } from '@iconify/react'
import { webSeries, WebSeriesItem } from '@/app/api/data'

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

export default function WatchPage() {
  const params = useParams()
  const videoId = params.videoId as string

  // Find which series this episode belongs to and its index
  const { currentSeries, episodeIndex } = useMemo(() => {
    for (const series of webSeries) {
      const idx = series.episodes.findIndex(ep => ep.videoId === videoId)
      if (idx !== -1) return { currentSeries: series, episodeIndex: idx }
    }
    return { currentSeries: null as WebSeriesItem | null, episodeIndex: -1 }
  }, [videoId])

  const currentEpisode = currentSeries?.episodes[episodeIndex]
  const prevEpisode = episodeIndex > 0 ? currentSeries?.episodes[episodeIndex - 1] : null
  const nextEpisode = currentSeries && episodeIndex < currentSeries.episodes.length - 1
    ? currentSeries.episodes[episodeIndex + 1]
    : null

  // Recommended: other series (shuffled top 6, excluding current)
  const recommendedSeries = useMemo(() => {
    return webSeries
      .filter(s => s.id !== currentSeries?.id)
      .slice(0, 6)
  }, [currentSeries])

  const accentColor = currentSeries ? (GENRE_ACCENT_MAP[currentSeries.genre[0]] || '#E50914') : '#E50914'

  // 404 / not found state
  if (!currentSeries || !currentEpisode) {
    return (
      <main className="min-h-screen bg-[#050505] text-white flex items-center justify-center pt-20">
        <div className="text-center px-4">
          <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
            <Icon icon="tabler:video-off" className="w-10 h-10 text-white/20" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Video Not Found</h2>
          <p className="text-white/40 text-sm mb-6">This video may have been removed or the ID is incorrect.</p>
          <Link
            href="/ott"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E50914] text-white font-bold text-sm hover:bg-[#cc0812] transition-all"
          >
            <Icon icon="tabler:arrow-left" className="w-4 h-4" />
            Back to TV2RISM OTT
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">

      {/* ═══════════════════════════════════════════════════ */}
      {/* PLAYER — Full-width cinematic                      */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="w-full bg-black pt-[70px]">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-8 py-3 flex items-center gap-2 text-xs text-white/30 max-w-[1200px] mx-auto">
          <Link href="/ott" className="hover:text-white/60 transition-colors flex items-center gap-1">
            <Icon icon="tabler:device-tv" className="w-3.5 h-3.5" />
            TV2RISM OTT
          </Link>
          <Icon icon="tabler:chevron-right" className="w-3 h-3" />
          <Link href="/ott" className="hover:text-white/60 transition-colors truncate max-w-[120px]">
            {currentSeries.title}
          </Link>
          <Icon icon="tabler:chevron-right" className="w-3 h-3" />
          <span className="text-white/50 truncate">{currentEpisode.title}</span>
        </div>

        {/* Embedded YouTube Player */}
        <div className="max-w-[1200px] mx-auto px-0 sm:px-4">
          <div className="w-full aspect-video bg-black shadow-2xl">
            <iframe
              key={videoId}
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={`${currentSeries.title} - ${currentEpisode.title}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* VIDEO METADATA & NAVIGATION                        */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">

        {/* Series badge + title */}
        <div className="pt-5 pb-5 border-b border-white/8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-0">

              {/* Series label */}
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider"
                  style={{ backgroundColor: `${accentColor}20`, color: accentColor, border: `1px solid ${accentColor}40` }}
                >
                  <Icon icon="tabler:movie" className="w-3.5 h-3.5" />
                  {currentSeries.title}
                </span>
                <span className="text-white/30 text-xs">
                  Episode {episodeIndex + 1} of {currentSeries.episodes.length}
                </span>
                <span className="text-white/20 text-xs">·</span>
                <span className="text-white/30 text-xs">{currentSeries.year}</span>
              </div>

              {/* Episode title */}
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight mb-2">
                {currentEpisode.title}
              </h1>

              {/* Genre tags */}
              <div className="flex items-center gap-2 flex-wrap">
                {currentSeries.genre.map(g => (
                  <span
                    key={g}
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                    style={{
                      color: GENRE_ACCENT_MAP[g] || '#8E8E93',
                      borderColor: `${GENRE_ACCENT_MAP[g] || '#8E8E93'}40`,
                      backgroundColor: `${GENRE_ACCENT_MAP[g] || '#8E8E93'}12`,
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            {/* Share / YouTube link */}
            <a
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/6 border border-white/12 text-white/70 text-xs font-bold hover:text-white hover:bg-white/12 transition-all"
            >
              <Icon icon="tabler:brand-youtube" className="w-4 h-4 text-[#E50914]" />
              Watch on YouTube
            </a>
          </div>

          {/* Episode description */}
          <p className="mt-3 text-white/50 text-sm leading-relaxed font-light max-w-2xl">
            {currentSeries.description}
          </p>
        </div>

        {/* Prev / Next navigation */}
        <div className="flex items-center gap-3 py-5 border-b border-white/8 flex-wrap">
          {prevEpisode ? (
            <Link
              href={`/ott/watch/${prevEpisode.videoId}`}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white/6 border border-white/12 text-white text-sm font-semibold hover:bg-white/12 transition-all group"
            >
              <Icon icon="tabler:player-skip-back-filled" className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
              <span className="hidden sm:inline text-white/60 group-hover:text-white transition-colors">Previous:</span>
              <span className="truncate max-w-[160px]">{prevEpisode.title}</span>
            </Link>
          ) : (
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/3 border border-white/6 text-white/20 text-sm cursor-not-allowed select-none">
              <Icon icon="tabler:player-skip-back-filled" className="w-4 h-4" />
              First Episode
            </div>
          )}

          {nextEpisode ? (
            <Link
              href={`/ott/watch/${nextEpisode.videoId}`}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-white text-sm font-black hover:opacity-90 transition-all group shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              <span className="hidden sm:inline">Next:</span>
              <span className="truncate max-w-[160px]">{nextEpisode.title}</span>
              <Icon icon="tabler:player-skip-forward-filled" className="w-4 h-4" />
            </Link>
          ) : (
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/3 border border-white/6 text-white/20 text-sm cursor-not-allowed select-none">
              Series Complete
              <Icon icon="tabler:player-skip-forward-filled" className="w-4 h-4" />
            </div>
          )}

          {/* Back to catalog */}
          <Link
            href="/ott"
            className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/6 border border-white/12 text-white/50 text-xs font-bold hover:text-white hover:bg-white/12 transition-all"
          >
            <Icon icon="tabler:layout-grid" className="w-4 h-4" />
            All Series
          </Link>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* MORE FROM THIS SERIES                              */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 border-b border-white/6">
        <h2 className="text-lg font-black text-white mb-5 flex items-center gap-2.5">
          <div className="w-1 h-5 rounded-full" style={{ backgroundColor: accentColor }} />
          More from
          <span style={{ color: accentColor }}>{currentSeries.title}</span>
        </h2>

        <div
          className="flex gap-3 overflow-x-auto pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {currentSeries.episodes.map((episode, idx) => {
            const isPlaying = episode.videoId === videoId
            return (
              <Link
                key={idx}
                href={`/ott/watch/${episode.videoId}`}
                className={`flex-shrink-0 w-[190px] sm:w-[210px] group ${isPlaying ? 'pointer-events-none' : ''}`}
              >
                <div
                  className={`relative w-full aspect-video rounded-xl overflow-hidden border transition-all duration-200 ${
                    isPlaying
                      ? 'border-2 shadow-xl'
                      : 'border-white/8 group-hover:border-white/22 group-hover:scale-[1.03]'
                  }`}
                  style={isPlaying ? { borderColor: accentColor, boxShadow: `0 0 20px ${accentColor}35` } : {}}
                >
                  <img
                    src={`https://img.youtube.com/vi/${episode.videoId}/mqdefault.jpg`}
                    alt={episode.title}
                    className={`w-full h-full object-cover ${isPlaying ? 'brightness-50' : ''}`}
                    loading="lazy"
                  />

                  {isPlaying ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <div
                          className="w-9 h-9 rounded-full border-2 flex items-center justify-center"
                          style={{ borderColor: accentColor }}
                        >
                          <Icon icon="tabler:player-play-filled" className="w-4 h-4 ml-0.5" style={{ color: accentColor }} />
                        </div>
                        <span className="text-[9px] font-black text-white uppercase tracking-wider">Now Playing</span>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-xl">
                        <Icon icon="tabler:player-play-filled" className="w-4 h-4 text-black ml-0.5" />
                      </div>
                    </div>
                  )}

                  <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[9px] font-black tracking-wider">
                    EP {idx + 1}
                  </div>
                </div>
                <div className="mt-1.5">
                  <p
                    className="text-xs font-semibold truncate transition-colors"
                    style={{ color: isPlaying ? accentColor : undefined }}
                  >
                    {isPlaying ? <span className="text-white/70">{episode.title}</span> : episode.title}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* RECOMMENDED SERIES                                 */}
      {/* ═══════════════════════════════════════════════════ */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 pb-16">
        <h2 className="text-lg font-black text-white mb-5 flex items-center gap-2.5">
          <Icon icon="tabler:sparkles" className="w-5 h-5 text-[#007AFF]" />
          Recommended For You
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {recommendedSeries.map(series => {
            const rAccent = GENRE_ACCENT_MAP[series.genre[0]] || '#007AFF'
            return (
              <Link
                key={series.id}
                href={`/ott/watch/${series.episodes[0].videoId}`}
                className="group"
              >
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8 transition-all duration-200 group-hover:border-white/22 group-hover:scale-[1.03] group-hover:shadow-2xl">
                  <img
                    src={`https://img.youtube.com/vi/${series.episodes[0].videoId}/mqdefault.jpg`}
                    alt={series.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-xl">
                      <Icon icon="tabler:player-play-filled" className="w-3.5 h-3.5 text-black ml-0.5" />
                    </div>
                  </div>
                  {/* Bottom gradient info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent pt-6 pb-2 px-2">
                    <p className="text-white text-[10px] font-bold truncate leading-tight">{series.title}</p>
                    <p className="text-white/40 text-[9px]">{series.episodes.length} Ep · {series.year}</p>
                  </div>
                  {/* Genre pill */}
                  <div
                    className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider"
                    style={{ backgroundColor: `${rAccent}30`, color: rAccent }}
                  >
                    {series.genre[0]}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

    </main>
  )
}
