'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import { servicesData, aiLabStats, industriesData } from '@/app/api/data'

export default function Home() {
  const [slotGroup, setSlotGroup] = useState(0)
  const [galleryTab, setGalleryTab] = useState<'all' | 'anniversary' | 'awards' | 'press' | 'films' | 'galas'>('all')
  const [activeLightbox, setActiveLightbox] = useState<{
    src: string
    titleEn: string
    titleTe?: string
    descEn?: string
    categoryLabel?: string
  } | null>(null)

  const galleryItems = [
    {
      id: 'g-ap-award-2025',
      src: '/images/press-new/nigha-aajtak-ap-award-2025-chandrababu-naidu.jpg',
      category: 'awards' as const,
      categoryLabel: 'AP State Award 2025',
      titleEn: 'AP State Tourism Award 2025 - Presented by Hon’ble CM Nara Chandrababu Naidu',
      titleTe: 'ముఖ్యమంత్రి శ్రీ నారా చంద్రబాబు నాయుడు గారి చేతుల మీదుగా రాష్ట్ర పర్యాటక పురస్కారం 2025',
      descEn: 'Felicitation of Dr. Mani Bhushan by CM Sri Nara Chandrababu Naidu and Tourism Minister Kandula Durgesh at Tummalapalli Kalakshetram, Vijayawada for the tourism film "Bheemili".'
    },
    {
      id: 'g-ttd-deepapooja',
      src: '/images/divine-utsav/ttd-maha-lakshmi-deepapooja-vuda-park.jpg',
      category: 'anniversary' as const,
      categoryLabel: '8th Anniversary Launch',
      titleEn: 'Brochure Launch at TTD Maha Lakshmi Deepapooja (VUDA Park, Vizag)',
      titleTe: 'టీటీడీ మహాలక్ష్మి దీపపూజ వేదికపై బ్రోచర్ ఆవిష్కరణ (వుడా పార్క్, విశాఖ)',
      descEn: 'Joint launch by Dr. Hema Rao, Veeru Mama, Dr. Mani Bhushan & Artists in partnership with TTD and Hyway Ventures.'
    },
    {
      id: 'g-greater-today',
      src: '/images/press-new/greater-today-daspalla-raghavendra-rao.jpg',
      category: 'press' as const,
      categoryLabel: 'Greater Today Daily',
      titleEn: 'Greater Today: "థాంక్స్ విశాఖ డివైన్ ఉత్సవ్ పోస్టర్ విడుదల"',
      titleTe: 'హోటల్ దసపల్లా ఎండీ రాఘవేంద్రరావు చేతుల మీదుగా పోస్టర్ విడుదల',
      descEn: 'Hotel Daspalla MD Raghavendra Rao and Dr. Mani Bhushan launching the historic Divine Utsav poster.'
    },
    {
      id: 'g-sudinam-swami',
      src: '/images/press-new/sudinam-sarada-peetham-swaroopanandendra.jpg',
      category: 'press' as const,
      categoryLabel: 'Sudinam Daily',
      titleEn: 'Sudinam: Digital Brochure Launch by Sarada Peetham Pontiff Swaroopanandendra Saraswati',
      titleTe: 'శ్రీ శారదాపీఠం అధిపతి శ్రీ స్వరూపానందేంద్ర సరస్వతి చేతుల మీదుగా బ్రోచర్ ఆవిష్కరణ',
      descEn: 'His Holiness Sri Sri Sri Swaroopanandendra Saraswati Mahaswamiji blessing and launching TV2RISM digital brochure.'
    },
    {
      id: 'g-visakha-today-4th',
      src: '/images/press-new/visakha-today-4th-anniversary.jpg',
      category: 'press' as const,
      categoryLabel: 'Visakha Today Daily',
      titleEn: 'Visakha Today: "అంగరంగ వైభవంగా థాంక్స్ విశాఖ డివైన్ ఉత్సవ్"',
      titleTe: 'విశాఖ టుడే: ఘనంగా 4వ వార్షికోత్సవ వేడుకలు (దసపల్లా వేదిక)',
      descEn: 'Grand coverage of the 4th anniversary celebrations and state tourism felicitations.'
    },
    {
      id: 'g-local-times-3rd',
      src: '/images/press-new/local-times-3rd-anniversary.jpg',
      category: 'press' as const,
      categoryLabel: 'Local Times Daily',
      titleEn: 'Local Times: "టీవీ టూరిజం మూడవ వార్షికోత్సవం - మణి భూషణ్ విశాఖ డివైన్ ఉత్సవ్ 2022"',
      titleTe: 'లోకల్ టైమ్స్: 3వ వార్షికోత్సవం ప్రత్యేక కథనం (2022)',
      descEn: 'Extensive press report highlighting digital tourism leadership and social contributions.'
    },
    {
      id: 'g-visakha-samacharam-3rd',
      src: '/images/press-new/visakha-samacharam-3rd-anniversary.jpg',
      category: 'press' as const,
      categoryLabel: 'Visakha Samacharam',
      titleEn: 'Visakha Samacharam: "వైభవంగా టీవీ టూరిజం మూడవ వార్షికోత్సవం"',
      titleTe: 'విశాఖ సమాచారం: పర్యాటక రంగ అభివృద్ధికి కృషి',
      descEn: 'Statewide media reporting on TV2RISM 3rd anniversary conclave.'
    },
    {
      id: 'g-5th-anniversary',
      src: '/images/celebration-new/i-love-tv2rism-5th-anniversary.jpg',
      category: 'anniversary' as const,
      categoryLabel: '5th Anniversary',
      titleEn: '5th Anniversary Celebrations: "I ❤️ TV2RISM" Milestone Convocation',
      titleTe: '5వ వార్షికోత్సవ వేడుక: "ఐ లవ్ టీవీ2రిజం" ప్రస్థానం',
      descEn: 'Celebration with team members, filmmakers, and cultural leaders across Andhra Pradesh.'
    },
    {
      id: 'g-brahma-kumaris',
      src: '/images/celebration-new/brahma-kumaris-award-stage.jpg',
      category: 'awards' as const,
      categoryLabel: 'Stage Felicitation',
      titleEn: 'National Seva Samman Award with Brahma Kumaris Leadership',
      titleTe: 'బ్రహ్మకుమారీస్ ప్రముఖుల సమక్షంలో పురస్కార ప్రదానం',
      descEn: 'Felicitation of social contributors, artists, and tourism champions.'
    },
    {
      id: 'g-golden-trophy',
      src: '/images/celebration-new/golden-trophy-felicitation.jpg',
      category: 'awards' as const,
      categoryLabel: 'Trophy Presentation',
      titleEn: 'Grand Awards Festival Golden Trophy Presentation',
      titleTe: 'స్వర్ణ ట్రోఫీ పురస్కార ప్రదాన మహోత్సవం',
      descEn: 'Honoring lifelong dedication to culture, tourism media, and public service.'
    },
    {
      id: 'g-prime-tv2',
      src: '/images/celebration-new/prime-tv2-launch-balloons.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Brand Launch',
      titleEn: 'Prime TV 2 & TV2RISM Digital Broadcast Channel Launch',
      titleTe: 'ప్రైమ్ టీవీ 2 & టీవీ2రిజం డిజిటల్ ఛానల్ ఆవిష్కరణ',
      descEn: 'Inauguration of multi-language digital tourism and cultural broadcasting.'
    },
    {
      id: 'g-krishnam-vande',
      src: '/images/krishnam-vande/krishnam-vande-campaign-banner-full.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Spiritual Movement',
      titleEn: '“Krishnam Vande Jagadgurum” - Free Krishna Idol to Every Home (VTTF)',
      titleTe: '“కృష్ణం వందే జగద్గురుమ్” – ప్రతి ఇంటికీ ఉచితంగా శ్రీకృష్ణ ప్రతిమ!',
      descEn: 'VTTF founder Dr. Mani Bhushan & Vice President Sri Aditya Bhushan launching the historic devotional movement. Contact: 9848418582.'
    },
    {
      id: 'g-milestones',
      src: '/images/celebration/journey-milestones-poster.jpg',
      category: 'anniversary' as const,
      categoryLabel: '8th Anniversary',
      titleEn: 'TV2RISM 8-Year Successful Journey (2019-2027) & Milestones',
      titleTe: 'టీవీ2రిజం 8 సంవత్సరాల విజయ ప్రస్థానం (2019 - 2027) & మైలురాళ్ళు',
      descEn: 'Commemorating 8 years of tourism media leadership and the legacy of 2023, 2024, 2025 Vizag anniversary convocations.'
    },
    {
      id: 'g-awards-fest',
      src: '/images/celebration/grand-awards-festival-banner.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Seva Samman 2027',
      titleEn: 'Grand Awards Festival - National Seva Samman Award 2027',
      titleTe: 'గ్రాండ్ అవార్డ్స్ ఫెస్టివల్ - నేషనల్ సేవా సమ్మాన్ అవార్డ్స్ 2027',
      descEn: 'Conducting on Jan 1, 2027 on the eve of New Year. Recognizing extraordinary contributions to society and tourism. Contact: 9848418582.'
    },
    {
      id: 'g-launch-stephanie',
      src: '/images/celebration/official-launch-stephanie.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Official Launch',
      titleEn: 'Official Launch with International Artist Stephanie Renee dos Santos',
      titleTe: 'అంతర్జాతీయ కళాకారిణి స్టేఫినీ రెనీ డోస్ శాంతోస్ సమక్షంలో లాంచ్',
      descEn: 'Official launch ceremony at TV2RISM AI Admin Office, MVP Colony Sector-1, Visakhapatnam.'
    },
    {
      id: 'g-vvip-pass',
      src: '/images/celebration/vvip-entry-pass-2027.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Official Pass',
      titleEn: 'VVIP Entry Pass - Admits One (1 January 2027)',
      titleTe: 'వి.వి.ఐ.పి ఎంట్రీ పాస్ - నూతన సంవత్సర వేడుకలు (1-1-2027)',
      descEn: 'Official invitation and admission pass for state dignitaries, awardees, and festival participants.'
    },
    {
      id: 'g-srujana',
      src: '/images/celebration/miss-universe-india-dr-srujana.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Guest of Honour',
      titleEn: 'Dr. Srujana (Forever Miss Universe India Winner) & Dr. Mani Bhushan',
      titleTe: 'మిస్ యూనివర్స్ ఇండియా డా. సృజన దేవి & డా. మణి భూషణ్ సంయుక్త సందేశం',
      descEn: 'Guest of Honour announcement uniting hands to promote Vizag and India tourism worldwide.'
    },
    {
      id: 'g-officials',
      src: '/images/celebration/officials-brochure-launch.jpg',
      category: 'anniversary' as const,
      categoryLabel: 'Brochure Release',
      titleEn: 'District Tourism & APTDC Officials Unveiling Award Brochure',
      titleTe: 'జిల్లా పర్యాటక శాఖ & ఏపీటీడీసీ అధికారులు బ్రోచర్ ఆవిష్కరణ',
      descEn: 'Official unveiling of the National Seva Samman Award 2027 brochure by government and tourism leaders.'
    },
    {
      id: 'g-news-leader',
      src: '/images/celebration/news-leader-seva-samman.jpg',
      category: 'press' as const,
      categoryLabel: 'Press Clipping',
      titleEn: 'News Leader Daily: "విశాఖలో నేషనల్ సేవా సమ్మాన్ అవార్డ్స్-2027 కు శ్రీకారం"',
      titleTe: 'న్యూస్‌లీడర్ దినపత్రిక: నేషనల్ సేవా సమ్మాన్ అవార్డ్స్-2027',
      descEn: 'Wide coverage of the upcoming 8th anniversary celebrations and brochure release by APTDC officials.'
    },
    {
      id: 'g-mbc-news',
      src: '/images/celebration/mbc-premium-news-launch.jpg',
      category: 'press' as const,
      categoryLabel: 'Press Clipping',
      titleEn: 'MBC Premium News: "టీవీ2రిజం ఏఐ 8వ వార్షికోత్సవ బ్రోచర్‌ను ఘనంగా ఆవిష్కరించిన అధికారులు"',
      titleTe: 'ఎం.బి.సి ప్రీమియం న్యూస్: అధికారులు ఘనంగా బ్రోచర్ ఆవిష్కరణ',
      descEn: 'Front page coverage highlighting national recognition for local talent and brands.'
    },
    {
      id: 'g-eenadu',
      src: '/images/archive/press-eenadu-mani-bhushan.jpg',
      category: 'press' as const,
      categoryLabel: 'Eenadu Daily',
      titleEn: 'Eenadu Daily: "మణి భూషణ్ కు బెస్ట్ టూరిజం సర్వీస్ అవార్డు"',
      titleTe: 'ఈనాడు దినపత్రిక: బెస్ట్ టూరిజం సర్వీస్ అవార్డు',
      descEn: 'Eenadu report on Dr. Mani Bhushan receiving the state best tourism service honor.'
    },
    {
      id: 'g-vijayabhanu',
      src: '/images/archive/press-vijayabhanu-virtual-tour.jpg',
      category: 'press' as const,
      categoryLabel: 'Vijayabhanu Daily',
      titleEn: 'Vijayabhanu Daily: "వర్చువల్ టూర్ చిత్రాల రూపకర్త"',
      titleTe: 'విజయభాను దినపత్రిక: వర్చువల్ టూర్ రూపకర్త',
      descEn: 'Pioneering early 360 virtual tours of pilgrim destinations and sacred temples across Andhra.'
    },
    {
      id: 'g-prajasakti',
      src: '/images/archive/press-prajasakti-siri-muvva.jpg',
      category: 'press' as const,
      categoryLabel: 'Prajasakti Daily',
      titleEn: 'Prajasakti Daily: "సిరి సిరి మువ్వ & సాంస్కృతిక వేడుకలు"',
      titleTe: 'ప్రజాశక్తి దినపత్రిక: సిరి సిరి మువ్వ వేడుకలు',
      descEn: 'Celebrating indigenous Telugu art forms, classical dance, and grassroots talents.'
    },
    {
      id: 'g-ap-award-stage-2019',
      src: '/images/archive/ap-tourism-award-2019-stage.jpg',
      category: 'awards' as const,
      categoryLabel: 'State Award 2019',
      titleEn: 'AP State Tourism Excellence Award 2019 - Stage Ceremony',
      titleTe: 'ఆంధ్రప్రదేశ్ రాష్ట్ర పర్యాటక పురస్కారం 2019 వేదిక',
      descEn: 'Presented by Government of Andhra Pradesh at Bhavani Island, Vijayawada.'
    },
    {
      id: 'g-ap-award-2003',
      src: '/images/archive/ap-state-award-2003.jpg',
      category: 'awards' as const,
      categoryLabel: 'State Award 2003',
      titleEn: 'First AP State Tourism Award (2003) - Gold Trophy',
      titleTe: 'మొదటి రాష్ట్ర పర్యాటక అవార్డు (2003) - స్వర్ణ ట్రోఫీ',
      descEn: 'Recognized by AP Tourism for pioneering audio-visual media in regional tourism.'
    },
    {
      id: 'g-ap-award-2005',
      src: '/images/archive/ap-state-award-2005.jpg',
      category: 'awards' as const,
      categoryLabel: 'State Award 2005',
      titleEn: 'AP State Tourism Award (2005) - Documentary Excellence',
      titleTe: 'రాష్ట్ర పర్యాటక అవార్డు (2005) - డాక్యుమెంటరీ ప్రతిభ',
      descEn: 'Awarded for regional cultural documentation and heritage showcases.'
    },
    {
      id: 'g-ap-award-2006',
      src: '/images/archive/ap-state-award-2006.jpg',
      category: 'awards' as const,
      categoryLabel: 'State Award 2006',
      titleEn: 'AP State Tourism Award (2006) - Destination Media',
      titleTe: 'రాష్ట్ర పర్యాటక అవార్డు (2006) - డిజిటల్ మీడియా',
      descEn: 'Honoring breakthrough digital tourist guides and video content.'
    },
    {
      id: 'g-ap-award-2019',
      src: '/images/archive/ap-state-award-2019.jpg',
      category: 'awards' as const,
      categoryLabel: 'State Award 2019',
      titleEn: 'AP State Tourism Award (2019) - 4th State Honor',
      titleTe: '4వ రాష్ట్ర పర్యాటక పురస్కారం (2019)',
      descEn: 'Marking 4 prestigious state-level tourism honors awarded to Dr. Mani Bhushan.'
    },
    {
      id: 'g-sanghamitra',
      src: '/images/archive/sanghamitra-award-presentation.jpg',
      category: 'awards' as const,
      categoryLabel: 'Civic Award',
      titleEn: 'Sanghamitra Puraskaram presented by Sri Dronamraju Srinivasa Rao',
      titleTe: 'శ్రీ ద్రోణంరాజు శ్రీనివాసరావు చేతుల మీదుగా సంఘమిత్ర పురస్కారం',
      descEn: 'VMRDA Chairman felicitating Dr. Mani Bhushan for sustained contributions to Visakhapatnam.'
    },
    {
      id: 'g-film-sabarimala',
      src: '/images/archive/film-chusara-visakha-sabarimala.jpg',
      category: 'films' as const,
      categoryLabel: 'Devotional Film',
      titleEn: 'Chusara Visakha to Sabarimala - Iconic Pilgrimage Documentary',
      titleTe: 'చూసారా విశాఖ నుంచి శబరిమల యాత్ర - ప్రసిద్ధ భక్తి డాక్యుమెంటరీ',
      descEn: 'Acclaimed devotional journey film capturing the sacred route from Vizag to Sabarimala.'
    },
    {
      id: 'g-film-beach',
      src: '/images/archive/film-beach-road-shoot.jpg',
      category: 'films' as const,
      categoryLabel: 'Cinematography',
      titleEn: 'Visakha Beach Road 4K Cinematic Drone & Film Production',
      titleTe: 'విశాఖపట్నం బీచ్ రోడ్ 4K సినిమాటోగ్రఫీ & డ్రోన్ షూట్',
      descEn: 'Professional cinematography of RK Beach, Rishikonda, and Vizag coastline.'
    },
    {
      id: 'g-film-manatown',
      src: '/images/archive/film-mana-town-lo-launch.jpg',
      category: 'films' as const,
      categoryLabel: 'TV Series',
      titleEn: '"Mana Town Lo" Regional Tourism & Talent Series Launch',
      titleTe: '"మన టౌన్ లో" పర్యాటక కార్యక్రమం ప్రారంభోత్సవం',
      descEn: 'Groundbreaking episodic format exploring local culture, cuisines, and attractions.'
    },
    {
      id: 'g-gala-daspalla',
      src: '/images/archive/tv2rism-anniversary-stage-daspalla.jpg',
      category: 'galas' as const,
      categoryLabel: 'Public Gala',
      titleEn: 'TV2RISM Anniversary Convocations at Hotel Daspalla, Vizag',
      titleTe: 'హోటల్ దస్పల్లాలో టీవీ2రిజం వార్షికోత్సవ సభ',
      descEn: 'Grand annual gatherings uniting district officials, artists, and social workers.'
    },
    {
      id: 'g-gala-cake',
      src: '/images/archive/tv2rism-anniversary-cake-cutting.jpg',
      category: 'galas' as const,
      categoryLabel: 'Celebration',
      titleEn: 'Anniversary Celebration with Dignitaries & Civic Leaders',
      titleTe: 'గణ్యులు మరియు ప్రముఖుల సమక్షంలో వేడుక',
      descEn: 'Commemorating years of uninterrupted service to tourism and community empowerment.'
    },
    {
      id: 'g-podium',
      src: '/images/archive/dr-mani-bhushan-podium.jpg',
      category: 'galas' as const,
      categoryLabel: 'Keynote',
      titleEn: 'Dr. Mani Bhushan Addressing the Tourism Leadership Summit',
      titleTe: 'పర్యాటక సదస్సులో ప్రసంగిస్తున్న డా. మణి భూషణ్',
      descEn: 'Keynote on the integration of AI, digital filmmaking, and destination branding.'
    }
  ]

  const filteredGallery = galleryItems.filter(item => {
    if (galleryTab === 'all') return true
    return item.category === galleryTab
  })

  const bookingSlots = [
    [
      { label: 'AI Solutions', desc: 'Agentic AI & RAG Platforms', icon: 'tabler:cpu', href: '/services/ai-solutions' },
      { label: 'Film Making', desc: '4K/8K Cinematography & VFX', icon: 'tabler:movie', href: '/services/film-making' },
      { label: 'Digital Marketing', desc: 'Performance Marketing & SEO', icon: 'tabler:speakerphone', href: '/services/digital-marketing' },
    ],
    [
      { label: 'Event Technology', desc: 'Live Broadcast & LED Stages', icon: 'tabler:antenna', href: '/services/event-tech' },
      { label: 'Software Dev', desc: 'Enterprise SaaS & Web Apps', icon: 'tabler:code', href: '/services/software-dev' },
      { label: 'OTT Network', desc: 'TV2RISM Streaming Platform', icon: 'tabler:device-tv', href: '/ott' },
    ],
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setSlotGroup(prev => (prev + 1) % 2)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const mediaPartners = [
    { name: 'RED DIGITAL CINEMA', icon: 'tabler:camera-movie' },
    { name: 'DAVINCI RESOLVE', icon: 'tabler:color-filter' },
    { name: 'SONY CINEMA LINE', icon: 'tabler:video' },
    { name: 'BLACKMAGIC DESIGN', icon: 'tabler:broadcast' },
    { name: 'OPENAI AI LABS', icon: 'tabler:cpu' },
    { name: 'AWS CLOUD', icon: 'tabler:cloud-computing' },
    { name: 'TV2RISM OTT NETWORK', icon: 'tabler:device-tv' },
    { name: 'DOLBY ATMOS AUDIO', icon: 'tabler:volume' },
    { name: 'GOOGLE CLOUD', icon: 'tabler:brand-google' },
    { name: 'META ADS PARTNER', icon: 'tabler:brand-meta' },
  ]

  const circuitCapabilities = [
    {
      id: 'ai-solutions',
      title: 'Enterprise AI & Agentic RAG',
      themeBadge: 'AI Labs Core',
      themeClass: 'theme-ai',
      icon: 'tabler:brain',
      desc: 'Custom LLM fine-tuning, autonomous agentic workflows, and semantic RAG pipelines.',
      tags: 'Autonomous Agents • RAG Search • Predictive Analytics',
      href: '/services/ai-solutions',
      bgImg: '/images/client/client_tech.png'
    },
    {
      id: 'film-making',
      title: 'Film Making & Cinematic Studio',
      themeBadge: 'Cinematic Studio',
      themeClass: 'theme-film',
      icon: 'tabler:movie',
      desc: 'End-to-end film production, 4K/8K cinematography, direction, and Dolby sound design.',
      tags: 'Feature Films • 4K Drone • Post-Production VFX',
      href: '/services/film-making',
      bgImg: '/images/client/client_hero.png'
    },
    {
      id: 'digital-marketing',
      title: 'Performance Digital Marketing',
      themeBadge: 'Growth Engine',
      themeClass: 'theme-marketing',
      icon: 'tabler:speakerphone',
      desc: 'High-ROI Meta, Google & YouTube ad campaigns, SEO ranking, and audience acquisition.',
      tags: 'PPC Advertising • Advanced SEO • Lead Generation',
      href: '/services/digital-marketing',
      bgImg: '/images/client/client_happy.png'
    },
    {
      id: 'event-tech',
      title: 'Event Tech & Live Broadcast',
      themeBadge: 'Broadcast Tech',
      themeClass: 'theme-broadcast',
      icon: 'tabler:antenna',
      desc: 'LED wall stage architectures, multi-cam live broadcast, and national conference AV.',
      tags: 'LED Displays • Multi-Camera Feeds • Event Crew',
      href: '/services/event-tech',
      bgImg: '/images/client/client_ott.png'
    }
  ]

  const enterprisePerks = [
    { icon: 'tabler:gauge', label: 'Sub-Second Latency', sub: 'High throughput streaming & UI' },
    { icon: 'tabler:certificate', label: '100% IP Ownership', sub: 'Complete source & asset rights' },
    { icon: 'tabler:headset', label: 'Dedicated Support', sub: 'Direct engineering & media crew' },
    { icon: 'tabler:layers-intersect', label: 'End-to-End Delivery', sub: 'From script/spec to launch' },
    { icon: 'tabler:devices', label: 'Cross-Platform Scale', sub: 'Web, Mobile, TV & Cloud' }
  ]

  return (
    <div className="tapasya-homepage">
      <style jsx global>{`
        :root {
          --topbar-bg: #fae4c1;
          --navbar-bg: #682902;
          --footer-bg: #5a2606;
          --font-heading: 'Marcellus', 'Cinzel', Georgia, serif;
          --font-brand: 'Cinzel', 'Marcellus', serif;
          --font-body: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        }

        .tapasya-homepage {
          font-family: var(--font-body);
          color: #381306;
          background-color: #f7eedf;
          overflow-x: hidden;
        }

        .site-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 16px;
          box-sizing: border-box;
        }
      `}</style>

      <style jsx>{`
        /* ==========================================================================
           1. HERO BANNER SECTION (Scenic Visakhapatnam Coastline AI Tourism Background)
           ========================================================================== */
        .hero-section {
          position: relative;
          width: 100%;
          min-height: 540px;
          background: linear-gradient(180deg, rgba(255, 248, 238, 0.35) 0%, rgba(254, 244, 228, 0.25) 50%, rgba(247, 238, 223, 0.55) 100%),
                      url('/images/backgrounds/bg-hero-vizag-coastline.jpg') center/cover no-repeat;
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding-top: 65px;
          padding-bottom: 50px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .hero-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100%;
          background: linear-gradient(180deg, rgba(250, 228, 193, 0.20) 0%, transparent 40%, rgba(247, 238, 223, 0.35) 100%);
          pointer-events: none;
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          width: 100%;
          padding: 0 16px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .hero-grid-2col {
          display: grid;
          grid-template-columns: 420px 1fr;
          gap: 48px;
          align-items: center;
          text-align: left;
        }

        .hero-left-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .hero-founder-frame {
          width: 390px;
          height: 390px;
          border-radius: 50%;
          border: 6px solid #caa051;
          box-shadow: 0 20px 55px rgba(70, 25, 5, 0.45), 0 0 40px rgba(254, 215, 119, 0.6);
          overflow: hidden;
          background: #2b0f02;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .hero-founder-frame:hover {
          transform: scale(1.03);
          box-shadow: 0 24px 65px rgba(70, 25, 5, 0.55), 0 0 50px rgba(254, 215, 119, 0.8);
        }

        .hero-founder-portrait {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-founder-badge-card {
          margin-top: -26px;
          position: relative;
          z-index: 5;
          background: linear-gradient(180deg, #fdfaf3 0%, #f7edd8 100%);
          border: 2px solid #caa068;
          border-radius: 50px;
          padding: 12px 30px;
          box-shadow: 0 12px 28px rgba(60, 22, 4, 0.25);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 4px;
          width: 100%;
          max-width: 380px;
        }

        .hero-founder-card-name {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #381306;
          letter-spacing: 0.3px;
          white-space: nowrap;
        }

        .hero-founder-card-sub {
          font-family: 'Cinzel', serif;
          font-size: 0.78rem;
          font-weight: 700;
          color: #8f4e15;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          line-height: 1.3;
        }

        .hero-founder-card-desc {
          font-size: 0.72rem;
          color: #682902;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .hero-right-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        /* Hero Video Showcase Box */
        .hero-video-box {
          margin-top: 18px;
          margin-bottom: 22px;
          width: 100%;
          max-width: 650px;
          border-radius: 16px;
          border: 2.5px solid #caa051;
          box-shadow: 0 14px 40px rgba(56, 19, 6, 0.25), 0 0 25px rgba(254, 215, 119, 0.25);
          overflow: hidden;
          background: #2b0f02;
        }

        .hero-video-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px;
          background: linear-gradient(180deg, #fdf8ee 0%, #fae5c7 100%);
          border-bottom: 1.5px solid #caa051;
        }

        .hero-video-header-left {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-brand), serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: #381306;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .hero-video-tag {
          font-size: 0.7rem;
          font-weight: 800;
          color: #ffffff;
          background: #c72c05;
          padding: 2px 8px;
          border-radius: 20px;
          letter-spacing: 0.5px;
        }

        .hero-video-embed {
          position: relative;
          padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
          height: 0;
          overflow: hidden;
        }

        .hero-video-embed iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

        .hero-cta-wrap {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #381306;
          font-size: 0.98rem;
          font-weight: 700;
          padding: 12px 28px;
          border-radius: 50px;
          border: 1.8px solid #caa051;
          box-shadow: 0 4px 14px rgba(70, 25, 5, 0.12);
          cursor: pointer;
          transition: all 0.22s ease-in-out;
          text-decoration: none;
        }

        .hero-btn-secondary:hover {
          background: #faefe1;
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(70, 25, 5, 0.2);
        }

        .hero-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #5a2606;
          font-size: 0.95rem;
          font-weight: 700;
          padding: 12px 24px;
          border-radius: 50px;
          border: 1.5px solid #8f4e15;
          cursor: pointer;
          transition: all 0.22s ease-in-out;
          text-decoration: none;
        }

        .hero-btn-outline:hover {
          background: rgba(143, 78, 21, 0.1);
          color: #381306;
          transform: translateY(-2px);
        }

        /* 3-Second Flash Animation for Floating Button */
        @keyframes flashPulse3s {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 10px 32px rgba(122, 44, 3, 0.65), 0 0 0 0 rgba(254, 215, 119, 0);
            border-color: #fed777;
          }
          50% {
            transform: scale(1.08);
            box-shadow: 0 16px 48px rgba(122, 44, 3, 0.85), 0 0 38px 10px rgba(254, 215, 119, 0.95);
            border-color: #ffffff;
          }
        }

        .floating-visakha-button {
          animation: flashPulse3s 3s infinite ease-in-out !important;
        }

        .hero-title-main {
          font-family: var(--font-playfair), 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 800;
          font-size: clamp(2.3rem, 4.4vw, 3.9rem);
          color: #200700;
          line-height: 1.15;
          letter-spacing: -0.5px;
          margin: 0 0 6px 0;
          text-transform: uppercase;
        }

        .hero-tagline {
          font-family: var(--font-playfair), 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 600;
          font-size: clamp(1.25rem, 2.3vw, 1.85rem);
          color: #682902;
          line-height: 1.35;
          margin-top: 4px;
          margin-bottom: 10px;
          letter-spacing: 0.2px;
        }

        /* Lotus Flourish Divider */
        .hero-flourish {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 10px 0 16px 0;
          width: 100%;
          max-width: 320px;
        }

        .flourish-line {
          flex: 1;
          height: 1.5px;
          background: linear-gradient(90deg, rgba(143, 78, 21, 0) 0%, #caa051 60%, #8f4e15 100%);
        }

        .flourish-line.right {
          background: linear-gradient(90deg, #8f4e15 0%, #caa051 40%, rgba(143, 78, 21, 0) 100%);
        }

        .flourish-lotus-svg {
          width: 32px;
          height: 22px;
          fill: #8f4e15;
          flex-shrink: 0;
        }

        /* Subtitle Feature Bullets */
        .hero-features {
          font-size: 1.08rem;
          font-weight: 600;
          color: #2b1103;
          letter-spacing: 0.4px;
          margin-bottom: 26px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px 18px;
        }

        .hero-bullet {
          color: #c77b10;
          font-size: 0.85rem;
        }

        /* Gold Gradient CTA Button */
        .hero-btn-experience {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(180deg, #b86205 0%, #893d01 100%);
          color: #ffffff;
          font-size: 1.02rem;
          font-weight: 700;
          padding: 13px 34px;
          border-radius: 50px;
          border: 1.5px solid #fed777;
          box-shadow: 0 4px 16px rgba(125, 53, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25);
          cursor: pointer;
          transition: all 0.25s ease-in-out;
          text-decoration: none;
        }

        .hero-btn-experience:hover {
          background: linear-gradient(180deg, #cb7107 0%, #9c4602 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(125, 53, 0, 0.48);
          color: #ffffff;
        }

        /* ==========================================================================
           2. QUICK SERVICE SELECTOR / INQUIRER (Sitting ABOVE Marquee)
           ========================================================================== */
        .booking-card-wrapper {
          position: relative;
          z-index: 20;
          width: 100%;
          padding: 0 24px;
          margin-top: -38px;
          margin-bottom: 28px;
          display: flex;
          justify-content: center;
        }

        .booking-bar-card {
          background: #fdfaf3;
          border: 1.5px solid #ebd8be;
          border-radius: 50px;
          box-shadow: 0 16px 40px rgba(60, 24, 5, 0.15);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px 10px 28px;
          gap: 16px;
          max-width: 1180px;
          width: 100%;
        }

        .booking-field-group {
          display: flex;
          align-items: center;
          flex: 1;
          justify-content: space-between;
          gap: 12px;
        }

        .booking-field {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          padding: 8px 16px;
          border-radius: 14px;
          transition: all 0.2s ease;
          flex: 1;
          text-decoration: none;
          color: inherit;
        }

        .booking-field:hover, .booking-field.active-field {
          background-color: rgba(202, 160, 81, 0.16);
        }

        .booking-field-icon {
          font-size: 1.45rem;
          color: #7b3203;
          flex-shrink: 0;
        }

        .booking-field-texts {
          display: flex;
          flex-direction: column;
        }

        .booking-field-label {
          font-size: 0.92rem;
          font-weight: 700;
          color: #381501;
          line-height: 1.2;
        }

        .booking-field-val {
          font-size: 0.78rem;
          color: #795d4b;
          margin-top: 2px;
          white-space: nowrap;
        }

        .booking-divider {
          width: 1px;
          height: 38px;
          background-color: #e5cfb3;
          flex-shrink: 0;
        }

        .btn-search-resorts {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: linear-gradient(180deg, #6c2b03 0%, #4e1c01 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 13px 30px;
          border-radius: 50px;
          border: 1px solid #945322;
          box-shadow: 0 4px 14px rgba(70, 25, 4, 0.3);
          cursor: pointer;
          white-space: nowrap;
          text-decoration: none;
          transition: all 0.22s ease-in-out;
        }

        .btn-search-resorts:hover {
          background: linear-gradient(180deg, #813404 0%, #5d2201 100%);
          box-shadow: 0 6px 18px rgba(70, 25, 4, 0.45);
          transform: translateY(-1px);
          color: #ffeed3;
        }

        /* ==========================================================================
           3. MEDIA MARQUEE SECTION (Directly under Booking Card)
           ========================================================================== */
        .media-marquee-wrap {
          width: 100%;
          background: linear-gradient(90deg, #481901 0%, #5a2202 50%, #481901 100%);
          border-top: 1.5px solid #caa051;
          border-bottom: 1.5px solid #caa051;
          padding: 13px 0;
          overflow: hidden;
          position: relative;
          z-index: 5;
        }

        .marquee-inner {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #faefe1;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          white-space: nowrap;
          padding: 5px 18px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 50px;
          border: 1px solid rgba(240, 197, 109, 0.3);
        }

        .marquee-icon {
          color: #fed777;
          font-size: 1.15rem;
        }

        .marquee-dot {
          color: #caa051;
          font-size: 0.65rem;
        }

        /* ==========================================================================
           4. SECTION 2: ABOUT / LEGACY & VISION (2-Column Layout)
           ========================================================================== */
        .about-section {
          position: relative;
          background: #f7eedf;
          padding: 85px 0 65px 0;
          border-bottom: 1.5px solid #ecd8bd;
          overflow: hidden;
        }

        .about-grid {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .about-intro-col {
          display: flex;
          flex-direction: column;
          max-width: 540px;
          flex: 1;
        }

        .about-header-wrap {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 6px;
        }

        .about-lotus-icon {
          width: 38px;
          height: 28px;
          color: #8f4e15;
          flex-shrink: 0;
        }

        .about-title {
          font-family: 'Cinzel', serif;
          font-size: 2.3rem;
          font-weight: 700;
          color: #381306;
          line-height: 1.15;
          letter-spacing: 0.5px;
        }

        .about-subheading {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: #552003;
          margin-bottom: 14px;
          letter-spacing: 0.2px;
        }

        .about-desc {
          font-size: 0.96rem;
          line-height: 1.7;
          color: #4a3222;
          margin-bottom: 22px;
        }

        .btn-know-more {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          align-self: flex-start;
          background: linear-gradient(180deg, #6c2b03 0%, #521e01 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.92rem;
          padding: 11px 26px;
          border-radius: 50px;
          border: 1px solid #945322;
          box-shadow: 0 4px 12px rgba(70, 25, 4, 0.28);
          cursor: pointer;
          transition: all 0.22s ease-in-out;
          text-decoration: none;
        }

        .btn-know-more:hover {
          background: linear-gradient(180deg, #7e3305 0%, #602301 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(70, 25, 4, 0.38);
          color: #ffeed3;
        }

        .about-features-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 440px;
          flex: 1;
        }

        .about-feature-item {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(236, 216, 190, 0.9);
          padding: 12px 20px;
          border-radius: 50px;
          box-shadow: 0 3px 10px rgba(70, 30, 5, 0.06);
          backdrop-filter: blur(4px);
          transition: all 0.22s ease-in-out;
        }

        .about-feature-item:hover {
          transform: translateX(6px);
          background: rgba(255, 255, 255, 0.95);
          border-color: #f0c56d;
          box-shadow: 0 6px 16px rgba(70, 30, 5, 0.12);
        }

        .about-feature-pill {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: linear-gradient(180deg, #fde2aa 0%, #f6ca79 100%);
          border: 1.5px solid #ecc06d;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4a1c02;
          font-size: 1.3rem;
          flex-shrink: 0;
          box-shadow: 0 3px 8px rgba(120, 60, 10, 0.16);
        }

        .about-feature-text {
          font-size: 0.98rem;
          font-weight: 700;
          color: #381306;
          letter-spacing: 0.2px;
          line-height: 1.3;
        }

        /* ==========================================================================
           5. SECTION 3: CORE CAPABILITIES (Deep Teak Background)
           ========================================================================== */
        .resorts-section {
          position: relative;
          background: linear-gradient(180deg, rgba(35, 12, 3, 0.48) 0%, rgba(20, 6, 1, 0.58) 100%),
                      url('/images/backgrounds/bg-araku-valley-highlands.jpg') center/cover no-repeat;
          background-size: cover;
          background-position: center;
          padding: 60px 0 65px 0;
          border-top: 1.5px solid #6b330f;
          border-bottom: 2px solid #5a2505;
          overflow: hidden;
        }

        .resorts-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 15%;
          width: 70%;
          height: 100%;
          background: radial-gradient(ellipse at 50% 30%, rgba(202, 160, 81, 0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .resorts-grid-layout {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 40px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .resorts-intro-col {
          display: flex;
          flex-direction: column;
        }

        .resorts-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 4px;
        }

        .resorts-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          font-size: 2.25rem;
          color: #ffffff;
          line-height: 1.18;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
        }

        .resorts-subheading {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #f0c56d;
          margin-bottom: 12px;
          letter-spacing: 0.2px;
        }

        .resorts-desc {
          font-size: 0.92rem;
          line-height: 1.65;
          color: #d8c2b0;
          margin-bottom: 22px;
        }

        .btn-explore-resorts {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          align-self: flex-start;
          background: linear-gradient(180deg, #aa5800 0%, #7d3500 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.92rem;
          padding: 11px 26px;
          border-radius: 50px;
          border: 1.5px solid #d59a22;
          box-shadow: 0 4px 15px rgba(125, 53, 0, 0.4);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.22s ease-in-out;
        }

        .btn-explore-resorts:hover {
          background: linear-gradient(180deg, #be6300 0%, #903c00 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(125, 53, 0, 0.5);
          color: #fff9f0;
        }

        .resorts-cards-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .resort-card {
          background: linear-gradient(180deg, #fdf5e7 0%, #f6e3cb 100%);
          border: 1.5px solid #caa068;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 8px 22px rgba(25, 8, 2, 0.35);
          display: flex;
          flex-direction: column;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .resort-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 30px rgba(20, 6, 1, 0.5);
          border-color: #ffd875;
        }

        .resort-card-img-wrap {
          width: 100%;
          height: 130px;
          overflow: hidden;
          position: relative;
          background: #3d1702;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .resort-card-icon-overlay {
          font-size: 3rem;
          color: #ffd875;
          filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5));
          transition: transform 0.35s ease;
        }

        .resort-card:hover .resort-card-icon-overlay {
          transform: scale(1.15);
        }

        .resort-card-label {
          padding: 12px 10px 14px 10px;
          text-align: center;
          font-family: 'Marcellus', Georgia, serif;
          font-size: 0.98rem;
          font-weight: 700;
          color: #381306;
          background: linear-gradient(180deg, #fdf4e6 0%, #f7e3ca 100%);
          border-top: 1.5px solid rgba(202, 160, 104, 0.45);
        }

        /* ==========================================================================
           6. SECTION 4: INTEGRATED CAPABILITIES (Circuits 4-Card Layout)
           ========================================================================== */
        .circuits-section {
          position: relative;
          background: linear-gradient(180deg, rgba(253, 248, 238, 0.40) 0%, rgba(250, 232, 204, 0.45) 100%),
                      url('/images/backgrounds/bg-borra-caves-cathedral.jpg') center/cover no-repeat;
          background-size: cover;
          background-position: center;
          padding: 60px 0 70px 0;
          border-top: 1.5px solid #ecd8bd;
          border-bottom: 2px solid #ecd8bd;
        }

        .circuits-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 36px auto;
        }

        .circuits-title-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 6px;
        }

        .circuits-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          font-size: 2.45rem;
          color: #381306;
          line-height: 1.15;
          margin: 0;
        }

        .circuits-subtitle {
          font-size: 0.98rem;
          font-weight: 500;
          color: #4a3222;
          line-height: 1.5;
        }

        .circuits-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .circuit-card {
          background: linear-gradient(180deg, #fdf5e7 0%, #f6e3cb 100%);
          border: 1.5px solid #caa068;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(70, 30, 5, 0.12);
          display: flex;
          flex-direction: column;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .circuit-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 28px rgba(70, 30, 5, 0.22);
          border-color: #b5833e;
        }

        .circuit-banner-wrap {
          width: 100%;
          height: 135px;
          position: relative;
          background: #4a1c02;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .circuit-badge-overlay {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 52%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding-right: 12px;
          z-index: 2;
        }

        .circuit-badge-overlay.theme-ai {
          background: linear-gradient(90deg, transparent 0%, rgba(48, 16, 5, 0.8) 30%, rgba(38, 12, 3, 0.95) 100%);
        }

        .circuit-badge-overlay.theme-film {
          background: linear-gradient(90deg, transparent 0%, rgba(45, 18, 10, 0.8) 30%, rgba(35, 12, 5, 0.95) 100%);
        }

        .circuit-badge-overlay.theme-marketing {
          background: linear-gradient(90deg, transparent 0%, rgba(14, 52, 10, 0.8) 30%, rgba(8, 38, 5, 0.95) 100%);
        }

        .circuit-badge-overlay.theme-broadcast {
          background: linear-gradient(90deg, transparent 0%, rgba(35, 10, 25, 0.8) 30%, rgba(26, 6, 18, 0.95) 100%);
        }

        .circuit-badge-icon {
          font-size: 2rem;
          color: #ffffff;
          margin-bottom: 4px;
          filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.55));
        }

        .circuit-badge-title {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 0.92rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.15;
          text-align: center;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
        }

        /* Gold Circular Arrow Button overlapping card */
        .circuit-arrow-circle {
          position: absolute;
          right: 14px;
          bottom: -14px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(180deg, #fed777 0%, #f7c957 100%);
          border: 1.5px solid #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #381306;
          font-size: 0.8rem;
          font-weight: 700;
          box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35);
          transition: transform 0.25s ease;
          z-index: 10;
        }

        .circuit-card:hover .circuit-arrow-circle {
          transform: translateX(3px) scale(1.1);
        }

        .circuit-card-footer {
          padding: 16px 12px 14px 12px;
          text-align: center;
          background: linear-gradient(180deg, #fdf4e6 0%, #f7e3ca 100%);
          border-top: 1.5px solid rgba(202, 160, 104, 0.45);
        }

        .circuit-tags-text {
          font-size: 0.86rem;
          font-weight: 700;
          color: #381306;
          line-height: 1.35;
        }

        /* ==========================================================================
           7. SECTION 5: ENTERPRISE PERKS (Deep Teak Panel)
           ========================================================================== */
        .memberships-section {
          position: relative;
          background: #501e02;
          background: linear-gradient(180deg, rgba(65, 26, 4, 0.97) 0%, rgba(45, 17, 2, 0.98) 100%);
          padding: 30px 0;
          border-top: 1.5px solid #6b330f;
          border-bottom: 2px solid #5a2505;
        }

        .memberships-grid-layout {
          display: grid;
          grid-template-columns: 310px 1fr;
          gap: 32px;
          align-items: center;
        }

        .membership-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 700;
          font-size: 1.95rem;
          color: #ffffff;
          line-height: 1.15;
        }

        .membership-subheading {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 0.98rem;
          font-weight: 600;
          color: #f0c56d;
          margin-bottom: 6px;
        }

        .membership-desc {
          font-size: 0.86rem;
          line-height: 1.5;
          color: #e0ceb8;
          margin-bottom: 12px;
        }

        .membership-perks-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .membership-perk-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 6px;
          flex: 1;
        }

        .perk-svg-icon {
          font-size: 2.2rem;
          color: #f0c56d;
          transition: transform 0.25s ease;
        }

        .membership-perk-item:hover .perk-svg-icon {
          transform: scale(1.1);
          color: #fed777;
        }

        .perk-label {
          font-size: 0.86rem;
          font-weight: 700;
          color: #faefe1;
          line-height: 1.25;
        }

        .perk-sub {
          font-size: 0.72rem;
          color: #caa068;
        }

        .perk-divider {
          width: 1px;
          height: 52px;
          background: rgba(240, 197, 109, 0.35);
          flex-shrink: 0;
        }

        /* ==========================================================================
           8. SECTION 6: IMPACT & PAN-INDIA REACH (Network Layout)
           ========================================================================== */
        .network-section {
          background: radial-gradient(circle at 50% 50%, #fff6e8 0%, #fae6cb 100%);
          padding: 40px 0;
          border-top: 1.5px solid #ebd6be;
          border-bottom: 2px solid #ecd8bd;
        }

        .network-grid-layout {
          display: grid;
          grid-template-columns: 310px 1.5px 1fr;
          gap: 32px;
          align-items: center;
        }

        .network-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 700;
          font-size: 2.05rem;
          color: #381306;
          line-height: 1.15;
        }

        .network-subheading {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 1.05rem;
          font-weight: 600;
          color: #552003;
          margin-bottom: 6px;
        }

        .network-desc {
          font-size: 0.90rem;
          line-height: 1.5;
          color: #4a3222;
          margin-bottom: 14px;
        }

        .network-divider {
          width: 1.5px;
          height: 80px;
          background: #d4b290;
          justify-self: center;
        }

        .network-stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .network-stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          background: linear-gradient(180deg, #fcead1 0%, #f7ddbd 100%);
          border: 1.2px solid #eccfb0;
          border-radius: 50px;
          padding: 14px 10px 16px 10px;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 3px 10px rgba(140, 70, 15, 0.07);
          transition: all 0.22s ease;
        }

        .network-stat-card:hover {
          transform: translateY(-3px);
          background: linear-gradient(180deg, #fdedd9 0%, #f9e2c6 100%);
          border-color: #d89f38;
          box-shadow: 0 6px 16px rgba(140, 70, 15, 0.12);
        }

        .network-stat-icon {
          font-size: 1.7rem;
          color: #5a2305;
          margin-bottom: 4px;
        }

        .network-stat-number {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.85rem;
          font-weight: 700;
          color: #381306;
          line-height: 1.1;
        }

        .network-stat-label {
          font-size: 0.82rem;
          font-weight: 700;
          color: #4a2810;
          margin-top: 2px;
        }

        /* ==========================================================================
           9. SECTION 7: FOUNDER SPOTLIGHT
           ========================================================================== */
        .founder-heritage-section {
          position: relative;
          background: linear-gradient(180deg, rgba(250, 242, 230, 0.40) 0%, rgba(247, 235, 218, 0.45) 100%),
                      url('/images/backgrounds/bg-divine-temple-gopuram.jpg') center/cover no-repeat;
          background-size: cover;
          background-position: center;
          padding: 60px 0;
          border-bottom: 1.5px solid #ecd8bd;
        }

        .founder-card {
          background: linear-gradient(180deg, #fdfaf3 0%, #f7edd8 100%);
          border: 1.5px solid #caa068;
          border-radius: 28px;
          padding: 36px 40px;
          box-shadow: 0 10px 30px rgba(70, 30, 5, 0.08);
          display: grid;
          grid-template-columns: 200px 1fr 280px;
          gap: 32px;
          align-items: center;
        }

        .founder-avatar-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .founder-avatar-circle {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          border: 3.5px solid #caa051;
          box-shadow: 0 8px 24px rgba(70, 25, 5, 0.25);
          overflow: hidden;
          background: #682902;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          position: relative;
        }

        .founder-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .founder-quote-tag {
          font-family: 'Cinzel', serif;
          font-size: 0.82rem;
          font-weight: 700;
          color: #8f4e15;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .founder-quote-text {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-size: 1.35rem;
          color: #381306;
          line-height: 1.55;
          margin: 10px 0 16px 0;
        }

        .founder-name {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #552003;
        }

        .founder-role {
          font-size: 0.88rem;
          color: #795d4b;
        }

        .founder-award-card {
          background: #ffffff;
          border: 1.5px solid #caa051;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(70, 30, 5, 0.12);
          transition: transform 0.3s ease;
        }

        .founder-award-card:hover {
          transform: translateY(-4px);
        }

        .founder-award-img-wrap {
          position: relative;
          width: 100%;
          height: 175px;
          background: #2b1104;
          overflow: hidden;
        }

        .founder-award-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .founder-award-card:hover .founder-award-img {
          transform: scale(1.05);
        }

        .founder-award-info {
          padding: 12px 14px;
          background: linear-gradient(180deg, #fdf4e6 0%, #f7e3ca 100%);
          border-top: 1px solid rgba(202, 160, 104, 0.3);
        }

        .founder-award-title {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 0.92rem;
          font-weight: 700;
          color: #381306;
          margin-bottom: 2px;
          line-height: 1.3;
        }

        .founder-award-sub {
          font-size: 0.76rem;
          color: #795d4b;
          line-height: 1.3;
        }

        /* 4 AP State Awards Ribbon */
        .state-awards-ribbon {
          margin-top: 36px;
          padding: 24px;
          background: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(253,248,238,0.96) 100%);
          border: 1.5px solid #dfc397;
          border-radius: 20px;
          box-shadow: 0 6px 20px rgba(70, 30, 5, 0.06);
        }

        .state-awards-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .state-awards-title-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .state-awards-title {
          font-family: 'Cinzel', serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #381306;
          margin: 0;
        }

        .state-awards-badge {
          background: linear-gradient(180deg, #fde2aa 0%, #f6ca79 100%);
          border: 1px solid #ecc06d;
          color: #552003;
          font-weight: 700;
          font-size: 0.75rem;
          padding: 4px 12px;
          border-radius: 50px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .state-awards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .state-award-card {
          background: #ffffff;
          border: 1px solid #e2cbaf;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(60, 20, 2, 0.06);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          text-align: center;
        }

        .state-award-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(60, 20, 2, 0.12);
          border-color: #caa051;
        }

        .state-award-img-wrap {
          position: relative;
          width: 100%;
          height: 140px;
          overflow: hidden;
          background: #2b1104;
        }

        .state-award-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .state-award-card:hover .state-award-img {
          transform: scale(1.05);
        }

        .state-award-meta {
          padding: 10px 8px;
          background: #fcf6ee;
        }

        .state-award-year {
          display: inline-block;
          font-family: 'Cinzel', serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: #8f4e15;
          margin-bottom: 2px;
        }

        .state-award-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: #381306;
          line-height: 1.25;
        }

        /* Press & Media Archives */
        .press-section {
          background: radial-gradient(circle at 50% 50%, #fefcf7 0%, #f7eedf 100%);
          padding: 65px 0;
          border-bottom: 1.5px solid #ecd8bd;
        }

        .press-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 30px;
        }

        .press-card {
          background: #ffffff;
          border: 1.2px solid #ecd8bd;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 6px 18px rgba(70, 30, 5, 0.06);
          transition: all 0.25s ease;
          display: flex;
          flex-direction: column;
        }

        .press-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(70, 30, 5, 0.14);
          border-color: #caa051;
        }

        .press-card-img-wrap {
          position: relative;
          width: 100%;
          height: 180px;
          overflow: hidden;
          background: #2b1104;
        }

        .press-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .press-card:hover .press-card-img {
          transform: scale(1.05);
        }

        .press-card-content {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #fffdfa;
        }

        .press-card-publication {
          font-size: 0.75rem;
          font-weight: 700;
          color: #8f4e15;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }

        .press-card-title {
          font-family: 'Marcellus', Georgia, serif;
          font-size: 1.02rem;
          font-weight: 700;
          color: #381306;
          margin-bottom: 6px;
          line-height: 1.3;
        }

        .press-card-desc {
          font-size: 0.82rem;
          color: #552003;
          line-height: 1.45;
          margin: 0;
        }

        /* Responsive adaptation */
        @media (max-width: 1100px) {
          .resorts-grid-layout, .memberships-grid-layout, .network-grid-layout {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .resorts-cards-row, .circuits-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .founder-card {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .state-awards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .network-divider {
            display: none;
          }
          .network-stats-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 1024px) {
          .booking-bar-card {
            flex-direction: column;
            border-radius: 28px;
            padding: 20px;
          }
          .booking-field-group {
            flex-direction: column;
            width: 100%;
            gap: 10px;
          }
          .booking-field {
            width: 100%;
            padding: 10px 16px;
          }
          .booking-divider {
            display: none;
          }
          .btn-search-resorts {
            width: 100%;
            justify-content: center;
          }
          .booking-card-wrapper {
            margin-top: -24px;
            margin-bottom: 24px;
          }
        }

        @media (max-width: 900px) {
          .hero-grid-2col {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 28px;
          }
          .hero-right-col {
            align-items: center;
            text-align: center;
          }
          .hero-flourish {
            margin: 10px auto 16px auto;
          }
          .hero-features {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .hero-title-main { font-size: 2.2rem; }
          .hero-tagline { font-size: 1.25rem; }
          .about-grid { flex-direction: column; }
          .resorts-cards-row, .circuits-cards-grid { grid-template-columns: 1fr; }
          .membership-perks-row { flex-wrap: wrap; justify-content: center; gap: 16px; }
          .perk-divider { display: none; }
          .founder-card { grid-template-columns: 1fr; text-align: center; padding: 24px; }
        }

        @media (max-width: 480px) {
          .hero-title-main { font-size: 2.1rem; }
          .hero-title-sub { font-size: 1.7rem; }
          .hero-line-discover { font-size: 1.45rem; }
          .hero-section { padding-top: 55px; padding-bottom: 45px; }
          .booking-card-wrapper { margin-top: -16px; padding: 0 16px; }
        }
      `}</style>

      {/* ==========================================================================
         1. HERO BANNER SECTION (Exact Tapasya Heritage Style - 2-Column Layout)
         ========================================================================== */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-grid-2col">
            
            {/* Left Column: Image and Below-the-picture Card */}
            <div className="hero-left-col">
              <div className="hero-founder-frame">
                <Image 
                  src="/images/hero/dr-mani-bhushan-man-of-innovation.jpg" 
                  alt="Dr. R. Mani Bhushan - Man of Innovation" 
                  width={420} 
                  height={420} 
                  className="hero-founder-portrait"
                  priority
                />
              </div>
              
              {/* Card below the picture */}
              <div className="hero-founder-badge-card">
                <span className="hero-founder-card-name">Dr. R. Mani Bhushan</span>
                <span className="hero-founder-card-sub">Founder &amp; Director • 8 Times State Level Awardee</span>
                <span className="hero-founder-card-desc">Visionary • Film Director • Tourism Promoter</span>
              </div>
            </div>

            {/* Right Column: Title, Tag Line & Video Showcase */}
            <div className="hero-right-col">
              {/* Title */}
              <h1 className="hero-title-main">DIGITAL VIDEOS, TV2RISM, VTTF.</h1>
              
              {/* Tag Line */}
              <p className="hero-tagline">your single stop to Branding &amp; Promotion</p>

              {/* Lotus Flourish Divider */}
              <div className="hero-flourish">
                <span className="flourish-line"></span>
                <svg viewBox="0 0 24 16" className="flourish-lotus-svg">
                  <path d="M12 0C11.5 3 9 7 4 8C9 9 11.5 13 12 16C12.5 13 15 9 20 8C15 7 12.5 3 12 0Z" />
                </svg>
                <span className="flourish-line right"></span>
              </div>

              {/* Embedded YouTube Showcase Video (Dqzejzxim9I) */}
              <div className="hero-video-box">
                <div className="hero-video-header">
                  <div className="hero-video-header-left">
                    <Icon icon="tabler:brand-youtube-filled" className="w-5 h-5 text-red-600" />
                    <span>TV2RISM Official Video Showcase</span>
                  </div>
                  <span className="hero-video-tag">4K UHD</span>
                </div>
                <div className="hero-video-embed">
                  <iframe
                    src="https://www.youtube.com/embed/Dqzejzxim9I?rel=0&modestbranding=1"
                    title="TV2RISM AI - DIGITAL VIDEOS, TV2RISM, VTTF."
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================================
         2. MEDIA MARQUEE SECTION
         ========================================================================== */}
      <div className="media-marquee-wrap">
        <div className="animate-marquee marquee-inner">
          {mediaPartners.concat(mediaPartners).map((partner, index) => (
            <div key={index} className="marquee-item">
              <Icon icon={partner.icon} className="marquee-icon" />
              <span>{partner.name}</span>
              <span className="marquee-dot">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* ==========================================================================
         3. SECTION 2: ABOUT / LEGACY & VISION (With Booking Bar Placed Below Title)
         ========================================================================== */}
      <section id="about" className="about-section">
        <div className="site-container">
          
          {/* About Header */}
          <div className="about-header-wrap" style={{ justifyContent: 'center', marginBottom: '8px' }}>
            <svg viewBox="0 0 24 16" className="about-lotus-icon" fill="currentColor">
              <path d="M12 0C11.5 3 9 7 4 8C9 9 11.5 13 12 16C12.5 13 15 9 20 8C15 7 12.5 3 12 0Z" />
            </svg>
            <h2 className="about-title" style={{ textAlign: 'center' }}>About TV2RISM</h2>
          </div>
          <p style={{ textAlign: 'center', color: '#552003', fontSize: '1.02rem', fontWeight: 600, marginBottom: '26px' }}>
            25+ Years of Storytelling, Tourism Media Leadership &amp; AI Intelligence
          </p>

          {/* Quick Service Booking Bar Card (Placed Below About Title) */}
          <div className="booking-card-wrapper" style={{ marginTop: 0, marginBottom: '40px' }}>
            <div className="booking-bar-card">
              <div className="booking-field-group">
                {bookingSlots[slotGroup].map((slot, idx) => (
                  <React.Fragment key={`${slotGroup}-${idx}`}>
                    {idx > 0 && <div className="booking-divider"></div>}
                    <Link href={slot.href} className="booking-field" title={`Go to ${slot.label}`}>
                      <Icon icon={slot.icon} className="booking-field-icon" />
                      <div className="booking-field-texts">
                        <span className="booking-field-label">{slot.label}</span>
                        <span className="booking-field-val">{slot.desc}</span>
                      </div>
                    </Link>
                  </React.Fragment>
                ))}

                {/* Group indicator dots */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '0 8px', opacity: 0.6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: slotGroup === 0 ? '#caa051' : '#8f4e15', display: 'block', transition: 'background 0.3s' }} />
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: slotGroup === 1 ? '#caa051' : '#8f4e15', display: 'block', transition: 'background 0.3s' }} />
                </div>
              </div>

              {/* Action CTA */}
              <Link href="/contact" className="btn-search-resorts">
                <Icon icon="tabler:send" />
                <span>Quick Inquire</span>
              </Link>
            </div>
          </div>

          <div className="about-grid">
            
            {/* Left Column: Story */}
            <div className="about-intro-col">
              <h3 className="about-subheading">25+ Years of Storytelling Powered by AI Intelligence</h3>
              <p className="about-desc">
                Founded by <strong>Dr. R. Mani Bhushan Kumar</strong>, TV2RISM and Digital Videos AI Labs blend over two decades of high-impact cinematography, national broadcasting, and tourism documentaries with state-of-the-art Agentic AI, custom RAG frameworks, and scalable cloud engineering.
              </p>
              <Link href="/services/ai-solutions" className="btn-know-more">
                <span>Know More</span>
                <Icon icon="tabler:arrow-right" className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Column: 4 Feature Pills */}
            <div className="about-features-col">
              <div className="about-feature-item">
                <div className="about-feature-pill">
                  <Icon icon="tabler:award" />
                </div>
                <span className="about-feature-text">25+ Years of Industry Trust &amp; Public Summits</span>
              </div>

              <div className="about-feature-item">
                <div className="about-feature-pill">
                  <Icon icon="tabler:brain" />
                </div>
                <span className="about-feature-text">Agentic AI Workflows &amp; Custom RAG Pipelines</span>
              </div>

              <div className="about-feature-item">
                <div className="about-feature-pill">
                  <Icon icon="tabler:movie" />
                </div>
                <span className="about-feature-text">4K/8K Film Direction &amp; Drone Cinematography</span>
              </div>

              <div className="about-feature-item">
                <div className="about-feature-pill">
                  <Icon icon="tabler:device-tv" />
                </div>
                <span className="about-feature-text">Flagship TV2RISM OTT Streaming Platform</span>
              </div>
            </div>

          </div>

          {/* 8 Times State Level Awardee Ribbon */}
          <div className="state-awards-ribbon">
            <div className="state-awards-header">
              <div className="state-awards-title-wrap">
                <Icon icon="tabler:award-filled" className="text-2xl text-[#b34805]" />
                <h3 className="state-awards-title">8-Time State Level Awardee | Andhra Pradesh Tourism &amp; Excellence Awards</h3>
              </div>
              <span className="state-awards-badge">8 Times State Level Honors</span>
            </div>

            <div className="state-awards-grid">
              <div className="state-award-card">
                <div className="state-award-img-wrap">
                  <Image 
                    src="/images/archive/ap-state-award-2003.jpg" 
                    alt="AP State Tourism Award 2003" 
                    width={300} 
                    height={180} 
                    className="state-award-img" 
                  />
                </div>
                <div className="state-award-meta">
                  <span className="state-award-year">2003</span>
                  <div className="state-award-label">Presented by Chief Minister Sri N. Chandrababu Naidu</div>
                </div>
              </div>

              <div className="state-award-card">
                <div className="state-award-img-wrap">
                  <Image 
                    src="/images/archive/ap-state-award-2005.jpg" 
                    alt="AP State Tourism Award 2005" 
                    width={300} 
                    height={180} 
                    className="state-award-img" 
                  />
                </div>
                <div className="state-award-meta">
                  <span className="state-award-year">2005</span>
                  <div className="state-award-label">Presented by Chief Minister Dr. Y. S. Rajasekhara Reddy</div>
                </div>
              </div>

              <div className="state-award-card">
                <div className="state-award-img-wrap">
                  <Image 
                    src="/images/archive/ap-state-award-2006.jpg" 
                    alt="AP State Tourism Award 2006" 
                    width={300} 
                    height={180} 
                    className="state-award-img" 
                  />
                </div>
                <div className="state-award-meta">
                  <span className="state-award-year">2006</span>
                  <div className="state-award-label">Best Tourism Promotional Film Maker Award</div>
                </div>
              </div>

              <div className="state-award-card">
                <div className="state-award-img-wrap">
                  <Image 
                    src="/images/archive/ap-state-award-2019.jpg" 
                    alt="AP State Tourism Excellence Award 2019" 
                    width={300} 
                    height={180} 
                    className="state-award-img" 
                  />
                </div>
                <div className="state-award-meta">
                  <span className="state-award-year">2019</span>
                  <div className="state-award-label">AP State Tourism Excellence Award (Bhavani Island)</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================================================
         5. SECTION 3: CORE CAPABILITIES (Deep Teak Background)
         ========================================================================== */ }
      <section id="services" className="resorts-section">
        <div className="site-container">
          <div className="resorts-grid-layout">
            
            {/* Left Intro Column */}
            <div className="resorts-intro-col">
              <div className="resorts-title-wrap">
                <Icon icon="tabler:sparkles" className="text-[#f0c56d] text-2xl" />
                <h2 className="resorts-title">Core Services</h2>
              </div>
              <h3 className="resorts-subheading">Enterprise Digital Solutions</h3>
              <p className="resorts-desc">
                Explore our primary capability pillars spanning artificial intelligence, high-end film production, performance digital marketing, and proprietary OTT media distribution.
              </p>
              <Link href="/services" className="btn-explore-resorts">
                <span>Explore All Services</span>
                <Icon icon="tabler:arrow-right" className="w-4 h-4" />
              </Link>
            </div>

            {/* Right 4 Category Cards */}
            <div className="resorts-cards-row">
              <Link href="/services/ai-solutions" className="resort-card group">
                <div className="resort-card-img-wrap">
                  <Image 
                    src="/images/archive/vttf-4-state-awards-profile.jpg" 
                    alt="AI Solutions" 
                    width={300} 
                    height={160} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#200700] via-[#200700]/50 to-transparent" />
                  <Icon icon="tabler:brain" className="relative z-10 resort-card-icon-overlay" />
                </div>
                <div className="resort-card-label">Artificial Intelligence</div>
              </Link>

              <Link href="/services/film-making" className="resort-card group">
                <div className="resort-card-img-wrap">
                  <Image 
                    src="/images/archive/film-beach-road-shoot.jpg" 
                    alt="Film Making" 
                    width={300} 
                    height={160} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#200700] via-[#200700]/50 to-transparent" />
                  <Icon icon="tabler:movie" className="relative z-10 resort-card-icon-overlay" />
                </div>
                <div className="resort-card-label">Film Making</div>
              </Link>

              <Link href="/services/digital-marketing" className="resort-card group">
                <div className="resort-card-img-wrap">
                  <Image 
                    src="/images/archive/film-mana-town-lo-launch.jpg" 
                    alt="Digital Marketing" 
                    width={300} 
                    height={160} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#200700] via-[#200700]/50 to-transparent" />
                  <Icon icon="tabler:speakerphone" className="relative z-10 resort-card-icon-overlay" />
                </div>
                <div className="resort-card-label">Digital Marketing</div>
              </Link>

              <Link href="/ott" className="resort-card group">
                <div className="resort-card-img-wrap">
                  <Image 
                    src="/images/archive/film-chusara-visakha-sabarimala.jpg" 
                    alt="TV2RISM OTT" 
                    width={300} 
                    height={160} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#200700] via-[#200700]/50 to-transparent" />
                  <Icon icon="tabler:device-tv" className="relative z-10 resort-card-icon-overlay" />
                </div>
                <div className="resort-card-label">TV2RISM OTT</div>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================================
         6. SECTION 4: INTEGRATED CAPABILITIES (Circuits 4-Card Layout)
         ========================================================================== */}
      <section id="capabilities" className="circuits-section">
        <div className="site-container">
          
          <div className="circuits-header">
            <div className="circuits-title-row">
              <span className="flourish-line"></span>
              <h2 className="circuits-title">Integrated Capability Ecosystem</h2>
              <span className="flourish-line right"></span>
            </div>
            <p className="circuits-subtitle">
              Precision software engineering meets world-class visual artistry across 11 core disciplines
            </p>
          </div>

          <div className="circuits-cards-grid">
            {circuitCapabilities.map((item, index) => (
              <Link key={index} href={item.href} className="circuit-card">
                <div className="circuit-banner-wrap">
                  <Icon icon={item.icon} className="text-4xl text-[#caa051]/60" />
                  
                  {/* Badge Overlay */}
                  <div className={`circuit-badge-overlay ${item.themeClass}`}>
                    <Icon icon={item.icon} className="circuit-badge-icon" />
                    <span className="circuit-badge-title">{item.themeBadge}</span>
                  </div>

                  {/* Overlapping Gold Arrow Circle */}
                  <div className="circuit-arrow-circle">
                    <Icon icon="tabler:arrow-right" />
                  </div>
                </div>

                <div className="circuit-card-footer">
                  <span className="circuit-tags-text">{item.tags}</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================================================
         7. SECTION 5: ENTERPRISE PERKS (Deep Teak Panel)
         ========================================================================== */}
      <section className="memberships-section">
        <div className="site-container">
          <div className="memberships-grid-layout">
            
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Icon icon="tabler:crown" className="text-2xl text-[#fed777]" />
                <h3 className="membership-title">Client Standards</h3>
              </div>
              <h4 className="membership-subheading">Enterprise-Grade Assurance</h4>
              <p className="membership-desc">
                Engineered for speed, full IP ownership, and zero-compromise production quality.
              </p>
              <Link href="/contact" className="btn-explore-resorts" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                <span>Partner With Us</span>
              </Link>
            </div>

            <div className="membership-perks-row">
              {enterprisePerks.map((perk, idx) => (
                <React.Fragment key={idx}>
                  <div className="membership-perk-item">
                    <Icon icon={perk.icon} className="perk-svg-icon" />
                    <span className="perk-label">{perk.label}</span>
                    <span className="perk-sub">{perk.sub}</span>
                  </div>
                  {idx < enterprisePerks.length - 1 && <div className="perk-divider"></div>}
                </React.Fragment>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================================
         8. SECTION 6: PAN-INDIA REACH & IMPACT (Network Layout)
         ========================================================================== */}
      <section className="network-section">
        <div className="site-container">
          <div className="network-grid-layout">
            
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Icon icon="tabler:map-pin" className="text-2xl text-[#682902]" />
                <h3 className="network-title">Our Presence</h3>
              </div>
              <h4 className="network-subheading">Pan-India Execution Capability</h4>
              <p className="network-desc">
                From corporate summits in Hyderabad and Visakhapatnam to national cultural series and overseas media distribution.
              </p>
              <Link href="/contact" className="btn-search-resorts" style={{ padding: '9px 22px', fontSize: '0.86rem' }}>
                <span>View Locations</span>
              </Link>
            </div>

            <div className="network-divider"></div>

            <div className="network-stats-row">
              {aiLabStats.map((stat, idx) => (
                <div key={idx} className="network-stat-card">
                  <Icon icon="tabler:chart-bar" className="network-stat-icon" />
                  <span className="network-stat-number">{stat.value}{stat.suffix}</span>
                  <span className="network-stat-label">{stat.label}</span>
                </div>
              ))}
              <div className="network-stat-card">
                <Icon icon="tabler:player-play" className="network-stat-icon" />
                <span className="network-stat-number">500K+</span>
                <span className="network-stat-label">OTT Audience</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================================
         9. SECTION 7: FOUNDER SPOTLIGHT
         ========================================================================== */}
      <section className="founder-heritage-section">
        <div className="site-container">
          <div className="founder-card">
            
            {/* Column 1: Founder Portrait */}
            <div className="founder-avatar-wrap">
              <div className="founder-avatar-circle">
                <Image 
                  src="/images/archive/dr-mani-bhushan-podium.jpg" 
                  alt="Dr. Mani Bhushan" 
                  width={200} 
                  height={200} 
                  className="founder-avatar-img"
                  priority
                />
              </div>
              <span className="founder-quote-tag">Founder &amp; Director</span>
              <span className="text-[11px] font-bold text-[#8f4e15] mt-1 bg-[#fae4c1] px-2.5 py-0.5 rounded-full border border-[#eccfb0]">
                8-Time State Level Awardee
              </span>
            </div>

            {/* Column 2: Quote & Profile */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Icon icon="tabler:quote" className="text-3xl text-[#caa051]" />
                <span className="text-xs font-serif font-bold text-[#b34805] tracking-wider uppercase">
                  A Legacy of Cultural Innovation (Since 1997)
                </span>
              </div>

              <p className="founder-quote-text">
                &ldquo;2019లో ఒక చిన్న ఆలోచనగా ప్రారంభమైన TV2RISM, పర్యాటక రంగ అభివృద్ధి, డిజిటల్ మీడియా, సృజనాత్మక కథనాలు మరియు AI సాంకేతికతను సమన్వయం చేస్తూ నేడు ఒక అంతర్జాతీయ స్ఫూర్తిదాయక ప్రయాణంగా మారింది. ప్రతిభకు గుర్తింపు, సేవకు గౌరవం, పర్యాటకానికి ప్రోత్సాహం అందించడమే మా జీవన సంకల్పం.&rdquo;
              </p>
              
              <div className="founder-name">Dr. R. Mani Bhushan Kumar</div>
              <div className="founder-role">
                Founder &amp; Managing Director — TV2RISM AI &amp; Digital Videos AI Labs
              </div>
              
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-[#552003]">
                <span className="px-2.5 py-1 rounded-md bg-[#faeed8] border border-[#ecd5b5]">
                  ★ Visionary &amp; Film Director
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#faeed8] border border-[#ecd5b5]">
                  ★ 8-Time State Level Awardee
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#faeed8] border border-[#ecd5b5]">
                  ★ 25+ Years Foundation (VTTF)
                </span>
              </div>
            </div>

            {/* Column 3: 2025 State Tourism Excellence Award Ceremony Photo */}
            <div className="founder-award-card">
              <div className="founder-award-img-wrap">
                <Image 
                  src="/images/press-new/nigha-aajtak-ap-award-2025-chandrababu-naidu.jpg" 
                  alt="AP State Tourism Award 2025 - Presented by CM Nara Chandrababu Naidu" 
                  width={340} 
                  height={210} 
                  className="founder-award-img" 
                />
              </div>
              <div className="founder-award-info">
                <div className="founder-award-title">State Tourism Excellence Award 2025</div>
                <div className="founder-award-sub">
                  Presented by Hon&apos;ble Chief Minister Sri Nara Chandrababu Naidu &amp; Tourism Minister Sri Kandula Durgesh at Vijayawada
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================================
         SPIRITUAL MOVEMENT: కృష్ణం వందే జగద్గురుమ్ (VISAKHA TRAVEL AND TOURISM FOUNDATION)
         ========================================================================== */}
      <section id="krishnam-vande" style={{
        position: 'relative',
        background: 'linear-gradient(180deg, rgba(255, 252, 245, 0.40) 0%, rgba(254, 246, 232, 0.35) 50%, rgba(255, 250, 240, 0.50) 100%), url("/images/backgrounds/bg-krishnam-vande-sacred.jpg") center/cover no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '75px 0',
        borderBottom: '2px solid #ecd8bd'
      }}>
        <div className="site-container">
          
          {/* Header */}
          <div className="circuits-header" style={{ marginBottom: '28px', textAlign: 'center' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: '#b34805', backgroundColor: '#faeed8', padding: '5px 18px', borderRadius: '50px', border: '1.5px solid #caa051' }}>
              పత్రికా ప్రకటన • Official Press Release
            </span>
            <div className="circuits-title-row" style={{ marginTop: '14px' }}>
              <span className="flourish-line"></span>
              <h2 className="circuits-title" style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.3rem)', color: '#200700', textAlign: 'center' }}>
                విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్ ఆధ్వర్యంలో మహత్తర ఆధ్యాత్మిక ఉద్యమం
              </h2>
              <span className="flourish-line right"></span>
            </div>
            <p style={{ fontFamily: 'var(--font-brand)', fontSize: '1.25rem', fontWeight: 800, color: '#8f4e15', marginTop: '8px' }}>
              “కృష్ణం వందే జగద్గురుమ్” – ప్రతి ఇంటికీ ఉచితంగా శ్రీకృష్ణ ప్రతిమ!
            </p>
          </div>

          {/* Banner Image */}
          <div style={{ maxWidth: '1050px', margin: '0 auto 36px auto', borderRadius: '20px', overflow: 'hidden', border: '3.5px solid #caa051', boxShadow: '0 16px 45px rgba(80, 25, 3, 0.22)' }}>
            <Image
              src="/images/krishnam-vande/krishnam-vande-campaign-banner-full.jpg"
              alt="కృష్ణం వందే జగద్గురుమ్ - ప్రతి ఇంటికీ ఉచితంగా శ్రీకృష్ణ ప్రతిమ"
              width={1200}
              height={400}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              priority
            />
          </div>

          {/* Article Card Content */}
          <div style={{ maxWidth: '980px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px 32px', border: '1.5px solid #ebd8be', boxShadow: '0 8px 28px rgba(70, 25, 4, 0.08)' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#8f4e15', fontWeight: 700, fontSize: '0.95rem' }}>
              <Icon icon="tabler:map-pin" className="w-5 h-5 text-[#b34805]" />
              <span>విశాఖపట్నం (Visakhapatnam)</span>
            </div>

            <p style={{ fontSize: '1.02rem', lineHeight: '1.8', color: '#381306', marginBottom: '20px' }}>
              విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్ (VTTF) ఆధ్వర్యంలో చేపడుతున్న మహత్తర ఆధ్యాత్మిక ఉద్యమం <strong>“కృష్ణం వందే జగద్గురుమ్”</strong> కార్యక్రమానికి సంబంధించిన ప్రచార పోస్టర్ను ఫౌండేషన్ వ్యవస్థాపక అధ్యక్షులు <strong>డాక్టర్ మణి భూషణ్</strong> మరియు ఉపాధ్యక్షులు <strong>శ్రీ ఆదిత్య భూషణ్</strong> ఘనంగా ఆవిష్కరించారు.
            </p>

            <div style={{ backgroundColor: '#fcf6ec', borderLeft: '4px solid #caa051', padding: '22px 24px', borderRadius: '0 16px 16px 0', marginBottom: '24px' }}>
              <h4 style={{ fontFamily: 'var(--font-brand)', fontSize: '1.08rem', fontWeight: 800, color: '#802502', marginBottom: '10px' }}>
                ఈ సందర్భంగా డాక్టర్ మణి భూషణ్ మాట్లాడుతూ...
              </h4>
              <p style={{ fontSize: '0.98rem', lineHeight: '1.8', color: '#4a2107', fontStyle: 'italic', margin: 0 }}>
                &ldquo;శ్రీకృష్ణుడు మానవ జీవితానికి సర్వస్వం. భగవద్గీత ద్వారా మానవాళికి అందించిన ఆయన సందేశాలు జీవన జ్యోతి, శ్రేయస్సు, నైతిక విలువలు, ఆత్మవిశ్వాసం, ప్రేమ, బాధ్యత, ధర్మం మరియు కర్తవ్య నిర్వహణకు మార్గదర్శకాలు. శ్రీకృష్ణ తత్వం ప్రతి మనిషిలో సానుకూల ఆలోచనలను, ధైర్యాన్ని, జీవితంపై నమ్మకాన్ని పెంపొందిస్తుంది.<br/><br/>
                శ్రీకృష్ణుడు కేవలం ఒక దైవ స్వరూపం మాత్రమే కాదు; ఆయన బోధనలు ప్రతి మనిషికి జీవన మార్గదర్శకం. ఆయన ప్రతిమ ప్రతి ఇంటిలో ఉండటం ద్వారా ఆధ్యాత్మిక చింతన, సానుకూల శక్తి, ఆత్మవిశ్వాసం, ప్రేమ, ప్రశాంతత మరియు సంతోషకరమైన జీవనానికి స్ఫూర్తి కలగాలని మా ఆకాంక్ష.<br/><br/>
                అందుకే ప్రతి ఇంటిలో శ్రీకృష్ణుడి ప్రతిమను ఉచితంగా అందించాలనే గొప్ప సంకల్పంతో విశాఖ ట్రావెల్ అండ్ టూరిజం ఫౌండేషన్ ఈ మహత్తర కార్యక్రమాన్ని ప్రారంభిస్తోంది. ఇది కేవలం ప్రతిమల పంపిణీ కార్యక్రమం కాదు. ప్రతి కుటుంబంలో భక్తి, ధర్మం, మానవతా విలువలు మరియు శ్రీకృష్ణుని జీవన సందేశాలను విస్తరించే ఒక చారిత్రాత్మక ఆధ్యాత్మిక ఉద్యమం.<br/><br/>
                ఈ పవిత్ర కార్యక్రమంలో ప్రతి ఒక్కరూ భాగస్వాములై, తమ వంతు సహకారం అందించి, శ్రీకృష్ణ ప్రేమను ప్రతి ఇంటికీ చేరవేయాలని మనస్ఫూర్తిగా కోరుతున్నాము.&rdquo;
              </p>
            </div>

            <p style={{ fontSize: '1.02rem', lineHeight: '1.8', color: '#381306', marginBottom: '24px' }}>
              ఈ సందర్భంగా ఉపాధ్యక్షులు <strong>శ్రీ ఆదిత్య భూషణ్</strong> మాట్లాడుతూ, ఈ ఉద్యమాన్ని ప్రజల్లోకి విస్తృతంగా తీసుకెళ్లి, ప్రతి కుటుంబానికి శ్రీకృష్ణుని దివ్య సందేశాన్ని చేరవేయడానికి తమ ఫౌండేషన్ కృషి చేస్తుందని పేర్కొన్నారు.
            </p>

            {/* Slogan Banner */}
            <div style={{ background: 'linear-gradient(135deg, #7a2c03 0%, #b34805 50%, #7a2c03 100%)', borderRadius: '16px', padding: '22px', color: '#ffffff', textAlign: 'center', border: '2px solid #fed777', boxShadow: '0 6px 20px rgba(122, 44, 3, 0.3)', marginBottom: '28px' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fed777', letterSpacing: '0.5px', marginBottom: '6px' }}>
                మన సంకల్పం – ప్రతి ఇంటిలో శ్రీకృష్ణుడు!
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, letterSpacing: '1px' }}>
                మన నినాదం – కృష్ణం వందే జగద్గురుమ్!
              </div>
              <div style={{ fontSize: '0.92rem', color: '#faefe1', marginTop: '6px', opacity: 0.95 }}>
                శ్రీకృష్ణ ప్రేమను పంచుదాం... ధర్మమార్గంలో నడుద్దాం... ప్రతి ఇంటిని ఆధ్యాత్మిక వెలుగులతో నింపుదాం!
              </div>
            </div>

            {/* Call to action */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', borderTop: '1px solid #ecd8bd', paddingTop: '20px' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: '#8f4e15', fontWeight: 700, textTransform: 'uppercase' }}>
                  శ్రీకృష్ణ ప్రతిమ ఉచిత పంపిణీ కార్యక్రమంలో భాగస్వాములు కండి
                </span>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#381306', marginTop: '2px' }}>
                  VISAKHA TRAVEL AND TOURISM FOUNDATION (VTTF)
                </div>
              </div>

              <a
                href="tel:9848418582"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'linear-gradient(180deg, #b86205 0%, #893d01 100%)', color: '#ffffff', fontWeight: 800, fontSize: '1.02rem', padding: '12px 28px', borderRadius: '50px', border: '1.5px solid #fed777', textDecoration: 'none', boxShadow: '0 4px 16px rgba(125, 53, 0, 0.35)' }}
              >
                <Icon icon="tabler:phone-call" className="w-5 h-5 text-[#fed777]" />
                <span>📞 సంప్రదించండి: 9848418582</span>
              </a>
            </div>

            <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '1.15rem', fontWeight: 800, color: '#802502', letterSpacing: '0.5px' }}>
              హరి ఓం! జై శ్రీకృష్ణ! 🙏🌸
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================================================
         AUTHENTIC MEDIA ARCHIVES & COMPREHENSIVE HISTORICAL GALLERY
         ========================================================================== */}
      <section id="archives" className="press-section" style={{ backgroundColor: '#fcf6ec' }}>
        <div className="site-container">
          <div className="circuits-header" style={{ marginBottom: '24px' }}>
            <div className="circuits-title-row">
              <span className="flourish-line"></span>
              <h2 className="circuits-title">Comprehensive Media &amp; Historical Archives</h2>
              <span className="flourish-line right"></span>
            </div>
            <p className="circuits-subtitle">
              Over two decades of state honors, national galas, press acclaim, and 8th anniversary milestones
            </p>
          </div>

          {/* Interactive Gallery Category Filter Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
            {[
              { id: 'all' as const, label: 'All Highlights (24)' },
              { id: 'anniversary' as const, label: '🏆 8th Anniversary 2027' },
              { id: 'awards' as const, label: '🏅 AP State Tourism Awards' },
              { id: 'press' as const, label: '📰 Press & News Coverage' },
              { id: 'films' as const, label: '🎬 Documentaries & Shoots' },
              { id: 'galas' as const, label: '🏛️ Public Summits & Galas' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setGalleryTab(tab.id)}
                style={{
                  padding: '9px 20px',
                  borderRadius: '50px',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.22s ease-in-out',
                  border: galleryTab === tab.id ? '2px solid #fed777' : '1.5px solid #ebd8be',
                  backgroundColor: galleryTab === tab.id ? '#682902' : '#ffffff',
                  color: galleryTab === tab.id ? '#fed777' : '#552003',
                  boxShadow: galleryTab === tab.id ? '0 4px 14px rgba(104, 41, 2, 0.35)' : '0 2px 6px rgba(0,0,0,0.04)',
                  transform: galleryTab === tab.id ? 'scale(1.03)' : 'scale(1)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Gallery Cards Grid */}
          <div className="press-grid">
            {filteredGallery.map((item) => (
              <div 
                key={item.id} 
                className="press-card group"
                onClick={() => setActiveLightbox(item)}
                style={{ cursor: 'pointer' }}
                title="Click to view full image in Lightbox"
              >
                <div className="press-card-img-wrap relative overflow-hidden">
                  <Image 
                    src={item.src} 
                    alt={item.titleEn} 
                    width={450} 
                    height={260} 
                    className="press-card-img group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3 py-1 rounded-full bg-[#381306]/90 text-[#fed777] border border-[#fed777] text-xs font-bold flex items-center gap-1 shadow-lg">
                      <Icon icon="tabler:zoom-in" className="w-4 h-4" />
                      View High-Res
                    </span>
                  </div>
                </div>

                <div className="press-card-content">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span className="press-card-publication">{item.categoryLabel}</span>
                    <span style={{ fontSize: '0.72rem', color: '#8f4e15', fontWeight: 700 }}>★ Verified</span>
                  </div>

                  <h4 className="press-card-title">{item.titleEn}</h4>
                  
                  {item.titleTe && (
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#802502', marginBottom: '6px', fontStyle: 'italic' }}>
                      {item.titleTe}
                    </div>
                  )}

                  <p className="press-card-desc">{item.descEn}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================================================
         8. INDUSTRIES WE TRANSFORM
         ========================================================================== */}
      <section className="network-section" style={{ borderTop: 'none', background: 'radial-gradient(circle at 50% 50%, #fdf5e7 0%, #fae6cb 100%)' }}>
        <div className="site-container">
          <div className="circuits-header" style={{ marginBottom: '28px' }}>
            <h2 className="circuits-title">Industries We Transform</h2>
            <p className="circuits-subtitle">
              Delivering high-stakes digital media, AI tools, and production engineering across sectors
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {industriesData.map((ind, i) => (
              <div 
                key={i} 
                style={{
                  background: 'rgba(255, 255, 255, 0.85)',
                  border: '1.2px solid #ecd8bd',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  boxShadow: '0 3px 8px rgba(70, 30, 5, 0.05)'
                }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'linear-gradient(180deg, #fde2aa 0%, #f6ca79 100%)',
                  border: '1px solid #ecc06d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#4a1c02',
                  fontSize: '1.2rem',
                  flexShrink: 0
                }}>
                  <Icon icon={ind.icon} />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 2px 0', fontSize: '0.92rem', fontWeight: '700', color: '#381306' }}>{ind.name}</h4>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: '#552003', lineHeight: '1.3' }}>{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================================
         9. SECTION 8: ALL PRESERVED 11 SERVICES DIRECTORY CARDS
         ========================================================================== */}
      <section className="about-section" style={{ backgroundColor: '#fdfaf3' }}>
        <div className="site-container">
          <div className="circuits-header" style={{ marginBottom: '30px' }}>
            <h2 className="circuits-title">All 11 Preserved Capabilities</h2>
            <p className="circuits-subtitle">
              Comprehensive technical suites engineered by Digital Videos AI Labs
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {servicesData.map((svc) => (
              <Link 
                key={svc.id} 
                href={`/services/${svc.id}`}
                style={{
                  background: 'linear-gradient(180deg, #ffffff 0%, #faf3e8 100%)',
                  border: '1.2px solid #ebd8be',
                  borderRadius: '16px',
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  boxShadow: '0 4px 14px rgba(70, 30, 5, 0.05)',
                  transition: 'all 0.22s ease',
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'linear-gradient(180deg, #fde2aa 0%, #f6ca79 100%)',
                    border: '1px solid #ecc06d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4a1c02',
                    fontSize: '1.25rem'
                  }}>
                    <Icon icon={svc.icon} />
                  </div>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    color: '#8f4e15',
                    background: '#fae4c1',
                    padding: '3px 10px',
                    borderRadius: '50px',
                    letterSpacing: '0.5px'
                  }}>
                    {svc.badge}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: "'Marcellus', Georgia, serif",
                  fontSize: '1.15rem',
                  fontWeight: '700',
                  color: '#381306',
                  margin: '4px 0 0 0'
                }}>
                  {svc.title}
                </h3>

                <p style={{
                  fontSize: '0.85rem',
                  lineHeight: '1.5',
                  color: '#552003',
                  margin: '0',
                  flex: 1
                }}>
                  {svc.description}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.82rem',
                  fontWeight: '700',
                  color: '#8f4e15',
                  marginTop: '6px'
                }}>
                  <span>Explore Details</span>
                  <Icon icon="tabler:arrow-right" className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================================================
         FLOATING ACTION BUTTON: THANKS VISAKHA DIVINE UTSAV 2027 (BIG & FLASHING EVERY 3 SECONDS)
         ========================================================================== */}
      <aside aria-label="Thanks Visakha Divine Utsav 2027 Announcement">
        <Link 
          href="/thanks-visakha-divine-utsav-2027"
          className="floating-visakha-button fixed bottom-6 right-6 z-50 flex items-center gap-4 px-5 py-3.5 sm:px-6 sm:py-4 rounded-full bg-gradient-to-r from-[#5a1b02] via-[#a83f04] to-[#5a1b02] text-white border-2 border-[#fed777] shadow-[0_12px_36px_rgba(90,27,2,0.65)] hover:scale-105 active:scale-95 transition-all duration-300 group"
          title="Thanks Visakha Divine Utsav 2027 - National Seva Samman Award"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#caa051] via-[#fed777] to-[#ffffff] text-[#381306] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:rotate-12 transition-transform border border-white/60">
            <Icon icon="tabler:trophy-filled" className="w-7 h-7 sm:w-8 sm:h-8 text-[#5a2103]" />
          </div>

          <div className="flex flex-col text-left pr-2">
            <span className="text-[11px] sm:text-xs uppercase font-extrabold tracking-wider text-[#fed777] flex items-center gap-1.5">
              <span className="animate-pulse">★ 8th Anniversary</span>
              <span className="text-white/80">• 1 Jan 2027 • New Year Eve</span>
            </span>
            <span className="text-sm sm:text-lg font-serif font-extrabold text-white leading-tight drop-shadow-sm">
              Thanks Visakha Divine Utsav 2027
            </span>
            <span className="text-[11px] sm:text-xs text-[#faefe1] font-medium flex items-center gap-1">
              <span>National Seva Samman Award</span>
              <span className="text-[#fed777]">• విశాఖ డివైన్ ఉత్సవ్</span>
            </span>
          </div>

          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#fed777] group-hover:text-[#381306] transition-colors border border-white/30">
            <Icon icon="tabler:arrow-right" className="w-5 h-5 text-white group-hover:text-[#381306]" />
          </div>
        </Link>
      </aside>

      {/* Lightbox Modal for Full-Res Image Viewing */}
      {activeLightbox && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveLightbox(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-[#fdfaf3] rounded-2xl border-4 border-[#caa051] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#3a1300] to-[#200700] text-[#fed777] border-b-2 border-[#caa051]">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-extrabold bg-[#caa051]/20 px-2.5 py-0.5 rounded border border-[#fed777]/50">
                  {activeLightbox.categoryLabel || 'Archive'}
                </span>
                <span className="font-serif text-sm sm:text-base font-bold text-white truncate max-w-md">
                  {activeLightbox.titleEn}
                </span>
              </div>
              <button
                onClick={() => setActiveLightbox(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                aria-label="Close Lightbox"
              >
                <Icon icon="tabler:x" className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative w-full max-h-[70vh] min-h-[300px] flex items-center justify-center bg-black/5 p-4">
              <Image
                src={activeLightbox.src}
                alt={activeLightbox.titleEn}
                width={900}
                height={600}
                unoptimized
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg shadow-md border border-[#ebd8be]"
              />
            </div>

            {/* Modal Footer / Captions */}
            <div className="p-4 sm:p-5 bg-[#fdfaf3] border-t border-[#ecd7bc]">
              <h3 className="font-serif font-black text-lg sm:text-xl text-[#381306]">
                {activeLightbox.titleEn}
              </h3>
              {activeLightbox.titleTe && (
                <p className="text-sm font-bold text-[#802502] mt-0.5">
                  {activeLightbox.titleTe}
                </p>
              )}
              {activeLightbox.descEn && (
                <p className="text-xs sm:text-sm text-[#552003] mt-2 leading-relaxed">
                  {activeLightbox.descEn}
                </p>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  )
}
