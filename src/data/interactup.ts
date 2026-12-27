/**
 * Verified content sourced strictly from https://www.interactup.in/
 * Zero invented statistics, partnerships, achievements, or programmes.
 */

export const BRAND = {
  name: 'InteractUp',
  upperName: 'INTERACTUP',
  conceptLabel: 'INTERACTUP NEXUS',
  logoUrl: 'https://interactup.in/assets/images/logo.png',
  badgeUrl: 'https://interactup.in/assets/images/badge.png',
  heroHeadline: "You don't have to be great to start, but you have to start to be great.",
  impactHeadline: 'Where nervous talkers become national leaders.',
  preloaderTagline: 'Accelerating Potential',
  immersionTagline: 'Where academic theory meets real-world execution.',
  mission:
    'InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle transactional networking, and build a peer-led sanctuary where college students, young MBAs, and aspiring professionals discover the power of their voice.',
  overview:
    'A 100% free global public speaking & leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.',
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappDirect: 'https://wa.me/918383848516',
  phoneDisplay: '+91 83838 48516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  copyright: '© 2026 InteractUp Community. All rights reserved. Created for students and builders.',
};

export interface VerifiedMetric {
  value: string;
  label: string;
  detail: string;
  accent: 'violet' | 'blue' | 'orange';
}

export const IMPACT_METRICS: VerifiedMetric[] = [
  {
    value: '6,000+',
    label: 'Active Student Members',
    detail: 'Across 45+ premier institutions',
    accent: 'violet',
  },
  {
    value: '45+',
    label: 'Campus Chapters & Reach',
    detail: 'Pan-India multidisciplinary network',
    accent: 'blue',
  },
  {
    value: '120+',
    label: 'National Showcases',
    detail: 'Debates, casing & speaking rounds',
    accent: 'orange',
  },
  {
    value: '15,000+',
    label: 'Peer Connections',
    detail: 'Non-transactional fellowship',
    accent: 'blue',
  },
  {
    value: '98%',
    label: 'Anxiety Reduction',
    detail: 'Reported within first 3 speaking cohorts',
    accent: 'violet',
  },
];

export interface WorkPromise {
  id: string;
  audience: string;
  title: string;
  highlights: string[];
  accent: 'violet' | 'blue' | 'orange';
}

export const WORK_PROMISES: WorkPromise[] = [
  {
    id: 'students',
    audience: 'For Students',
    title: 'Leadership, Careers & Real Execution',
    highlights: [
      'Leadership & future-ready skills',
      'CV building & interview preparation',
      'Live projects, internships & freelancing',
      'Volunteering & curated AI updates',
    ],
    accent: 'violet',
  },
  {
    id: 'professionals',
    audience: 'For Working Professionals',
    title: 'Domain Circles, Wealth & Meetups',
    highlights: [
      'Online & offline networking meetups',
      'Engineering, Medical, Law, Management, Finance & Tech circles',
      'Saving & Investment Community',
      'Project & freelancing opportunities',
    ],
    accent: 'blue',
  },
  {
    id: 'startups',
    audience: 'For Startups & Builders',
    title: 'Funding, Summits & Global Testing Ground',
    highlights: [
      'Funding opportunities & pitching battles',
      'Startup summits & weekly check-ins',
      'MVP testing & co-founder matchmaking',
      'International idea testing ground',
    ],
    accent: 'orange',
  },
];

export interface Competition {
  id: string;
  title: string;
  badge: string;
  category: 'Competition' | 'Hackathon' | 'Debate' | 'Finance' | 'Workshop';
  description: string;
  highlight?: string;
  url: string;
  cta: string;
}

