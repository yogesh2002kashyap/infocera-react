export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Stats', href: '#stats' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Clients', href: '#testimonials' },
]

export const SERVICES = [
  {
    icon: (
      `<svg viewBox="0 0 48 48"><path d="M8 12h32v24H8z" stroke="currentColor" strokeWidth="2" fill="none" rx="3"/><path d="M8 18h32M14 24l6 6 14-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>`
    ),
    title: 'Web Development',
    desc: 'Pixel-perfect, blazing-fast web applications built with the latest technologies and best practices.',
    featured: false,
  },
  {
    icon: (
      `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.4 9.4l4.2 4.2M34.4 34.4l4.2 4.2M34.4 9.4l-4.2 4.2M9.4 34.4l4.2 4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>`
    ),
    title: 'AI / ML Solutions',
    desc: 'Harness the power of artificial intelligence to automate decisions, predict outcomes, and unlock value.',
    featured: true,
  },
  {
    icon: (
      `<svg viewBox="0 0 48 48"><path d="M6 36l12-14 8 8 10-16 6 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/><rect x="4" y="4" width="40" height="40" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/></svg>`
    ),
    title: 'Data Analytics',
    desc: 'Transform raw data into strategic insights with real-time dashboards, visualisations, and predictive models.',
    featured: false,
  },
  {
    icon: (
      `<svg viewBox="0 0 48 48"><circle cx="24" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="8" cy="32" r="4" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="40" cy="32" r="4" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="24" cy="40" r="4" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M24 12v8M12 30l-4-4M36 30l4-4M24 36v-8M16 28h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>`
    ),
    title: 'IoT Engineering',
    desc: 'Connect the physical and digital worlds with smart sensor networks, edge computing, and real-time telemetry.',
    featured: false,
  },
  {
    icon: (
      `<svg viewBox="0 0 48 48"><rect x="12" y="8" width="24" height="30" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M18 16h12M18 22h12M18 28h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M8 40h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>`
    ),
    title: 'IT Consulting',
    desc: 'Strategic technology advisory to align your digital infrastructure with long-term business objectives.',
    featured: false,
  },
  {
    icon: (
      `<svg viewBox="0 0 48 48"><path d="M24 4l18 10v20L24 44 6 34V14z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round"/><path d="M24 4v40M6 14l18 10 18-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>`
    ),
    title: 'Cloud Services',
    desc: 'Scalable, secure cloud architecture designed for resilience, performance, and cost efficiency.',
    featured: false,
  },
]

export const FEATURES = [
  { num: '01', icon: '⚡', title: 'Lightning Performance', desc: 'Optimized architecture delivering sub-second load times and buttery smooth experiences.' },
  { num: '02', icon: '🛡️', title: 'Enterprise Security', desc: 'End-to-end encryption, penetration testing, and compliance with global data standards.' },
  { num: '03', icon: '🔄', title: 'Continuous Delivery', desc: 'CI/CD pipelines, automated testing, and zero-downtime deployments.' },
  { num: '04', icon: '📱', title: 'Mobile-First Design', desc: 'Responsive, adaptive interfaces that feel native on every device and screen size.' },
  { num: '05', icon: '🌍', title: 'Global Scale', desc: 'Distributed infrastructure supporting millions of users across multiple regions.' },
  { num: '06', icon: '🤝', title: 'Dedicated Support', desc: '24/7 monitoring, proactive maintenance, and a dedicated account team you can reach anytime.' },
]

export const STATS = [
  { target: 200, suffix: '+', label: 'Projects Delivered' },
  { target: 50,  suffix: '+', label: 'Expert Engineers' },
  { target: 20,  suffix: '+', label: 'Countries Served' },
  { target: 98,  suffix: '%', label: 'Client Retention' },
  { target: 10,  suffix: 'yr', label: 'Industry Experience' },
]

export const PORTFOLIO = [
  {
    tag: 'AI / ML',
    title: 'NeuralPredict Platform',
    desc: 'Real-time predictive analytics engine serving 2M+ daily forecasts for e-commerce giant.',
    bg: 'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
    patternClass: 'p1',
  },
  {
    tag: 'Web Dev',
    title: 'TradeSphere Dashboard',
    desc: 'Enterprise-grade trading platform with live data streams, charts, and portfolio management.',
    bg: 'linear-gradient(135deg,#0d1117,#161b22,#1f2937)',
    patternClass: 'p2',
  },
  {
    tag: 'IoT',
    title: 'SmartCity Infrastructure',
    desc: 'IoT backbone connecting 10,000+ sensors for traffic, environment, and utility management.',
    bg: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)',
    patternClass: 'p3',
  },
  {
    tag: 'Analytics',
    title: 'HealthMetrics BI Suite',
    desc: 'HIPAA-compliant health analytics platform processing 50TB of patient data monthly.',
    bg: 'linear-gradient(135deg,#0a0a0a,#1a1a1a,#111827)',
    patternClass: 'p4',
  },
]

export const TESTIMONIALS = [
  {
    initials: 'RK',
    name: 'Rajesh Kumar',
    role: 'CTO, FinBridge Technologies',
    quote: 'Infocera delivered an AI-powered analytics platform that cut our reporting time by 70%. Their team\'s technical depth and attention to quality is unmatched.',
  },
  {
    initials: 'SM',
    name: 'Sarah Mitchell',
    role: 'CEO, Retail Nova',
    quote: 'Working with Infocera transformed our digital presence completely. The new web platform increased our conversion rates by 3× within the first quarter.',
  },
  {
    initials: 'AP',
    name: 'Arjun Patel',
    role: 'Operations Director, ManuCore',
    quote: 'The IoT system Infocera built for our manufacturing plant gave us real-time visibility we never had before. Downtime dropped by 40% in six months.',
  },
  {
    initials: 'LW',
    name: 'Lisa Wong',
    role: 'VP Engineering, CloudHaven',
    quote: 'Their IT consulting roadmap saved us from a costly migration pitfall. They think like strategic partners, not just vendors.',
  },
]

export const FOOTER_LINKS = {
  Services: ['Web Development', 'AI / ML Solutions', 'Data Analytics', 'IoT Engineering', 'IT Consulting'],
  Company:  ['About Us', 'Portfolio', 'Careers', 'Blog', 'Contact'],
  Legal:    ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}
