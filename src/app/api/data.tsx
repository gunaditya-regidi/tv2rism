export interface ServiceCategory {
  id: string;
  title: string;
  icon: string;
  badge: string;
  description: string;
  items: string[];
  longDescription: string;
  techStack: string[];
  features: { title: string; desc: string; icon: string }[];
  caseStudy: { challenge: string; solution: string; result: string };
}

export interface AILabStat {
  value: number;
  suffix: string;
  label: string;
  subtext: string;
}

export interface OTTFeature {
  title: string;
  desc: string;
  icon: string;
}

export interface BrandPillar {
  id: string;
  title: string;
  tagline: string;
  icon: string;
  services: string[];
}

export interface IndustryItem {
  name: string;
  icon: string;
  desc: string;
}

export const servicesData: ServiceCategory[] = [
  {
    id: "ai-solutions",
    title: "Artificial Intelligence",
    icon: "tabler:brain",
    badge: "AI Labs Core",
    description: "Custom enterprise AI, generative models, intelligent chatbots, and automated decision engines.",
    items: [
      "Custom AI Solutions & Agentic Workflows",
      "AI Business Automation & RAG Systems",
      "AI Chatbots & Voice Assistants",
      "Generative AI & LLM Fine-Tuning",
      "Computer Vision & Document OCR",
      "Predictive Analytics & AI Dashboards",
      "Enterprise AI Integration & Consulting"
    ],
    longDescription: "Deploy custom generative AI pipelines and agentic workflows built on top of state-of-the-art Large Language Models. We bridge the gap between complex research and production-grade enterprise software, building RAG architectures that synthesize unstructured corporate knowledge into actionable intelligence.",
    techStack: ["OpenAI API", "LangChain", "LlamaIndex", "VectorDBs (Pinecone/Chroma)", "Hugging Face", "PyTorch"],
    features: [
      { title: "Agentic Workflows", desc: "Autonomous AI agents executing complex multi-step reasoning tasks.", icon: "tabler:cpu" },
      { title: "RAG & Vector Search", desc: "Instantly query corporate documents with semantic search precision.", icon: "tabler:database" },
      { title: "Voice & Text Assistants", desc: "Natural conversational interfaces integrated across web, mobile, and WhatsApp.", icon: "tabler:message-chatbot" }
    ],
    caseStudy: {
      challenge: "Manual indexing and search of 25 years of historical multimedia scripts and tourism transcripts.",
      solution: "Implemented an offline document intelligence pipeline and custom RAG model to auto-tag and retrieve media clips.",
      result: "Reduced research time for content creators by 85% and automated video script outline generation."
    }
  },
  {
    id: "software-dev",
    title: "Software Development",
    icon: "tabler:code",
    badge: "Enterprise Tech",
    description: "Scalable SaaS platforms, ERP, CRM, HRMS, and custom high-performance software engineering.",
    items: [
      "Custom Enterprise Software Development",
      "ERP & CRM System Architecture",
      "HRMS & Payroll Automation",
      "Billing & POS Software Solutions",
      "SaaS Platforms & API Integrations",
      "Desktop & Cross-Platform Applications"
    ],
    longDescription: "Engineered for scale, security, and high throughput. We build custom ERPs, HRMSs, and SaaS engines tailored to your unique operational flows, eliminating legacy bottlenecks and automating day-to-day administrative workloads.",
    techStack: ["Node.js", "Python (Django/FastAPI)", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
    features: [
      { title: "Scalable SaaS Architecture", desc: "Multi-tenant platforms designed to scale seamlessly under heavy workloads.", icon: "tabler:cloud-computing" },
      { title: "Seamless API Integration", desc: "Robust rest/GraphQL APIs linking billing, CRM, and ERP systems.", icon: "tabler:api" },
      { title: "Offline-First Enterprise Sync", desc: "POS and desktop software working smoothly regardless of active connectivity.", icon: "tabler:refresh-off" }
    ],
    caseStudy: {
      challenge: "Disjointed tracking of media projects and event equipment logistics across multiple regional hubs.",
      solution: "Developed a custom integrated resource planner (ERP) with real-time tracking, asset allocation, and billing automation.",
      result: "Zero equipment conflicts and improved invoicing speed by 40% across national operations."
    }
  },
  {
    id: "web-dev",
    title: "Website Development",
    icon: "tabler:world-code",
    badge: "Digital Web",
    description: "High-conversion corporate, government, real estate, tourism, and e-commerce web applications.",
    items: [
      "Corporate & Enterprise Portals",
      "Government & NGO Portals",
      "Tourism & Destination Websites",
      "Real Estate & Property Portals",
      "E-Commerce & Payment Gateways",
      "Cloud Deployment, Security & Maintenance"
    ],
    longDescription: "Crafting beautiful, high-performance web applications that convert visitors into active customers. We specialize in modern headless setups, SEO-optimized content pages, robust e-commerce solutions, and accessible governmental websites.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Strapi CMS"],
    features: [
      { title: "Core Web Vitals Optimized", desc: "Sub-second load times utilizing modern static regeneration and SSR.", icon: "tabler:gauge" },
      { title: "Headless CMS Integration", desc: "Empower non-technical teams to manage copy, media, and blogs independently.", icon: "tabler:edit" },
      { title: "E-Commerce Engines", desc: "Integrated payment gateways, cart management, and customized checkout flows.", icon: "tabler:shopping-cart" }
    ],
    caseStudy: {
      challenge: "Slow loading legacy tourism site with poor layout scaling and low search engine visibility.",
      solution: "Rebuilt the destination discovery site from scratch using Next.js, implementing micro-animations and custom SEO metadata.",
      result: "4.2x speed boost and an immediate 65% increase in organic search traffic within the first month."
    }
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    icon: "tabler:device-mobile",
    badge: "iOS & Android",
    description: "Cross-platform Flutter apps, native iOS/Android applications, and OTT mobile experiences.",
    items: [
      "Native Android & iOS Applications",
      "Flutter & React Native Cross-Platform Apps",
      "OTT Mobile Streaming Apps",
      "Enterprise Mobile Dashboards",
      "App Store Optimization & Deployment"
    ],
    longDescription: "Building fluid mobile applications that sit comfortably on any smartphone. From interactive dashboards to heavy video streaming interfaces, we deliver custom mobile products with offline accessibility, push messaging systems, and high performance.",
    techStack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "App Store Connect"],
    features: [
      { title: "Cross-Platform Codebase", desc: "Deploy to iOS and Android simultaneously without compromising performance.", icon: "tabler:layers-intersect" },
      { title: "Rich Media Streaming", desc: "Hardware-accelerated player systems handling high-bitrate video feeds.", icon: "tabler:player-play" },
      { title: "Native Device Access", desc: "Deep integrations with location data, camera features, and biometrics.", icon: "tabler:settings-automation" }
    ],
    caseStudy: {
      challenge: "Building a stable regional media streaming app capable of performing in low-connectivity areas.",
      solution: "Developed TV2RISM OTT using Flutter, incorporating HLS streaming and clever client-side caching.",
      result: "Reached over 50,000 active app downloads, maintaining stable operation on standard 3G/4G networks."
    }
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    icon: "tabler:chart-histogram",
    badge: "Business Intelligence",
    description: "Power BI dashboards, Python analytics, reporting automation, and predictive decision frameworks.",
    items: [
      "Business Intelligence & Power BI Dashboards",
      "Data Visualization & KPI Reporting",
      "Python Data Science & Machine Learning",
      "Automated Decision Support Systems",
      "Real-time Telemetry & Data Pipelines"
    ],
    longDescription: "Extract deep intelligence from your existing databases. We construct automated data transformation pipelines (ETL) and premium interactive dashboard portals, changing static logs into valuable growth insights.",
    techStack: ["Power BI", "Python (Pandas/Scikit-Learn)", "SQL", "Apache Spark", "Tableau", "Airflow"],
    features: [
      { title: "Interactive BI Dashboards", desc: "Drill down into financial, customer, and equipment metrics instantly.", icon: "tabler:dashboard" },
      { title: "ETL Pipeline Automation", desc: "Daily data extraction and loading cycles requiring zero manual action.", icon: "tabler:arrow-ramp-right" },
      { title: "Predictive Analytics", desc: "Machine learning models forecasting seasonal customer demands.", icon: "tabler:trending-up" }
    ],
    caseStudy: {
      challenge: "Fragmented customer data and viewer telemetry scattered across server files and app logs.",
      solution: "Built a consolidated data pipeline feeding into a unified dashboard, enabling immediate tracking of view time.",
      result: "Unlocked key viewer demographic insights, driving a 30% boost in average audience watch retention."
    }
  },
  {
    id: "media-production",
    title: "Media Production",
    icon: "tabler:video",
    badge: "Digital Media",
    description: "25+ years of high-end corporate films, commercials, drone cinematography, and animations.",
    items: [
      "Corporate & Institutional Films",
      "Commercial Advertisements & Brand Films",
      "Tourism Promotion & Documentaries",
      "Drone Cinematography & Live Streaming",
      "Podcast & YouTube Studio Production",
      "2D & 3D Motion Graphics Animation"
    ],
    longDescription: "Our primary legacy. We deliver cinematic brand storytelling, corporate profiles, and cultural documentaries. By combining 4K drone cinematography with premium post-production workflows, we turn vision into high-impact digital experiences.",
    techStack: ["DaVinci Resolve", "Adobe Premiere Pro", "After Effects", "RED & Arri Gear", "DJI Inspire Drone Kits"],
    features: [
      { title: "Cinematic Storytelling", desc: "Directing and writing that captures emotional narratives.", icon: "tabler:movie" },
      { title: "4K Aerial Cinematography", desc: "Licensed drone flights providing cinematic bird's-eye views.", icon: "tabler:drone" },
      { title: "Dynamic Motion Graphics", desc: "Eye-catching 2D/3D graphics clarifying complex systems.", icon: "tabler:animation" }
    ],
    caseStudy: {
      challenge: "Showcasing regional heritage sites and old temple architectures in a modern, cinematic format.",
      solution: "Produced an immersive multi-part web series incorporating 4K drone videography and custom music scores.",
      result: "Generated over 5 million total impressions on YouTube and established high credibility for local tourism."
    }
  },
  {
    id: "photography",
    title: "Photography",
    icon: "tabler:camera",
    badge: "Visual Assets",
    description: "High-resolution corporate, industrial, product, architectural, and drone aerial photography.",
    items: [
      "Corporate & Industrial Photography",
      "Product & Commercial Shoot Studio",
      "Architecture & Real Estate Aerials",
      "Event & Conference Photography",
      "4K Drone Aerial Survey Photography"
    ],
    longDescription: "Premium photography captures the essence of your business. We produce commercial product showcases, high-end industrial layouts, and aerial surveys to upgrade your marketing copy and branding materials.",
    techStack: ["Sony Professional Lineup", "Profoto Lighting", "Adobe Lightroom Classic", "Photoshop CC"],
    features: [
      { title: "Studio Product Shoots", desc: "Perfect control of lighting to emphasize detail and quality.", icon: "tabler:bulb" },
      { title: "Industrial & Site Layouts", desc: "Documenting industrial processes and structural complexes clean and crisp.", icon: "tabler:building-factory" },
      { title: "Drone Aerial Imagery", desc: "Detailed high-angle property shots and land survey visual documentation.", icon: "tabler:photo" }
    ],
    caseStudy: {
      challenge: "Need for high-resolution marketing assets for regional real estate layouts and resort areas.",
      solution: "Conducted a complete aerial and ground photography campaign highlighting structures and surroundings.",
      result: "Secured high-quality photography catalog used for print campaigns, resulting in 100% reservation rate."
    }
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: "tabler:speakerphone",
    badge: "Growth Engine",
    description: "ROI-driven performance marketing, Meta/Google/YouTube ads, SEO, and social media campaigns.",
    items: [
      "Performance Marketing & Pay-Per-Click Ads",
      "Google, Meta & YouTube Ad Campaigns",
      "Search Engine Optimization (SEO & Local SEO)",
      "Social Media Management & Influencer Ads",
      "Content Strategy & Email Marketing"
    ],
    longDescription: "Transforming online attention into revenue. We plan and manage performance campaigns across Search, Social, and Video, constantly optimizing landing page designs and ad creatives to maximize conversion efficiency.",
    techStack: ["Google Ads Manager", "Meta Ads Manager", "Semrush", "Google Analytics 4", "Hotjar"],
    features: [
      { title: "Data-Driven Ad Targeting", desc: "Pinpoint potential leads based on specific queries and behaviours.", icon: "tabler:target" },
      { title: "Advanced SEO Campaigns", desc: "Climb keyword rankings to acquire organic customers automatically.", icon: "tabler:seo" },
      { title: "Conversion Optimization", desc: "Continuous A/B testing of layout headlines, CTAs, and images.", icon: "tabler:git-compare" }
    ],
    caseStudy: {
      challenge: "High cost-per-lead for a premium tourism and hospitality booking platform.",
      solution: "Refined audience segments and launched retargeting sequences across Meta and Google Search channels.",
      result: "Cut CPL by 45% while doubling total monthly booking transactions."
    }
  },
  {
    id: "branding-creative",
    title: "Branding & UI/UX Design",
    icon: "tabler:palette",
    badge: "Creative Studio",
    description: "Complete visual identity, logo design, brand strategies, UI/UX, and marketing collateral.",
    items: [
      "Brand Identity & Logo Engineering",
      "Corporate Strategy & Style Guides",
      "UI/UX Design for Web & Mobile",
      "Brochures, Catalogs & Packaging",
      "Presentation & Deck Architecture"
    ],
    longDescription: "Creating consistent, modern visual identities that reflect trust. We shape logos, color manuals, typography guidelines, and complete digital layouts designed to offer smooth user flows across all screen sizes.",
    techStack: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Miro"],
    features: [
      { title: "Interactive UI Prototypes", desc: "Test real app screens and workflows inside Figma before coding begins.", icon: "tabler:click" },
      { title: "Brand Identity Frameworks", desc: "Build distinctive logos and visual guidelines representing company values.", icon: "tabler:certificate" },
      { title: "User Journey Alignment", desc: "Carefully structure information layouts to minimize user drop-offs.", icon: "tabler:direction-sign" }
    ],
    caseStudy: {
      challenge: "Inconsistent visual assets across web, apps, and printable corporate documents.",
      solution: "Created a unified design language system and logo guidelines, along with ready-to-use marketing assets.",
      result: "Unified the customer brand identity, drastically speeding up design turnaround time for future campaigns."
    }
  },
  {
    id: "event-tech",
    title: "Event Technology & Management",
    icon: "tabler:microscope",
    badge: "Event Tech",
    description: "End-to-end conference management, LED walls, audio/lighting, and live broadcast engineering.",
    items: [
      "National Conferences & Govt Summits",
      "Corporate Product Launches & Award Nights",
      "LED Walls, AV & Stage Design",
      "Multi-Camera Live Broadcast & Streaming",
      "Technical Crew & Event Videography"
    ],
    longDescription: "Flawless physical events backed by premium hardware and live video engineers. We operate stage displays, coordinate multi-camera live broadcasts, and handle direct satellite and web live feeds for national conferences.",
    techStack: ["vMix Live", "Blackmagic Design Switchers", "LED Wall Controllers", "Shure Audio Systems"],
    features: [
      { title: "Live Streaming & Broadcast", desc: "Ultra-low latency feeds sent directly to YouTube, OTT platforms, or screens.", icon: "tabler:antenna" },
      { title: "LED Wall AV Design", desc: "Stunning high-refresh displays tailored for conferences and launches.", icon: "tabler:aspect-ratio" },
      { title: "Professional AV Crew", desc: "Experienced stage directors, camera operators, and audio coordinators.", icon: "tabler:users-group" }
    ],
    caseStudy: {
      challenge: "Managing live feeds and LED wall content for a prestigious government cultural summit.",
      solution: "Deployed a multi-camera setup connected to central control switchers feeding live streaming servers.",
      result: "Streamed 6 hours of high-quality event coverage without a single frame drop, viewed by 100,000+ people."
    }
  },
  {
    id: "film-making",
    title: "Film Making",
    icon: "tabler:movie",
    badge: "Cinematic Studio",
    description: "End-to-end film production — scripting, cinematography, direction, post-production, VFX, and distribution for feature films, short films, and web series.",
    items: [
      "Feature Film & Short Film Production",
      "Script Writing & Story Development",
      "Professional Cinematography & Direction",
      "Post-Production, VFX & Color Grading",
      "Music Composition & Sound Design",
      "OTT & Theatre Distribution Strategy"
    ],
    longDescription: "From concept to screen, we handle the full cinematic pipeline. Our experienced directors, cinematographers, and post-production artists create compelling narratives — whether regional feature films, web series, or high-end brand films — engineered for OTT platforms and theatrical release.",
    techStack: ["DaVinci Resolve", "Adobe Premiere Pro", "After Effects", "Blackmagic Cinema Cameras", "Dolby Audio"],
    features: [
      { title: "Full Film Production", desc: "Complete crew, equipment, and direction from pre-production to final delivery.", icon: "tabler:camera-movie" },
      { title: "VFX & Post Production", desc: "Stunning visual effects, color grading, and professional audio mixing.", icon: "tabler:sparkles" },
      { title: "OTT & Distribution", desc: "Strategic distribution across TV2RISM OTT, YouTube, and streaming platforms.", icon: "tabler:broadcast" }
    ],
    caseStudy: {
      challenge: "Producing a regional web series with cinematic quality on a tight timeline for OTT release.",
      solution: "Deployed a full production crew with 4K camera rigs, live monitoring, and parallel post-production pipeline.",
      result: "Delivered 18 episodes of Meelo Nenu across 2 seasons, accumulating over 500,000 views on TV2RISM OTT."
    }
  }
];