export const COMPETITIONS: Competition[] = [
  {
    id: 'be-a-co-founder',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    badge: 'Active Competition',
    category: 'Competition',
    description:
      'Entrepreneurship competition offering an investment opportunity of up to ₹1,00,000 subject to evaluation and mutually agreed terms.',
    highlight: 'Up to ₹1,00,000 investment opportunity',
    url: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
    cta: 'Apply on Unstop',
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    badge: 'Active Competition',
    category: 'Hackathon',
    description:
      "Multi-round project-based competition to redesign, develop, and deploy InteractUp's website with internship opportunities for standout builders.",
    highlight: '₹50,000 prize pool + ₹50,000 bonus',
    url: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
    cta: 'View Hackathon',
  },
  {
    id: 'great-debate',
    title: 'The Great Debate: Delimitation and The Future of Political Representation',
    badge: 'Active Competition',
    category: 'Debate',
    description:
      'National-level debate examining delimitation and the future of political representation across India.',
    highlight: 'National Debate Track',
    url: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
    cta: 'Register on Unstop',
  },
  {
    id: 'valuation-vanguard',
    title: 'Valuation Vanguard 2026',
    badge: 'Active Competition',
    category: 'Finance',
    description:
      'Live mentorship on financial modelling and valuation from basics to advanced, paired with a research report challenge.',
    highlight: 'Free Live Mentorship',
    url: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
    cta: 'Join Challenge',
  },
  {
    id: 'impromptu-debates',
    title: 'Impromptu Debates & Stage Presence',
    badge: 'Active Competition',
    category: 'Debate',
    description:
      '2-minute surprise topic challenge designed to build composure, clarity, and instant structured thinking.',
    url: BRAND.whatsappCommunity,
    cta: 'Join via WhatsApp',
  },
  {
    id: 'connect-circle-mixer',
    title: 'Connect Circle Wellness Mixer',
    badge: 'Live Workshop',
    category: 'Workshop',
    description:
      'Curated peer wellness and bonding session bringing together small circles of 10–12 members.',
    url: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    cta: 'Register Interest',
  },
  {
    id: 'casing-challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    badge: 'Ongoing Challenge',
    category: 'Competition',
    description:
      'Solve business and social problems collaboratively in teams of 3.',
    url: BRAND.whatsappCommunity,
    cta: 'Participate',
  },
];

export type EcosystemCategory =
  | 'All'
  | 'Soft Skills & Stage'
  | 'Hard Skills & Careers'
  | 'Execution & Startups'
  | 'Wellness & Global';

export interface Ecosystem {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<EcosystemCategory, 'All'>;
  description: string;
  access: string;
  link?: string;
}

