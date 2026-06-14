import { ProjectProps, ImpactMetric, GalleryItem } from "./types";

export const projectsData: ProjectProps[] = [
  {
    id: "project-education",
    title: "Education Support Initiatives",
    shortDesc: "Providing bridge learning, school supplies, and computer literacy to underprivileged classrooms.",
    longDesc: "Under our 'InAmigos Shiksha' track, we serve disadvantaged neighborhoods by establishing custom community study centers, distributing modern learning materials, and delivering hands-on computer workshops. Our programs ensure that children do not drop out and receive continuous quality mentorship.",
    category: "Education",
    impactMetrics: "15k+ Children Educated",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
    iconName: "BookOpen"
  },
  {
    id: "project-environment",
    title: "Environmental Awareness Campaigns",
    shortDesc: "Leading mass tree plantation, waste management updates, and local water sanitization drives.",
    longDesc: "Our Earth First collective organizes weekly tree plantation sessions ('GoGreen'), executes cleanup drives at critical freshwater points, and creates citizen workshops on circular recycling. We integrate local school nodes to spread habits of conscious water consumption and waste segregation.",
    category: "Environment",
    impactMetrics: "50k+ Saplings Planted",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
    iconName: "Leaf"
  },
  {
    id: "project-jeev",
    title: "Project Jeev – Animal Welfare",
    shortDesc: "Feeding thousands of stray animals daily, administering basic first-aid, and managing adoptions.",
    longDesc: "Project Jeev is our dedicated companion animal feeding and rescue chain. Our teams set up water bowls across critical urban hotspots, provide wholesome daily food to stray dogs and cats, coordinate standard veterinary vaccinations, and manage local foster-to-adopt networks.",
    category: "Animal Welfare",
    impactMetrics: "8k+ Strays Nourished",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600",
    iconName: "Heart"
  },
  {
    id: "project-community",
    title: "Community Development Programs",
    shortDesc: "Distributing hygiene toolkits, conducting wellness camps, and equipping low-income clusters.",
    longDesc: "Our neighborhood recovery scheme supports low-income communities with pure drinking water canisters, sanitation toolkits, and critical menstrual hygiene tutorials. Weekly health clinics with general practitioners deliver free health checkups and key nutritional supplements.",
    category: "Community",
    impactMetrics: "20k+ Families Assisted",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600",
    iconName: "Users"
  },
  {
    id: "project-youth",
    title: "Youth Empowerment Activities",
    shortDesc: "Mentoring young minds with digital training, drafting workshops, and resume coaching sessions.",
    longDesc: "To ensure economic independence, our digital workspace seminars equip young students and fresh graduates with computer usage basics, CV-building sessions, professional ethics, and public advocacy classes. We bridge the gap between classroom degrees and impactful careers.",
    category: "Youth Empowerment",
    impactMetrics: "10k+ Careers Guided",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600",
    iconName: "Sparkles"
  }
];

export const impactMetricsData: ImpactMetric[] = [
  {
    id: "metric-volunteers",
    value: "4,500+",
    label: "Active Volunteers",
    description: "Inspirational student advocates and corporate allies taking active ownership in regional hubs.",
    iconName: "Users"
  },
  {
    id: "metric-beneficiaries",
    value: "75,000+",
    label: "Beneficiaries Reached",
    description: "Vulnerable families, street animals, and primary school children whose lives have been enhanced.",
    iconName: "Heart"
  },
  {
    id: "metric-campaigns",
    value: "1,200+",
    label: "Campaigns Conducted",
    description: "Structured public drives including nutrition drives, beach cleanups, book distributions, and more.",
    iconName: "Calendar"
  },
  {
    id: "metric-communities",
    value: "80+",
    label: "Communities Supported",
    description: "Suburban clusters, transit neighborhoods, and school districts actively implementing wellness plans.",
    iconName: "Globe"
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600",
    title: "Happy children celebrating our textbook and food drive",
    category: "Education"
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
    title: "Establishing digital classrooms in low-resource community centers",
    category: "Education"
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
    title: "Weekly 'GoGreen' native tree plantation campaigns",
    category: "Environment"
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&q=80&w=600",
    title: "Beach restoration and plastic pollution workshops",
    category: "Environment"
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600",
    title: "Daily feeding drive for stray animals under Project Jeev",
    category: "Animal Welfare"
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1513360309081-36f5e878fc11?auto=format&fit=crop&q=80&w=600",
    title: "Caring veterinary assistance checkups on companion animals",
    category: "Animal Welfare"
  },
  {
    id: "gal-7",
    url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
    title: "Interactive wellness and digital literacy sessions with younger minds",
    category: "Youth Empowerment"
  },
  {
    id: "gal-8",
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600",
    title: "Career coaching and mentorship session after computer bootcamp",
    category: "Youth Empowerment"
  }
];

export const coreValues = [
  {
    title: "Compassion",
    desc: "Placing core human dignity and empathy at the heart of every single outreach campaign and community intervention.",
  },
  {
    title: "Integrity",
    desc: "Absolute accountability and 100% transparency in channeling public and personal support directly into social programs.",
  },
  {
    title: "Collaboration",
    desc: "Uniting individual minds, volunteers, youth networks, and corporate partnerships to tackle heavy systemic issues.",
  },
  {
    title: "Sustainable Impact",
    desc: "Creating ongoing, self-sufficient cycles of progress rather than temporary short-term relief setups.",
  }
];

export const testimonialData = [
  {
    quote: "Joining InAmigos Foundation changed my perspective on social change. Seeing the direct impact of Project Jeev and coordinating education clusters gave me and other college peers a sense of deep purpose.",
    author: "Rohan Khanna",
    role: "Senior Campus Ambassador, Mumbai",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "Our team partnered with InAmigos for corporate environment campaigns. The organization and volunteer transparency is amazing. We witnessed absolute local cooperation during our tree plantation drives.",
    author: "Priti Desai",
    role: "CSR Lead, TechnoSolutions",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "Under Project Jeev, the stray dogs in our locality receive daily nourishing pet-friendly meals and immediate medical help when needed. The dedication shown by young advocates is truly inspirational.",
    author: "Anshuman Joshi",
    role: "Local Community Representative, Pune",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  }
];