export const aiLabStats: AILabStat[] = [
  { value: 25, suffix: "+", label: "Years Credibility", subtext: "Legacy media & tech expertise" },
  { value: 150, suffix: "+", label: "Enterprise Projects", subtext: "Delivered across AI, Tech & Media" },
  { value: 50, suffix: "+", label: "Companies Served", subtext: "Public, Private & NGO's" }
];

export const ottFeatures: OTTFeature[] = [
  { title: "High-Bitrate Video Streaming", desc: "Adaptive HLS streaming optimized across all network speeds.", icon: "tabler:player-play" },
  { title: "Multi-Device Ecosystem", desc: "Seamless watch continuity on Web, Android, iOS, and Smart TVs.", icon: "tabler:devices" },
  { title: "AI Recommendation Engine", desc: "Personalized content discovery powered by Digital Videos AI Labs.", icon: "tabler:sparkles" },
  { title: "Live Event Broadcasts", desc: "Real-time streaming for cultural summits, temple rituals, and events.", icon: "tabler:broadcast" },
  { title: "Creator Dashboard & Analytics", desc: "Comprehensive view metrics, watch-time data, and audience insights.", icon: "tabler:chart-donut" },
  { title: "Educational & Cultural Hub", desc: "Dedicated channels for documentaries, regional history, and learning.", icon: "tabler:school" }
];