export const ECOSYSTEMS: Ecosystem[] = [
  {
    id: 'core-student',
    name: 'Core Student Community',
    tagline: 'Mock Interviews & Contests',
    category: 'Soft Skills & Stage',
    description: 'Pan-India student hub for mock interviews, debates, case challenges, and peer leadership.',
    access: '100% Free',
    link: BRAND.whatsappCommunity,
  },
  {
    id: 'professionals',
    name: 'InteractUp Professionals',
    tagline: 'Networking & Career Moves',
    category: 'Hard Skills & Careers',
    description: 'City meetups and corporate referral circles spanning Engineering, Medical, Law, Management, Finance & Tech.',
    access: 'Application Form',
    link: 'https://forms.gle/VrsZXdP883nYTSEh6',
  },
  {
    id: 'fluency-sessions',
    name: 'Fluency & Weekend Sessions',
    tagline: 'Soft & Interpersonal Skills',
    category: 'Soft Skills & Stage',
    description: 'Weekly speaking and interpersonal practice sessions, plus Mrs. Shweta Shukla’s small-group fluency coaching (capped at 4 people).',
    access: '100% Free Weekend / Coaching Slot',
    link: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    tagline: 'Valuations, AI & Strategy',
    category: 'Hard Skills & Careers',
    description: 'Invite-only peer intellectual hub where 6–7 student builders study AI workflows, policy & law, healthcare/tech systems, strategy, and valuation, teaching each other in 10 minutes.',
    access: 'Invite-Only',
    link: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    tagline: 'Audits, Research & Corporate',
    category: 'Execution & Startups',
    description: 'Real-world field execution including Mystery Audits, Fixed Asset Audits, Stock Audits, and market research across 45+ cities.',
    access: 'Pan-India Cohorts',
  },
  {
    id: 'inspire-talk',
    name: 'InspireTalk (Leadership)',
    tagline: 'Leaders & Founders',
    category: 'Soft Skills & Stage',
    description: 'Fireside conversations and leadership dialogues with industry leaders, VPs, and founders.',
    access: 'Community Access',
    link: BRAND.whatsappCommunity,
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    tagline: 'Stage Acting & Expression',
    category: 'Soft Skills & Stage',
    description: 'Weirdo Theatre Collective dedicated to expressive stage acting, presence, and creative confidence.',
    access: 'Open Registration',
    link: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Personal Branding',
    tagline: 'Profile & Audience Growth',
    category: 'Hard Skills & Careers',
    description: 'Structured guidance and lifetime access to accelerate professional reach and build a genuine network.',
    access: 'Paid Lifetime Access',
    link: 'https://lnkd.in/dD9iUi76',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    tagline: 'Build & Test New Ideas',
    category: 'Execution & Startups',
    description: 'Builder syndicate for co-founder matching, pitch decks, and collaborative venture testing.',
    access: 'Partner Form',
    link: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    tagline: 'Funding Expos & Summits',
    category: 'Execution & Startups',
    description: 'Builders launchpad featuring weekly peer check-ins focused on MVP testing, co-founder matchmaking, and venture pitching.',
    access: 'Open Application',
    link: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    tagline: 'Friendships & Wellbeing',
    category: 'Wellness & Global',
    description: 'Curated wellness and fellowship circles of 10–12 peers designed for non-transactional friendships and mental wellbeing.',
    access: 'Registration Form',
    link: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    tagline: 'Schools & Community Care',
    category: 'Wellness & Global',
    description: 'Community-driven social care and outreach extending InteractUp’s mission beyond college campuses.',
    access: 'Volunteer Track',
    link: BRAND.whatsappCommunity,
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    tagline: 'Global Delegates & Summits',
    category: 'Wellness & Global',
    description: 'Monthly international youth conferences and cross-border delegate exchange platforms.',
    access: 'Global Delegates',
    link: BRAND.whatsappCommunity,
  },
];

export interface LiveProjectTrack {
  id: string;
  title: string;
  status: string;
  team: string;
  summary: string;
}

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    status: 'Past Live Project',
    team: 'Pan-India Multidisciplinary Cohort',
    summary: 'Customer experience evaluations, branch service-quality checks, and compliance reporting.',
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    status: 'Past Live Project',
    team: 'Pan-India Audit & Operations Taskforce',
    summary: 'Physical asset verification, tagging, and serial reconciliation across offices, clinics, and retail.',
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    status: 'Past Live Project',
    team: 'Trained Pan-India Field Audit Teams',
    summary: 'Physical inventory counting, SKU-level reconciliation, expiry/damage checks, and warehouse verification.',
  },
  {
    id: 'market-research',
    title: 'Pan-India Market & Youth Research',
    status: 'Pan-India Live Project Track',
    team: '45+ Campus Research Network',
    summary: 'Primary field surveys, retail shelf-checks, competitor benchmarking, and Gen-Z consumer insights across Tier-1, Tier-2 & Tier-3 cities.',
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    status: 'Pan-India Live Project Track',
    team: 'National Corporate & Skill Teams',
    summary: 'Campus ambassador sprints, product sampling, and interactive workshops across 6,000+ members.',
  },
  {
    id: 'corporate-competitions',
    title: 'Corporate Collaborations & Competitions',
    status: 'Pan-India Live Project Track',
    team: 'Turnkey Competition Operations',
    summary: 'Managed corporate case challenges, pitch battles, and talent scouting contests.',
  },
];

export const PAN_INDIA_HUBS = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'];

