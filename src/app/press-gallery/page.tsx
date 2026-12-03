'use client'

import React, { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import {
  GalleryItem,
  allArchivesGallery,
  spiritualHeritageItems,
  spiritualItemIds,
} from '@/data/vttfGallery'

type FilterTab = 'all' | 'press' | 'awards' | 'spiritual' | 'anniversary' | 'films' | 'galas'

export default function PressGalleryPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  // Combine all unique archive + spiritual heritage items
  const allCombinedItems = useMemo<GalleryItem[]>(() => {
    const seen = new Set<string>()
    const merged: GalleryItem[] = []
    for (const item of [...allArchivesGallery, ...spiritualHeritageItems]) {
      if (!seen.has(item.src)) {
        seen.add(item.src)
        merged.push(item)
      }
    }
    return merged
  }, [])

  const spiritualSrcSet = useMemo(
    () =>
      new Set([
        '/images/krishnam-vande/krishnam-vande-campaign-banner-full.jpg',
        '/images/krishnam-vande/krishnam-vande-jagadgurum-banner.jpg',
        ...allArchivesGallery
          .filter((item) => spiritualItemIds.includes(item.id) || item.id === 'g-ttd-deepapooja' || item.id === 'g-sudinam-swami')
          .map((item) => item.src),
      ]),
    []
  )

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allCombinedItems.filter((item) => {
      const matchesTab =
        activeTab === 'all'
          ? true
          : activeTab === 'spiritual'
          ? spiritualSrcSet.has(item.src)
          : item.category === activeTab

      if (!matchesTab) return false
      if (!q) return true

      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleTe.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      )
    })
  }, [activeTab, searchQuery, allCombinedItems, spiritualSrcSet])

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === 'Escape') {
        setSelectedIndex(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length))
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, filteredItems.length])

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Press & Archives', count: allCombinedItems.length },
    {
      id: 'press',
      label: '📰 Press & News Clippings',
      count: allCombinedItems.filter((i) => i.category === 'press').length,
    },
    {
      id: 'awards',
      label: '🏅 State & Excellence Awards',
      count: allCombinedItems.filter((i) => i.category === 'awards').length,
    },
    {
      id: 'spiritual',
      label: '🙏 Spiritual & Temple Heritage',
      count: allCombinedItems.filter((i) => spiritualSrcSet.has(i.src)).length,
    },
    {
      id: 'anniversary',
      label: '🏆 8th Anniversary & VTTF',
      count: allCombinedItems.filter((i) => i.category === 'anniversary').length,
    },
    {
      id: 'films',
      label: '🎬 Documentaries, Songs & Series',
      count: allCombinedItems.filter((i) => i.category === 'films').length,
    },
    {
      id: 'galas',
      label: '🏛️ Summits & Dignitaries',
      count: allCombinedItems.filter((i) => i.category === 'galas').length,
    },
  ]

  return (
    <div className="pg-wrapper">
      {/* 1. HERO HEADER */}
      <section className="pg-hero">
        <div className="pg-container">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fdf3df] border border-[#caa051] text-[#802502] font-extrabold text-xs uppercase tracking-widest shadow-sm mb-4">
              <Icon icon="tabler:news" className="text-base text-[#b87c0a]" />
              <span>25+ Years Media Legacy • పత్రికా &amp; ఆధ్యాత్మిక చిత్రమాలిక</span>
            </div>

            <h1
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-[#2b0d00] tracking-tight leading-tight"
              style={{
                textShadow: '2px 4px 12px rgba(60, 20, 2, 0.28), 0 0 24px rgba(254, 215, 119, 0.65)',
              }}
            >
              Press Gallery, Historical Archives &amp; Spiritual Heritage
            </h1>

            <p className="mt-3 text-sm sm:text-base font-semibold text-[#3d1703] bg-[#fdfaf3]/90 inline-block px-6 py-2.5 rounded-2xl border border-[#caa051] shadow-sm max-w-3xl">
              Explore {allCombinedItems.length} verified press clippings, 8 Andhra Pradesh State Tourism Awards,
              official certificates, AI film launches, and VTTF spiritual &amp; temple heritage photographs.
            </p>

            {/* Quick Navigation Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <Link href="/krishnam-vande-jagadgurum" className="pg-btn-outline">
                <Icon icon="tabler:sparkles" className="w-4 h-4 text-[#b34805]" />
                <span>CSR Activities: Krishnam Vande Jagadgurum</span>
              </Link>
              <Link href="/thanks-visakha-divine-utsav-2027" className="pg-btn-primary">
                <Icon icon="tabler:trophy" className="w-4 h-4 text-[#fed777]" />
                <span>Thanks Visakha Divine Utsav 2027</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR + SEARCH */}
      <section className="py-10 bg-[#f7eedf]">
        <div className="pg-container">
          <div className="bg-[#fdfaf3] rounded-3xl p-5 sm:p-7 border-2 border-[#caa051] shadow-lg mb-8">
            {/* Search Input */}
            <div className="max-w-xl mx-auto mb-5 relative">
              <Icon
                icon="tabler:search"
                className="w-5 h-5 text-[#8f4e15] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setSelectedIndex(null)
                }}
                placeholder="Search newspapers, awards, temples, Bheemili, Araku, Krishna..."
                className="w-full pl-11 pr-10 py-3 rounded-full border-2 border-[#dfc397] bg-white text-sm font-medium text-[#381306] focus:outline-none focus:border-[#8f4e15]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8f4e15] hover:text-[#381306] p-1"
                  aria-label="Clear search"
                >
                  <Icon icon="tabler:x" className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id)
                      setSelectedIndex(null)
                    }}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                      isActive
                        ? 'bg-[#682902] text-[#fed777] border-[#fed777] shadow-md scale-[1.03]'
                        : 'bg-white text-[#552003] border-[#ebd8be] hover:border-[#caa051]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`ml-1.5 text-[11px] px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-[#fed777]/20 text-[#fed777]' : 'bg-[#faeed8] text-[#8f4e15]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between flex-wrap gap-2 mb-5 px-1">
            <span className="text-sm font-bold text-[#552003]">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
            <span className="text-xs font-semibold text-[#8f4e15]">
              Click any photo or clipping to enlarge in full resolution
            </span>
          </div>

          {/* GALLERY GRID */}
          {filteredItems.length === 0 ? (
            <div className="bg-[#fdfaf3] rounded-2xl p-12 text-center border border-[#ecd8bd]">
              <Icon icon="tabler:photo-off" className="w-12 h-12 text-[#caa051] mx-auto mb-3" />
              <h3 className="font-serif font-bold text-xl text-[#381306]">No matching items found</h3>
              <p className="text-sm text-[#6d4428] mt-1">
                Try clearing the search query or switching category tabs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveTab('all')
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#682902] text-[#fed777] text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedIndex(idx)}
                  className="bg-white rounded-2xl overflow-hidden border border-[#e2cbaf] hover:border-[#caa051] shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col"
                >
                  <div className="relative h-[205px] w-full bg-[#1e0901] overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.titleEn}
                      width={450}
                      height={280}
                      unoptimized
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3.5 py-1.5 rounded-full bg-[#fed777] text-[#381306] text-xs font-extrabold flex items-center gap-1.5 shadow-lg">
                        <Icon icon="tabler:zoom-in" className="w-4 h-4" />
                        View High-Res
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col bg-[#fffdfa]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8f4e15]">
                        {item.categoryLabel}
                      </span>
                      <span className="text-[11px] font-bold text-[#8f4e15]">★ Verified</span>
                    </div>
                    <h3 className="font-serif font-bold text-[15px] text-[#381306] leading-snug mb-1.5">
                      {item.titleEn}
                    </h3>
                    {item.titleTe && (
                      <p className="text-xs font-semibold text-[#802502] italic mb-1.5">
                        {item.titleTe}
                      </p>
                    )}
                    <p className="text-xs text-[#552003] leading-relaxed mt-auto line-clamp-2">
                      {item.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX MODAL WITH PREV/NEXT NAVIGATION */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/88 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#fdfaf3] rounded-2xl border-4 border-[#caa051] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#3a1300] to-[#200700] text-[#fed777] border-b-2 border-[#caa051]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs uppercase font-extrabold bg-[#caa051]/20 px-2.5 py-0.5 rounded border border-[#fed777]/50 flex-shrink-0">
                  {selectedItem.categoryLabel}
                </span>
                <span className="font-serif text-sm sm:text-base font-bold text-white truncate">
                  {selectedItem.titleEn}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors flex-shrink-0"
                aria-label="Close popup"
              >
                <Icon icon="tabler:x" className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[68vh] min-h-[300px] flex items-center justify-center bg-[#1b0801] p-4">
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + filteredItems.length) % filteredItems.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-[#802502] text-[#fed777] border border-[#caa051] flex items-center justify-center transition-colors"
                  aria-label="Previous image"
                >
                  <Icon icon="tabler:chevron-left" className="w-6 h-6" />
                </button>
              )}

              <Image
                src={selectedItem.src}
                alt={selectedItem.titleEn}
                width={1100}
                height={750}
                unoptimized
                className="max-h-[62vh] w-auto max-w-full object-contain rounded-lg"
              />

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % filteredItems.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-[#802502] text-[#fed777] border border-[#caa051] flex items-center justify-center transition-colors"
                  aria-label="Next image"
                >
                  <Icon icon="tabler:chevron-right" className="w-6 h-6" />
                </button>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-[#fdfaf3] border-t border-[#ecd7bc] flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-serif font-black text-lg text-[#381306]">{selectedItem.titleEn}</h3>
                {selectedItem.titleTe && (
                  <p className="text-sm font-bold text-[#802502] mt-0.5">{selectedItem.titleTe}</p>
                )}
                <p className="text-xs sm:text-sm text-[#552003] mt-1.5">{selectedItem.descEn}</p>
              </div>
              <span className="text-xs font-bold text-[#8f4e15] bg-[#faeed8] px-3 py-1 rounded-full border border-[#caa051]">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .pg-wrapper {
          background-color: #f7eedf;
          color: #381306;
          min-height: 100vh;
        }
        .pg-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 18px;
        }
        .pg-hero {
          background: linear-gradient(180deg, rgba(255, 250, 240, 0.45) 0%, rgba(250, 236, 214, 0.55) 55%, rgba(247, 238, 223, 0.85) 100%),
                      url('/images/backgrounds/bg-gala-awards-fireworks.jpg') center/cover no-repeat;
          padding: 52px 0 58px 0;
          border-bottom: 2px solid #caa051;
        }
        .pg-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(180deg, #b86205 0%, #893d01 100%);
          color: #ffffff;
          font-weight: 800;
          font-size: 0.88rem;
          padding: 10px 22px;
          border-radius: 50px;
          border: 1.5px solid #fed777;
          box-shadow: 0 4px 14px rgba(125, 53, 0, 0.3);
          text-decoration: none;
        }
        .pg-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fdfaf3;
          color: #381306;
          font-weight: 800;
          font-size: 0.88rem;
          padding: 10px 22px;
          border-radius: 50px;
          border: 1.5px solid #caa051;
          box-shadow: 0 4px 12px rgba(60, 25, 4, 0.12);
          text-decoration: none;
        }
      `}</style>
    </div>
  )
}