export const brandPillars: BrandPillar[] = [
  {
    id: "ai-labs",
    title: "Digital Videos AI Labs",
    tagline: "AI, Machine Learning & Enterprise Tech Hub",
    icon: "tabler:cpu",
    services: ["Custom AI & RAG", "Software & SaaS", "Data Analytics", "Enterprise Automation"]
  },
  {
    id: "digital-media",
    title: "Digital Media",
    tagline: "High-Impact Visual Storytelling & Production",
    icon: "tabler:video-plus",
    services: ["Corporate Films", "Commercial Ads", "2D/3D Animation", "Drone Cinematography"]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Performance Growth & Brand Amplification",
    icon: "tabler:chart-arrows-vertical",
    services: ["Performance Marketing", "SEO & Local SEO", "Meta/Google Ads", "Brand Strategy"]
  },
  {
    id: "event-tech",
    title: "Event Technology",
    tagline: "National Conference & AV Production Engineering",
    icon: "tabler:antenna-bars-5",
    services: ["LED Wall Displays", "Live Broadcasts", "Conference Production", "AV Engineering"]
  },
  {
    id: "products",
    title: "Products & Flagships",
    tagline: "TV2RISM OTT Platform & SaaS Tools",
    icon: "tabler:device-tv",
    services: ["TV2RISM OTT Platform", "AI Chatbot Assistants", "SaaS Enterprise Tools", "Media Hubs"]
  }
];