export const CAMPUS_BENEFITS = [
  {
    number: '01',
    title: 'Campus Competitions',
    tag: 'Skill & Leadership',
    description: 'Co-hosted debate tournaments, case challenges, and stage presence contests.',
  },
  {
    number: '02',
    title: 'Research & Development (R&D) Integration',
    tag: 'Campus R&D',
    description: 'Collaborative primary research, field studies, and student-led analytical sprints.',
  },
  {
    number: '03',
    title: 'Campus Live Projects',
    tag: 'Campus Impact',
    description: 'Real-world audit, operations, and market research exposure for student cohorts.',
  },
  {
    number: '04',
    title: 'Campus Internships',
    tag: 'Career Pathways',
    description: 'Structured remote and project-based internship pathways across disciplines.',
  },
  {
    number: '05',
    title: 'International Delegation Exposure',
    tag: 'Global Delegates',
    description: 'Access to monthly global youth conferences and cross-border delegate meets.',
  },
  {
    number: '06',
    title: 'Campus Immersion Programs',
    tag: 'Flagship Immersions',
    description: 'Multi-day experiential learning tracks in New Delhi combining live market challenges and strategic mind games.',
  },
  {
    number: '07',
    title: 'Many Other Evolving Benefits',
    tag: 'Partner Colleges',
    description: 'Custom institutional benefits disclosed directly to partner colleges and faculty coordinators.',
  },
];

export const REGISTRATION_PORTAL = [
  {
    title: 'InteractUp WhatsApp Official',
    description: 'Core community hub for daily discussions, speaking sessions, and announcements.',
    cta: 'Join Community',
    url: BRAND.whatsappCommunity,
  },
  {
    title: 'Connect Circle Registration',
    description: 'Curated wellness and fellowship circles of 10–12 peers.',
    cta: 'Apply Now',
    url: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  },
  {
    title: 'Certified Fluency Coaching',
    description: "Mrs. Shweta Shukla's weekly 4-person small-group fluency coaching.",
    cta: 'Book Slot',
    url: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    title: 'LinkedIn Personal Branding',
    description: 'Paid lifetime access to accelerate reach and network selflessly.',
    cta: 'Explore Access',
    url: 'https://lnkd.in/dD9iUi76',
  },
  {
    title: 'Mind Nutrients Peer Network',
    description: 'Invite-only weekly learning circles covering AI, policy, strategy & valuation.',
    cta: 'Request Invite',
    url: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    title: 'Blueprint Syndicate Partners',
    description: 'Co-founder matching, pitch deck review, and venture building syndicate.',
    cta: 'Submit Pitch',
    url: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  },
  {
    title: 'Weirdo Theatre Collective',
    description: 'Stage acting, vocal projection, and expressive storytelling community.',
    cta: 'Join Collective',
    url: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  },
  {
    title: 'Professionals Network (City Meetups)',
    description: 'Offline networking mixers for working professionals across Indian cities.',
    cta: 'Register City',
    url: 'https://forms.gle/VrsZXdP883nYTSEh6',
  },
  {
    title: 'Professionals Network (Corporate & Referrals)',
    description: 'Cross-domain corporate circles, mentorship, and career referrals.',
    cta: 'Apply Now',
    url: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
  },
];

export interface CommitteeMember {
  name: string;
  role: string;
  tagline: string;
  image?: string;
}

