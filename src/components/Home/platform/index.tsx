'use client'
import { useState } from 'react'

const ChevronDownIcon = () => (
  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
)

const ChevronUpIcon = () => (
  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
)

const ChevronLeftIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

const Platform = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [currentSlide, setCurrentSlide] = useState<Record<string, number>>({})

  const webSeries = [
    {
      id: 1,
      title: 'Meelo Nenu - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: 'n8f29xq1JDA' },
        { title: 'Episode 2', videoId: 'YEIGA6UWAYw' },
        { title: 'Episode 3', videoId: 'Y7x_d6GCxHQ' },
        { title: 'Episode 4', videoId: 'gpd_sgg7O8s' },
        { title: 'Episode 5', videoId: 'HKS9V1f6fJ8' },
        { title: 'Episode 6', videoId: 'cogdkn__kcc' },
        { title: 'Episode 7', videoId: 'ebXuyce9Cj8' },
        { title: 'Episode 8', videoId: '_4AHQIvzGlc' },
        { title: 'Episode 9', videoId: 'BlDCMonBrAY' },
        { title: 'Episode 10', videoId: 'v1_pjOrb7y4' },
        { title: 'Episode 11', videoId: '5YU27QkRARU' },
        { title: 'Episode 12', videoId: 'uoLCoFWwGJ4' },
        { title: 'Episode 13', videoId: '9qnCWc747Cw' },
        { title: 'Episode 14', videoId: 'W35OhPUQTvI' },
        { title: 'Episode 15', videoId: '3rnbzCh0hUs' },
        { title: 'Episode 16', videoId: 'xcJpbO810zs' },
        { title: 'Episode 17', videoId: 'VkmL-5JgEkc' },
        { title: 'Episode 18', videoId: 'DEiH77tk-7g' }
      ]
    },
    {
      id: 2,
      title: 'Meelo Nenu - Season 2',
      episodes: [
        { title: 'Episode 1', videoId: '4hEhttAceF8' },
        { title: 'Episode 2', videoId: 'QzCVA-Y_Zoo' },
        { title: 'Episode 3', videoId: 'TVIqndgf4JA' },
        { title: 'Episode 4', videoId: 'L7_SdZCf6d8' },
        { title: 'Episode 5', videoId: 'yYTPvLkzClQ' },
        { title: 'Episode 6', videoId: '0WOjdHAK78A' },
        { title: 'Episode 7', videoId: '01YnhbdZyig' },
        { title: 'Episode 8', videoId: 'qOJuT-oBRfM' },
        { title: 'Episode 9', videoId: 'a4au8TNQsJU' },
        { title: 'Episode 10', videoId: 'xB8VB6LVthA' }
      ]
    },
    {
      id: 3,
      title: 'Samajam Kosam - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: 'CtBkLHjRXig' },
        { title: 'Episode 2', videoId: 'h8dTxqlt2rw' },
        { title: 'Episode 3', videoId: 'Iu8vy94JdIs' },
        { title: 'Episode 4', videoId: 's7N1lZ9pAc8' },
        { title: 'Episode 5', videoId: 'DAtlvYayn3s' },
        { title: 'Episode 6', videoId: '2jiYIAlV8D0' },
        { title: 'Episode 7', videoId: 'HRWP-FJ2b4I' }
      ]
    },
    {
      id: 4,
      title: 'Samajam Kosam - Season 2',
      episodes: [
        { title: 'Episode 1', videoId: 'W835AAb2Gzk' },
      ]
    },
    {
      id: 5,
      title: 'Sannidhanam - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: 'cK2zsye3nP8' },
        { title: 'Episode 2', videoId: 'sv_sZCgd9Kk' },
        { title: 'Episode 3', videoId: 'WiEeTVEjtJY' },
        { title: 'Episode 4', videoId: 'uVvXogfhhNA' },
        { title: 'Episode 5', videoId: 'n2RH7eKmnsg' },
        { title: 'Episode 6', videoId: 'sDxzyl90uPs' },
        { title: 'Special Episode', videoId: 'btEsP7J5paA' }
      ]
    },
    {
      id: 6,
      title: 'Mana Town Lo - Season 1',
      episodes: [
        { title: 'Episode 2', videoId: '9dJrDKKpqWg' },
        { title: 'Episode 3', videoId: '_zvSJzyYKcI' },
        { title: 'Episode 4', videoId: 'oVVcQMB8GMI' },
        { title: 'Episode 5', videoId: 'cofUnx95vrg' },
        { title: 'Episode 6', videoId: '4hoZ_nkr8Ao' }
      ]
    },
    {
      id: 7,
      title: 'Vedika - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: '9PgyfKaHdS4' },
        { title: 'Episode 2', videoId: 'mhMuGIikxok' },
        { title: 'Episode 3', videoId: '-EJUhu8RRbU' },
        { title: 'Episode 4', videoId: 'FwL1hVTKmCs' },
        { title: 'Episode 5', videoId: 'blKEmHX-FwY' },
        { title: 'Episode 6', videoId: '-0G9afTQEItQ' },
        { title: 'Episode 7', videoId: 'CjpbgCZG5DI' },
        { title: 'Episode 8', videoId: 'RWCpB_bdHXI' }
      ]
    },
    {
      id: 8,
      title: 'Siri Siri Muvva - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: 'BQjBKMjkv1M' },
        { title: 'Episode 2', videoId: 'is5GIwCYVeg' },
        { title: 'Episode 3', videoId: 'tSP4T2EFnkA' },
        { title: 'Episode 4', videoId: 'XoempNOtP1Q' }
      ]
    },
    {
      id: 9,
      title: 'Idhi Na Katha - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: 'HIcmHjfOYAo' },
        { title: 'Episode 2', videoId: 'LzspoZAN6Yg' },
        { title: 'Episode 3', videoId: 'qa3mUllMEs0' },
        { title: 'Episode 4', videoId: '-ezonqityJI' }
      ]
    },
    {
      id: 10,
      title: 'VVIP - Season 1',
      episodes: [
        { title: 'Episode 1', videoId: 'c-WPhKsikkU' }
      ]
    },
    {
      id: 11,
      title: 'Andham Hindolam',
      episodes: [
        { title: 'Episode 1', videoId: 'NMrqMKxIMdA' }
      ]
    }
  ]

  const toggleDropdown = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id)
    if (!currentSlide[id]) {
      setCurrentSlide(prev => ({ ...prev, [id]: 0 }))
    }
  }

  const nextSlide = (seriesId: number) => {
    const series = webSeries.find(s => s.id === seriesId)
    if (!series) return
    const maxSlide = Math.max(0, series.episodes.length - 2)
    setCurrentSlide(prev => ({
      ...prev,
      [seriesId]: Math.min((prev[seriesId] || 0) + 1, maxSlide)
    }))
  }

  const prevSlide = (seriesId: number) => {
    setCurrentSlide(prev => ({
      ...prev,
      [seriesId]: Math.max((prev[seriesId] || 0) - 1, 0)
    }))
  }

  return (
    <section className='md:pt-40 sm:pt-24 pt-12 relative z-1'>
      <div className='container px-4'>
        

        {/* Web Series Section */}
        <div className='mt-10'>
          <h2 className='text-white sm:text-40 text-30 mb-6 text-center'>
            Our <span className='text-primary'>Web Series</span> Collection
          </h2>
          
          <div className='grid grid-cols-1 gap-6 max-w-4xl mx-auto mb-20'>
            {webSeries.map((series) => (
              <div key={series.id} className='bg-section/10 border border-section/20 rounded-xl overflow-hidden'>
                {/* Series title header - no dropdown functionality */}
                <div className='w-full px-6 py-4'>
                  <span className='text-white text-20 font-medium'>{series.title}</span>
                </div>
                
                {/* Always show episodes - no conditional rendering */}
                <div className='px-6 pb-6'>
                  <div className='relative'>
                    {/* Mobile: Show all episodes in a single column */}
                    <div className='block md:hidden'>
                      <div className='space-y-4'>
                        {series.episodes.map((episode, index) => (
                          <div key={index} className='bg-dark_grey/30 rounded-lg overflow-hidden'>
                            <div className='aspect-video'>
                              <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${episode.videoId}`}
                                title={`${series.title} - ${episode.title}`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className='rounded-lg'
                              ></iframe>
                            </div>
                            <div className='p-4'>
                              <h4 className='text-white text-18 font-medium'>
                                {episode.title}
                              </h4>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Desktop: Show episodes in slider */}
                    <div className='hidden md:block'>
                      {/* Navigation Buttons */}
                      {series.episodes.length > 2 && (
                        <>
                          <button
                            onClick={() => prevSlide(series.id)}
                            className='absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors'
                            disabled={(currentSlide[series.id.toString()] || 0) === 0}
                          >
                            <ChevronLeftIcon />
                          </button>
                          <button
                            onClick={() => nextSlide(series.id)}
                            className='absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors'
                            disabled={(currentSlide[series.id.toString()] || 0) >= Math.max(0, series.episodes.length - 2)}
                          >
                            <ChevronRightIcon />
                          </button>
                        </>
                      )}
                      
                      {/* Episodes Slider */}
                      <div className='overflow-hidden rounded-lg'>
                        <div 
                          className='flex transition-transform duration-300 ease-in-out'
                          style={{ 
                            transform: `translateX(-${(currentSlide[series.id.toString()] || 0) * 50}%)` 
                          }}
                        >
                          {series.episodes.map((episode, index) => (
                            <div key={index} className='w-1/2 flex-shrink-0 px-2'>
                              <div className='bg-dark_grey/30 rounded-lg overflow-hidden'>
                                <div className='aspect-video'>
                                  <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${episode.videoId}`}
                                    title={`${series.title} - ${episode.title}`}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className='rounded-lg'
                                  ></iframe>
                                </div>
                                <div className='p-3'>
                                  <h4 className='text-white text-16 font-medium'>
                                    {episode.title}
                                  </h4>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Slide Indicators */}
                      {series.episodes.length > 2 && (
                        <div className='flex justify-center mt-4 space-x-2'>
                          {Array.from({ length: Math.max(1, series.episodes.length - 1) }).map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentSlide(prev => ({ ...prev, [series.id]: index }))}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                (currentSlide[series.id.toString()] || 0) === index ? 'bg-primary' : 'bg-gray-500'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-section/10 px-16 py-14 rounded-3xl border-2 border-section/20 grid grid-cols-12 items-center relative overflow-hidden">
          <div className='lg:col-span-8 col-span-12'>
            <h2 className='text-white sm:text-40 text-30 mb-6'>
            Watch More Engaging Content at <br/><span className='text-primary'><b>TV2RISM OTT APP</b></span>{' '}
            </h2>
            <p className='text-muted/60 text-18'>
            From Concept to Camera & Camera to Society
              <br /> we bring People`s stories to life.
            </p>
          </div>
          <div className='lg:col-span-4 col-span-12'>
            <div className='flex lg:justify-end lg:mt-0 mt-7 justify-center'>
              <a
                href="/TV2RISM OTT.apk"
                download="TV2RISM OTT.apk"
                className='text-darkmode bg-primary text-white border border-primary py-3 px-5 rounded-lg sm:text-21 text-18 font-medium hover:bg-transparent hover:text-primary inline-block text-center'>
                Download APK Here
              </a>
            </div>
          </div>
        </div>
        <div className='bg-linear-to-br from-tealGreen to-charcoalGray sm:w-50 w-96 sm:h-50 h-96 rounded-full sm:-bottom-80 bottom-0 blur-400 z-0 absolute sm:-left-48 opacity-30'></div>
      </div>
    </section>
  )
}

export default Platform