export const industriesData: IndustryItem[] = [
  { name: "Healthcare & Pharma", icon: "tabler:heartbeat", desc: "Medical tech, hospital websites, and health awareness media." },
  { name: "Defence & Government", icon: "tabler:shield-check", desc: "Government portals, conference tech, and security media." },
  { name: "Tourism & Heritage", icon: "tabler:map-pin", desc: "Destination branding, temple promotion, and OTT travel series." },
  { name: "Agriculture & Rural", icon: "tabler:plant", desc: "Agri-tech communications and rural story documentaries." },
  { name: "Education & Academics", icon: "tabler:school", desc: "University portals, e-learning production, and AI labs." },
  { name: "Real Estate & Construction", icon: "tabler:building-skyscraper", desc: "Drone survey photography, property portals, and brand films." },
  { name: "Manufacturing & Industrial", icon: "tabler:building-factory-2", desc: "ERP software, industrial films, and corporate photography." },
  { name: "Retail & E-Commerce", icon: "tabler:shopping-cart", desc: "Custom online stores, POS software, and performance marketing." }
];

export const portfolioData = [
  { number: "50+", title: "Temples Promoted" },
  { number: "100+", title: "Local Destinations Covered" },
  { number: "100+", title: "Uncovered Stories of Great People" }
];