export const CORE_COMMITTEE: CommitteeMember[] = [
  {
    name: 'Megha',
    role: 'President',
    tagline: 'Energetic | People-oriented | Cultivated mind',
    image: 'https://interactup.in/assets/images/committee/megha.png',
  },
  {
    name: 'Nayna',
    role: 'General Secretary',
    tagline: 'Stoic | Levelheaded optimistic voice | Resolute leader',
    image: 'https://interactup.in/assets/images/committee/nayna.png',
  },
  {
    name: 'Kritika',
    role: "Founder's Office",
    tagline: 'Smart and Responsible',
  },
  {
    name: 'Farahan',
    role: 'Core Member',
    tagline: 'Curious Initiator | Vocal Visionary',
    image: 'https://interactup.in/assets/images/committee/farahan.png',
  },
  {
    name: 'Nishita',
    role: 'Core Member',
    tagline: 'Driven Dreamer | Articulate Organizer',
    image: 'https://interactup.in/assets/images/committee/nishita.png',
  },
  {
    name: 'Indhuja',
    role: 'Core Member',
    tagline: 'Dynamic Explorer | Tech Catalyst',
    image: 'https://interactup.in/assets/images/committee/indhuja.png',
  },
  {
    name: 'Deven',
    role: 'Core Member',
    tagline: 'Resourceful Strategist | Inspiring Collaborator',
    image: 'https://interactup.in/assets/images/committee/deven.png',
  },
  {
    name: 'Sai',
    role: 'Core Member',
    tagline: 'Meticulous Planner | Operational Anchor',
    image: 'https://interactup.in/assets/images/committee/sai.png',
  },
  {
    name: 'Ananya',
    role: 'Core Member',
    tagline: 'Eloquent Communicator | Community Builder',
    image: 'https://interactup.in/assets/images/committee/ananya.png',
  },
  {
    name: 'Somyaditya',
    role: 'Core Member',
    tagline: 'Proactive Networker | Growth Catalyst',
    image: 'https://interactup.in/assets/images/committee/somyaditya.png',
  },
  {
    name: 'Vedika',
    role: 'Core Member',
    tagline: 'Empathetic Mentor | Creative Thinker',
    image: 'https://interactup.in/assets/images/committee/vedika.png',
  },
  {
    name: 'Ankur',
    role: 'Core Member',
    tagline: 'Dedicated Student Leader | Empowering Peers',
  },
  {
    name: 'Tauheed',
    role: 'Core Member',
    tagline: 'Active Contributor | Youth Engagement Catalyst',
  },
  {
    name: 'Dhruv',
    role: 'Core Member',
    tagline: 'Strategic Thinker | Initiative Driver',
  },
  {
    name: 'Shreenithi Shanmuganathan',
    role: 'Core Member',
    tagline: 'New Energy',
  },
  {
    name: 'Nikhil',
    role: 'Core Member',
    tagline: 'Energetic | People-oriented | Cultivated mind',
  },
];

export const COMMITTEE_PRIVILEGES = [
  {
    title: 'Official Executive Offer Letter',
    tag: 'Onboarding Credential',
    description: 'Formal executive onboarding credential issued to National Core Committee volunteers.',
  },
  {
    title: 'Certificate of Tenure Completion',
    tag: 'End of Tenure',
    description: 'Verifiable tenure completion credential carrying an individual verification code.',
  },
  {
    title: 'Letter of Recommendation (LOR)',
    tag: "Founder's Office",
    description: 'Signed by Founders & Board in recognition of sustained execution and leadership.',
  },
  {
    title: 'InteractUp Executive Alum Guild',
    tag: 'Lifetime VIP Access',
    description: 'Continued executive alumni community access beyond active committee tenure.',
  },
  {
    title: 'Board Share & 20-Year Profit Endowment',
    tag: 'Sovereign Board Fund',
    description:
      'Annual financial distributions for 20 years post-tenure from the Special Board Fund based on contribution, position, tenure, appreciation/negative points, and zero-infraction standing.',
  },
  {
    title: 'Community Fund',
    tag: 'Annual Contribution Pool',
    description: 'Distributed at the end of tenure in proportion to verified contribution.',
  },
  {
    title: 'Many More Sovereign Privileges',
    tag: 'Milestone Unlocks',
    description: 'Additional leadership privileges unlocked as milestones are completed.',
  },
];

export const GOODWILL_PILLARS = [
  {
    title: 'Fearless Impromptu Expression',
    description: 'Regular low-judgment speaking rounds that turn hesitation into articulate confidence.',
  },
  {
    title: 'Non-Transactional Fellowship',
    description: 'Genuine peer relationships built on shared growth rather than shallow networking.',
  },
  {
    title: 'Placement & Corporate Edge',
    description: 'Live audits, casing, mock interviews, and executive communication skills that transfer directly to industry.',
  },
  {
    title: 'Mental Wellness & Sanctuary',
    description: 'Connect Circles and supportive peer cohorts that prioritize emotional wellbeing alongside ambition.',
  },
];