export const contactInfo = [
  {
    icon: "tabler:phone",
    label: "Phone",
    value: "+91 9848418582",
    href: "tel:+919848418582"
  },
  {
    icon: "tabler:mail",
    label: "Email",
    value: "digitalvideos.manibhushan@gmail.com",
    href: "mailto:digitalvideos.manibhushan@gmail.com"
  }
];

export const footerlabels = [
  { label: "AI Solutions", herf: "/services/ai-solutions" },
  { label: "Software & Web", herf: "/services/software-dev" },
  { label: "Media & Films", herf: "/services/media-production" },
  { label: "TV2RISM OTT", herf: "/ott" }
];

// Legacy stubs â€” kept for backward compatibility with unused components
export const timelineData: { icon: string; title: string; text: string; desc: string }[] = []
export const upgradeData: { icon: string; title: string; desc: string }[] = []

// 100% PRESERVED YOUTUBE WEB SERIES AND EPISODES DATABASE
export interface Episode {
  title: string;
  videoId: string;
}

export interface WebSeriesItem {
  id: number;
  title: string;
  description: string;
  genre: string[];
  year: string;
  featured: boolean;
  episodes: Episode[];
}

export const webSeries: WebSeriesItem[] = [
  {
    id: 0,
    title: 'DIGITAL VIDEOS, TV2RISM, VTTF - Official Showcase',
    description: 'The definitive showcase of TV2RISM AI & Digital Videos: Your single stop for branding, tourism promotion, cinematic drone filmmaking, and regional cultural storytelling.',
    genre: ['Tourism', 'Originals', 'Branding', 'Cinematography'],
    year: '2024-2027',
    featured: true,
    episodes: [
      { title: 'Official Digital Videos Showcase', videoId: 'Dqzejzxim9I' }
    ]
  },
  {
    id: 1,
    title: 'AI Powered Songs',
    description: 'Cutting-edge AI-generated devotional and cultural songs powered by Digital Videos AI Labs. A groundbreaking fusion of artificial intelligence and the timeless richness of Telugu tradition.',
    genre: ['AI Songs', 'Music', 'Cultural'],
    year: '2023',
    featured: true,
    episodes: [
      { title: 'Chandanotsavam', videoId: 'fcLSGkrGAgg' },
      { title: 'Jeeva Vaividyam', videoId: '2VB5JE8Io3M' },
      { title: 'Meelo Nenu Anthem', videoId: 'RdyIOBxy4LQ' },
      { title: 'Sannidhanam Anthem', videoId: 'DCD8yX0cXFQ' },
      { title: 'Namo Vasavi', videoId: 'QD3z5FJvNlo' },
      { title: 'Modakondamma Jathara', videoId: 'szffYtOWjHs' },
      { title: 'VVIP Anthem', videoId: 'CzVHVOzGLzE' },
      { title: 'Samajam Kosam Anthem', videoId: 'fP_clv_XVgw' }
    ]
  },
  {
    id: 2,
    title: 'Meelo Nenu - Season 1',
    description: 'An inspiring talk show where everyday Telugu people share their extraordinary journeys of resilience, ambition, and hope. A groundbreaking regional series capturing the true spirit of Andhra.',
    genre: ['Web Series', 'Talk Show', 'Drama'],
    year: '2022',
    featured: true,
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
    id: 3,
    title: 'Meelo Nenu - Season 2',
    description: 'The acclaimed talk show returns with Season 2 â€” featuring even more inspiring stories, deeper conversations, and compelling voices from the heart of Telugu society.',
    genre: ['Web Series', 'Talk Show', 'Drama'],
    year: '2023',
    featured: false,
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
    id: 4,
    title: 'Samajam Kosam - Season 1',
    description: 'A powerful social awareness series shining a light on community struggles, civic responsibility, and the everyday heroes driving positive change in Telugu society.',
    genre: ['Web Series', 'Drama', 'Social'],
    year: '2022',
    featured: false,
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
    id: 5,
    title: 'Samajam Kosam - Season 2',
    description: 'The social awareness series continues with powerful new stories and episodes exploring the evolving landscape of communities and the change-makers within them.',
    genre: ['Web Series', 'Drama', 'Social'],
    year: '2023',
    featured: false,
    episodes: [
      { title: 'Episode 1', videoId: 'W835AAb2Gzk' }
    ]
  },
  {
    id: 6,
    title: 'Sannidhanam - Season 1',
    description: 'A divine spiritual journey through sacred temples, ancient rituals, and timeless traditions â€” bringing the rich cultural and devotional heritage of Andhra Pradesh to life on screen.',
    genre: ['Devotional', 'Cultural', 'Spiritual'],
    year: '2023',
    featured: true,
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
    id: 7,
    title: 'Mana Town Lo - Season 1',
    description: 'A lighthearted and hilarious comedy series capturing the wonderfully quirky characters, absurd situations, and heartwarming daily life of a vibrant Telugu town.',
    genre: ['Web Series', 'Comedy'],
    year: '2023',
    featured: true,
    episodes: [
      { title: 'Episode 2', videoId: '9dJrDKKpqWg' },
      { title: 'Episode 3', videoId: '_zvSJzyYKcI' },
      { title: 'Episode 4', videoId: 'oVVcQMB8GMI' },
      { title: 'Episode 5', videoId: 'cofUnx95vrg' },
      { title: 'Episode 6', videoId: '4hoZ_nkr8Ao' }
    ]
  },
  {
    id: 8,
    title: 'Vedika - Season 1',
    description: 'A compelling drama series exploring the lives, struggles, and strengths of women in contemporary Telugu society â€” told with unflinching authenticity and emotional depth.',
    genre: ['Web Series', 'Drama'],
    year: '2022',
    featured: true,
    episodes: [
      { title: 'Episode 1', videoId: '9PgyfKaHdS4' },
      { title: 'Episode 2', videoId: 'mhMuGIikxok' },
      { title: 'Episode 3', videoId: '-EJUhu8RRbU' },
      { title: 'Episode 4', videoId: 'FwL1hVTKmCs' },
      { title: 'Episode 5', videoId: 'blKEmHX-FwY' },
      { title: 'Episode 6', videoId: 'CjpbgCZG5DI' },
      { title: 'Episode 7', videoId: 'CjpbgCZG5DI' },
      { title: 'Episode 8', videoId: 'RWCpB_bdHXI' }
    ]
  },
  {
    id: 9,
    title: 'Siri Siri Muvva - Season 1',
    description: 'A heartwarming and charming romance series following the beautiful, bittersweet journey of young love blossoming in the backdrop of modern Andhra Pradesh.',
    genre: ['Web Series', 'Drama', 'Romance'],
    year: '2022',
    featured: false,
    episodes: [
      { title: 'Episode 1', videoId: 'BQjBKMjkv1M' },
      { title: 'Episode 2', videoId: 'is5GIwCYVeg' },
      { title: 'Episode 3', videoId: 'tSP4T2EFnkA' },
      { title: 'Episode 4', videoId: 'XoempNOtP1Q' }
    ]
  },
  {
    id: 10,
    title: 'Idhi Na Katha - Season 1',
    description: 'Gripping real-life stories told with raw authenticity and emotional honesty â€” celebrating the incredible resilience, courage, and spirit of ordinary Telugu people.',
    genre: ['Web Series', 'Drama'],
    year: '2023',
    featured: false,
    episodes: [
      { title: 'Episode 1', videoId: 'HIcmHjfOYAo' },
      { title: 'Episode 2', videoId: 'LzspoZAN6Yg' },
      { title: 'Episode 3', videoId: 'qa3mUllMEs0' },
      { title: 'Episode 4', videoId: '-ezonqityJI' }
    ]
  },
  {
    id: 11,
    title: 'VVIP - Season 1',
    description: 'A sharp, witty satirical comedy series that takes a hilarious and incisive look at the culture of privilege, power, and the absurdities of social hierarchy.',
    genre: ['Web Series', 'Comedy'],
    year: '2023',
    featured: false,
    episodes: [
      { title: 'Episode 1', videoId: 'c-WPhKsikkU' }
    ]
  },
  {
    id: 12,
    title: 'Andham Hindolam',
    description: 'A soul-stirring musical celebration of the timeless beauty and elegance of Telugu cultural traditions, classical arts, and the harmonious spirit of a rich heritage.',
    genre: ['Music', 'Cultural'],
    year: '2023',
    featured: false,
    episodes: [
      { title: 'Episode 1', videoId: 'NMrqMKxIMdA' }
    ]
  }
];