export const LANDMARK_MILESTONES = [
  {
    title: 'National Inter-College Impromptu Debate Championship',
    metric: '1,200+ delegates across 35 campuses',
  },
  {
    title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
    metric: 'Sponsored 100% free speech coaching & fluency cohorts for 850+ small-town students',
  },
  {
    title: 'Corporate Leaders Fireside & Casing Conclave',
    metric: 'Partnered with industry directors and McKinsey/BCG alumni',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Arjun S.',
    role: 'MBA Student, Class of 2026',
    source: 'Featured on InteractUp Impact & Brand',
  },
  {
    name: 'Rhea K.',
    role: 'Undergraduate Leader, Delhi Chapter',
    source: 'Featured on InteractUp Impact & Brand',
  },
  {
    name: 'Tanvi M.',
    role: 'Core Committee Member',
    source: 'Featured on InteractUp Impact & Brand',
  },
];

export const ANNOUNCEMENTS = [
  {
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    tag: 'Active Slots • May 2026',
    description: '2 remaining slot allocations; batch sizes capped at 4 people for focused coaching.',
    cta: 'Book Slot Allocation',
    url: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    tag: 'Community Update • May 2026',
    description: 'Offline Bangalore Chapter mixer bringing together community members.',
    cta: 'Request Invite',
    url: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  },
  {
    title: 'InteractUp Crosses 5,000 Confident Builders',
    tag: 'Global Achievement • May 2026',
    description:
      'Reported milestone marking 5,000 active members, 400+ business casing outlines solved, and 300+ students helped conquer stage anxiety.',
    cta: 'View Impact',
    url: '/community#impact',
  },
];

export const FAQS = [
  {
    q: 'How can I practice public speaking online for free with InteractUp?',
    a: 'You can start immediately with the 30-Second Speaker Booth, join free weekend Fluency Batches, participate in Turncoat debates and extempore rounds, or connect through InteractUp International — all accessible via our official WhatsApp community.',
  },
  {
    q: 'Who is eligible to join InteractUp?',
    a: 'InteractUp welcomes students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and startup founders globally.',
  },
  {
    q: 'How does InteractUp help overcome stage anxiety?',
    a: 'Through peer-led Connect Circles and progressive live speaking formats including JAM (Just-A-Minute), debates, mock presses, and storytelling rounds — helping members build confidence without harsh judgment.',
  },
  {
    q: 'How can universities or companies collaborate with InteractUp?',
    a: 'Institutions can partner for campus chapters, competitions, R&D integration, internships, and the New Delhi University Immersion Program. Companies can collaborate on Mystery Audits, Fixed Asset Audits, Stock Audits, market research, and managed competitions via WhatsApp (+91 83838 48516).',
  },
];

export const SPEAKER_PROMPTS = [
  'Should college exams focus more on real-world projects than written memory?',
  'Is AI making human public speaking more valuable or less valuable?',
  'What is one habit students should drop before entering the corporate world?',
  'Does networking mean knowing more people, or building deeper trust with a few?',
  'Should every university mandate one semester of field execution?',
  'Convince a skeptical founder to hire a fresher with zero prior experience.',
];

export const STREAK_LADDER = [
  { id: 'bronze-2', label: 'Bronze 2', tier: 'Bronze', winsRequired: 1 },
  { id: 'bronze-1', label: 'Bronze 1', tier: 'Bronze', winsRequired: 2 },
  { id: 'silver-2', label: 'Silver 2', tier: 'Silver', winsRequired: 3 },
  { id: 'silver-1', label: 'Silver 1', tier: 'Silver', winsRequired: 4 },
  { id: 'gold-2', label: 'Gold 2', tier: 'Gold', winsRequired: 5 },
  { id: 'gold-1', label: 'Gold 1 (Max)', tier: 'Gold', winsRequired: 6 },
];

export function buildWhatsAppLink(message: string): string {
  return `${BRAND.whatsappDirect}?text=${encodeURIComponent(message)}`;
}
