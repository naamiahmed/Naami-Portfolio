import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle,
  ChevronDown,
  // Clock,
  Cloud,
  Copy,
  ExternalLink,
  Globe,
  Headphones,
  Layers,
  Loader2,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  // Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Sun,
  TrendingUp,
  Users,
  // Wrench,
  X,
  Github,
  Linkedin,
  GraduationCap,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../contexts/ThemeContext';
import { useGoogleAnalytics } from '../hooks/useGoogleAnalytics';

const WHATSAPP_NUMBER = '94702652676';
const CALENDLY_URL = 'https://calendly.com/naamiahmed';
const FORMSPREE_URL = 'https://formspree.io/f/xzzgykpg';

type BusinessService = {
  id: string;
  category: 'websites' | 'systems' | 'mobile' | 'care' | 'training';
  title: string;
  tagline: string;
  bestFor: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  badgeClass: string;
  features: string[];
};

const businessServices: BusinessService[] = [
  {
    id: 'websites',
    category: 'websites',
    title: 'Business Websites & Landing Pages',
    tagline:
      'A clean, trustworthy website that looks great on phones and helps customers find and contact you easily.',
    bestFor: 'Shops, Clinics, Restaurants & Local Services',
    icon: Globe,
    accentClass: 'from-sky-500 to-blue-600',
    badgeClass:
      'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300 border border-sky-200 dark:border-sky-500/30',
    features: [
      'Mobile-first design that loads fast on any phone',
      'Direct WhatsApp, call, & Google Maps buttons',
      'Google-friendly setup so local customers find you',
      'Easy inquiry / quote forms sent straight to your email',
    ],
  },
  {
    id: 'systems',
    category: 'systems',
    title: 'Booking, Order & Management Systems',
    tagline:
      'Stop tracking bookings and orders in notebooks or spreadsheets—automate your daily business operations.',
    bestFor: 'Travel Agencies, Transport, Salons & Retail',
    icon: Layers,
    accentClass: 'from-orange-500 to-amber-500',
    badgeClass:
      'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300 border border-orange-200 dark:border-orange-500/30',
    features: [
      'Online ticket, appointment, or table booking',
      'Simple admin dashboard to manage customers & orders',
      'Automated email or WhatsApp confirmations',
      'Custom workflows tailored to how your business runs',
    ],
  },
  {
    id: 'mobile',
    category: 'mobile',
    title: 'Mobile Apps (Android & iOS)',
    tagline:
      'Give your customers a smooth, easy-to-use mobile app to browse, book, and stay connected with your brand.',
    bestFor: 'Customer Loyalty, Delivery & Travel Apps',
    icon: Smartphone,
    accentClass: 'from-purple-500 to-indigo-600',
    badgeClass:
      'bg-purple-100 text-purple-800 dark:bg-purple-500/15 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30',
    features: [
      'One app built for both Android & iPhone',
      'Clean, simple screens anyone can use',
      'Push notifications for offers & updates',
      'Guidance through Play Store & App Store launch',
    ],
  },
  {
    id: 'care',
    category: 'care',
    title: 'Hosting, Cloud & Hassle-Free Care',
    tagline:
      'I handle domains, security, backups, and server speed—so your business stays online 24/7 without surprises.',
    bestFor: 'Businesses with Existing Sites or Cloud Bills',
    icon: Cloud,
    accentClass: 'from-emerald-500 to-teal-600',
    badgeClass:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30',
    features: [
      'Complete domain, SSL lock & email setup',
      'Automatic backups & uptime monitoring',
      'Lower your monthly AWS / hosting costs',
      'Fast fixes & updates whenever you need them',
    ],
  },
  {
    id: 'training',
    category: 'training',
    title: '1:1 Guidance & Staff Training',
    tagline:
      'Plain-English walkthroughs so you and your team feel confident managing your website, tools, or cloud setup.',
    bestFor: 'Founders, Non-Tech Owners & Junior Teams',
    icon: GraduationCap,
    accentClass: 'from-rose-500 to-orange-500',
    badgeClass:
      'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30',
    features: [
      'Simple video or live screen-share training',
      'Step-by-step guides written without jargon',
      'Honest advice on what tools you actually need',
      'Ongoing Q&A support after launch',
    ],
  },
];

const audienceCards = [
  {
    icon: Store,
    title: 'Local Shops & Retail',
    desc: 'Showcase products, store hours, and take WhatsApp orders effortlessly.',
  },
  {
    icon: Building2,
    title: 'Service Businesses',
    desc: 'Clinics, salons, agencies & consultants needing bookings and trust.',
  },
  {
    icon: ShoppingBag,
    title: 'Growing Startups',
    desc: 'Launch your first web or mobile product fast without hiring a full team.',
  },
  {
    icon: TrendingUp,
    title: 'Existing Businesses',
    desc: 'Fix slow websites, automate manual work, and reduce hosting bills.',
  },
];

type LiveWebsiteShowcase = {
  id: string;
  title: string;
  industry: string;
  url: string;
  heroImage: string;
  headline: string;
  summary: string;
  tags: string[];
  recommendedService: string;
};

const liveWebsiteShowcases: LiveWebsiteShowcase[] = [
  {
    id: 'ultraworld',
    title: 'Ultra World — Car Rental & Mobility',
    industry: 'Car Rental & Travel',
    url: 'https://ultraworld.app/',
    heroImage: '/assets/showcase/ultraworld-hero.jpg',
    headline: 'Your Journey. Your Comfort. Your Freedom.',
    summary:
      'Modern car rental platform for self-drive & chauffeur-driven trips, airport transfers, and instant WhatsApp booking.',
    tags: ['Car Rental', 'WhatsApp Booking', 'Mobile-First'],
    recommendedService: 'Business Websites & Landing Pages',
  },
  {
    id: 'rizkalbihar',
    title: 'Rizk Al Bihar — Food Supply & Distribution',
    industry: 'Wholesale & B2B Supply',
    url: 'https://rizkalbihar.com/',
    heroImage: '/assets/showcase/rizkalbihar-hero.jpg',
    headline: 'Your Quality, Our Promise Built on Trust',
    summary:
      'Professional B2B company website showcasing seafood, meat, frozen & dry food categories with refrigerated distribution.',
    tags: ['Company Website', 'Product Catalog', 'B2B Trust'],
    recommendedService: 'Business Websites & Landing Pages',
  },
  {
    id: 'careesim',
    title: 'Care eSIM — Global Travel eSIM Platform',
    industry: 'Travel Tech & eSIM',
    url: 'https://careesim.com/',
    heroImage: '/assets/showcase/careesim-hero.jpg',
    headline: 'Connect Smart. Stay Connected',
    summary:
      'Clean product website for 200+ country travel eSIM plans, instant activation, usage checks, and app integration.',
    tags: ['SaaS / Product', 'eSIM Plans', 'Fast Checkout'],
    recommendedService: 'Business Websites & Landing Pages',
  },
  {
    id: 'lankapos',
    title: 'LankaPOS — Mobile-Friendly POS & Billing',
    industry: 'Retail & Point of Sale',
    url: 'https://billing-system-six-ruby.vercel.app/billing',
    heroImage: '/assets/showcase/lankapos-hero.jpg',
    headline: 'Simple, Fast POS & Billing for Your Grocery Shop',
    summary:
      'Mobile-ready point-of-sale & billing system allowing shop owners and cashiers to manage products, barcode scanning, and thermal receipts.',
    tags: ['POS Billing', 'Shop Dashboard', 'Multi-Tenant'],
    recommendedService: 'Booking, Order & Management Systems',
  },
];

const keepMoneyScreens = [
  {
    id: 'home',
    label: 'Dashboard',
    title: 'Home & Wallet Overview',
    caption: 'Shows remaining balance, income vs spent, wallets (Cash/Card), and category budgets at a glance.',
    image: '/assets/showcase/keep-money/home.jpg',
  },
  {
    id: 'analysis',
    label: 'Analytics',
    title: 'Spending Pie & Bar Analysis',
    caption: 'Visual category breakdown with cycle filtering and exportable reports.',
    image: '/assets/showcase/keep-money/analysis.jpg',
  },
  {
    id: 'templates',
    label: 'Templates',
    title: 'Income Allocation Planner',
    caption: 'Smart percentage templates (Balanced, Growth, Starter, Safety First) to plan monthly budgets.',
    image: '/assets/showcase/keep-money/templates.jpg',
  },
  {
    id: 'pin',
    label: 'Security',
    title: '4-Digit PIN & Biometric Lock',
    caption: 'Private, secure access with PIN code and Fingerprint / Face ID unlock.',
    image: '/assets/showcase/keep-money/pin.jpg',
  },
  {
    id: 'splash',
    label: 'Brand',
    title: 'Keep Money — Simple · Smart · Private',
    caption: 'Clean mobile brand identity designed for everyday users.',
    image: '/assets/showcase/keep-money/splash.jpg',
  },
];

type ShowcaseProject = {
  id: string;
  title: string;
  industry: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  problem: string;
  solution: string;
  impact: string;
  tags: string[];
  shareUrl: string;
  githubUrl?: string;
};

const showcaseProjects: ShowcaseProject[] = [
  // {
  //   id: 'trektempo',
  //   title: 'TrekTempo — Smart Travel & Booking App',
  //   industry: 'Travel & Hospitality',
  //   icon: Rocket,
  //   gradient: 'from-sky-500/20 via-blue-500/10 to-transparent',
  //   problem:
  //     'Travelers struggled to plan trips within a set budget and find verified stays & local events in one place.',
  //   solution:
  //     'Built a cross-platform mobile & web experience for budget-based trip planning, accommodation booking, and event discovery.',
  //   impact:
  //     'Gives travel businesses a single place to showcase packages and capture bookings 24/7.',
  //   tags: ['Mobile App', 'Web Dashboard', 'Booking Flow'],
  //   shareUrl: 'https://github.com/naamiahmed/TrekTempo',
  //   githubUrl: 'https://github.com/naamiahmed/TrekTempo',
  // },
  // {
  //   id: 'busify',
  //   title: 'Busify — Ticket Booking & Live Tracking',
  //   industry: 'Transport & Ticketing',
  //   icon: Clock,
  //   gradient: 'from-orange-500/20 via-amber-500/10 to-transparent',
  //   problem:
  //     'Passengers had to book tickets manually and had no way to know where their bus was in real time.',
  //   solution:
  //     'Created an online seat-booking web platform paired with live bus location tracking and admin management.',
  //   impact:
  //     'Eliminates manual phone bookings and builds customer confidence with live updates.',
  //   tags: ['Online Booking', 'Live Tracking', 'Admin Panel'],
  //   shareUrl: 'https://github.com/naamiahmed/Busify',
  //   githubUrl: 'https://github.com/naamiahmed/Busify',
  // },
  // {
  //   id: 'cost-saver',
  //   title: 'Automated Cloud Bill Reduction',
  //   industry: 'Cost Optimization',
  //   icon: ShieldCheck,
  //   gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
  //   problem:
  //     'Businesses were paying 24/7 cloud database charges even when nobody used their internal systems overnight.',
  //   solution:
  //     'Set up smart scheduled automation that safely turns idle servers off after hours and back on before work starts.',
  //   impact:
  //     'Cuts unnecessary monthly cloud bills automatically with zero manual effort.',
  //   tags: ['Lower Bills', 'Auto-Schedule', 'AWS Cloud'],
  //   shareUrl: `${window.location.origin}/services#showcase`,
  // },
  // {
  //   id: 'fast-updates',
  //   title: 'Zero-Downtime Auto Deployment',
  //   industry: 'Reliability & Speed',
  //   icon: Wrench,
  //   gradient: 'from-purple-500/20 via-indigo-500/10 to-transparent',
  //   problem:
  //     'Manual website updates were slow, error-prone, and risked taking the business site offline.',
  //   solution:
  //     'Built an automated update pipeline that tests and publishes changes safely in the background.',
  //   impact:
  //     '70% faster updates—meaning new features and fixes reach customers quickly without downtime.',
  //   tags: ['70% Faster', 'Zero Downtime', 'Auto-Backups'],
  //   shareUrl: `${window.location.origin}/services#showcase`,
  // },
];

const processSteps = [
  {
    step: '01',
    icon: MessageCircle,
    title: 'Plain-English Chat',
    description:
      'Tell me about your business and what you want to achieve. No technical knowledge needed.',
  },
  {
    step: '02',
    icon: CheckCircle,
    title: 'Clear Plan & Fixed Price',
    description:
      'You get an honest recommendation, clear timeline, and transparent cost before we start.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Weekly Visual Previews',
    description:
      'See real progress on a private preview link and request tweaks along the way.',
  },
  {
    step: '04',
    icon: Headphones,
    title: 'Launch & Full Support',
    description:
      'I handle the launch, show you how everything works, and stay available whenever you need help.',
  },
];

const faqs = [
  {
    question: "I'm not technical at all—will I be able to manage my website or system?",
    answer:
      'Yes, 100%. I handle all the technical setup (domains, hosting, security, and backups) for you, and I give you a simple walkthrough so you can easily update text, view inquiries, or manage bookings.',
  },
  {
    question: 'How is project pricing structured?',
    answer:
      'Pricing depends on what you need—a clean business landing page is very affordable, while custom booking systems or mobile apps are quoted based on features. After a quick 15-minute chat, I will give you a clear, fixed quote with no hidden fees.',
  },
  {
    question: 'Do you also set up the domain name, business email, and hosting?',
    answer:
      'Yes! If you are starting from scratch, I can guide you on buying your domain in your own name and set up hosting, SSL security (the padlock icon), and WhatsApp/email forms from start to finish.',
  },
  {
    question: 'What if I already have a website or system that is slow or broken?',
    answer:
      'I can review your existing site or cloud setup, fix bugs, speed it up, and even help lower your monthly hosting/AWS bills without rebuilding everything from scratch.',
  },
];

const ServicesPage: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { trackPageView, trackEvent } = useGoogleAnalytics();

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showcaseFilter, setShowcaseFilter] = useState<
    'all' | 'websites' | 'mobile' | 'cases'
  >('all');
  const [activeKeepMoneyIdx, setActiveKeepMoneyIdx] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: '',
    service: 'Business Websites & Landing Pages',
    timeline: 'Within 2 weeks',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    document.title = 'Naami Ahmed | Web, App & Tech Services for Businesses';
    trackPageView('Naami Ahmed - Services', window.location.href);
    return () => {
      document.title = 'Naami Ahmed';
    };
  }, [trackPageView]);

  const categories = [
    { key: 'all', label: 'All Services' },
    { key: 'websites', label: 'Websites' },
    { key: 'systems', label: 'Booking & Systems' },
    { key: 'mobile', label: 'Mobile Apps' },
    { key: 'care', label: 'Hosting & Care' },
    { key: 'training', label: 'Guidance' },
  ];

  const filteredServices =
    activeFilter === 'all'
      ? businessServices
      : businessServices.filter((s) => s.category === activeFilter);

  const openWhatsApp = (context?: string) => {
    const text = context
      ? `Hi Naami! I'm interested in "${context}" for my business. Can we have a quick chat?`
      : "Hi Naami! I'd like to discuss a website, app, or tech solution for my business.";
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    trackEvent('whatsapp_click', 'services_page', context || 'general');
  };

  const handleSelectForQuote = (serviceTitle: string, extraNote?: string) => {
    setFormData((prev) => ({
      ...prev,
      service: serviceTitle,
      message: extraNote ? extraNote : prev.message,
    }));
    trackEvent('request_quote_click', 'services_page', serviceTitle);
    document.querySelector('#inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyShareLink = async (project: ShowcaseProject) => {
    try {
      await navigator.clipboard.writeText(project.shareUrl);
      setCopiedId(project.id);
      trackEvent('copy_project_link', 'services_showcase', project.title);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      window.open(project.shareUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendInquiryViaWhatsApp = () => {
    const lines = [
      'Hi Naami! I would like to discuss a project:',
      formData.name ? `• Name: ${formData.name}` : '',
      formData.email ? `• Contact: ${formData.email}` : '',
      `• Service: ${formData.service}`,
      formData.businessType ? `• Business: ${formData.businessType}` : '',
      formData.message ? `• Details: ${formData.message}` : '',
    ].filter(Boolean);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
    trackEvent('service_inquiry_whatsapp', 'services_page', formData.service);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitMessage('');
    trackEvent('service_inquiry_submit', 'services_page', formData.service);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: `[Business Inquiry] ${formData.service} (${formData.timeline})`,
          message: `Business/Industry: ${formData.businessType || 'Not specified'}\nService: ${
            formData.service
          }\nTimeline: ${formData.timeline}\n\n${formData.message}`,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setSubmitMessage(
          'Thank you! I received your inquiry and will reply within 24 hours.'
        );
        setFormData({
          name: '',
          email: '',
          businessType: '',
          service: 'Business Websites & Landing Pages',
          timeline: 'Within 2 weeks',
          message: '',
        });
        trackEvent('service_inquiry_success', 'services_page', formData.service);
      } else {
        throw new Error('Failed to submit inquiry');
      }
    } catch {
      setSubmitStatus('error');
      setSubmitMessage(
        'Could not send the form right now. Please message me directly on WhatsApp or email.'
      );
      trackEvent('service_inquiry_error', 'services_page', formData.service);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#07111f] text-gray-900 dark:text-white transition-colors duration-300">
      {/* Sticky Header matching portfolio style */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-gray-200/80 dark:border-white/10 bg-white/90 dark:bg-[#0b1424]/95 backdrop-blur-xl transition-colors duration-300">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-slate-300 transition hover:border-orange-500/50 hover:text-orange-500 dark:hover:text-orange-400"
              title="Back to Main Portfolio"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
            <Link to="/services" className="text-lg font-black tracking-tight">
              Naami <span className="text-orange-500">Services</span>
            </Link>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-gray-600 dark:text-slate-300 md:flex">
            <button
              onClick={() => scrollToSection('#who-i-help')}
              className="transition hover:text-orange-500 dark:hover:text-orange-400"
            >
              Who It&apos;s For
            </button>
            <button
              onClick={() => scrollToSection('#offerings')}
              className="transition hover:text-orange-500 dark:hover:text-orange-400"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('#showcase')}
              className="transition hover:text-orange-500 dark:hover:text-orange-400"
            >
              Examples
            </button>
            <button
              onClick={() => scrollToSection('#faq')}
              className="transition hover:text-orange-500 dark:hover:text-orange-400"
            >
              FAQ
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-2 text-gray-700 dark:text-slate-300 transition hover:bg-gray-200 dark:hover:bg-white/10 hover:text-orange-500 dark:hover:text-orange-400"
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => openWhatsApp()}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition"
            >
              <FaWhatsapp className="h-4 w-4" />
              <span>WhatsApp Me</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-2 text-gray-700 dark:text-slate-300 transition md:hidden"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="border-t border-gray-200 dark:border-white/10 bg-white dark:bg-[#0b1424] px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection('#who-i-help')}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/5"
              >
                Who It&apos;s For
              </button>
              <button
                onClick={() => scrollToSection('#offerings')}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/5"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('#showcase')}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/5"
              >
                Real Examples
              </button>
              <button
                onClick={() => scrollToSection('#faq')}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/5"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('#inquiry')}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-orange-500 hover:bg-gray-100 dark:hover:bg-white/5"
              >
                Get a Free Quote
              </button>
              <button
                onClick={() => openWhatsApp()}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FaWhatsapp className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Portfolio-Themed Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-orange-50/40 dark:bg-none dark:bg-[#07111f] pt-28 pb-20 sm:pt-36 sm:pb-24">
        {/* Dark mode radial glow & perspective grid floor matching Hero.tsx */}
        <div className="pointer-events-none absolute inset-0 hidden dark:block bg-[radial-gradient(circle_at_55%_30%,rgba(37,99,235,0.28),transparent_40%),radial-gradient(circle_at_18%_65%,rgba(249,115,22,0.14),transparent_36%)]" />
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 hidden h-[40vh] opacity-30 dark:block"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(59,130,246,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.28) 1px, transparent 1px)',
            backgroundSize: '58px 58px',
            maskImage: 'linear-gradient(to top, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
            transform: 'perspective(600px) rotateX(60deg)',
            transformOrigin: 'bottom',
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Taking New Business &amp; Freelance Projects</span>
            </div>

            <h1 className="mt-7 text-4xl font-black tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl leading-[1.08]">
              Simple, Reliable Tech to{' '}
              <span className="block sm:inline mt-1 sm:mt-0">
                Grow Your{' '}
                <span
                  className="text-orange-500 inline-block"
                  style={{
                    fontFamily: "'Permanent Marker', cursive",
                    transform: 'rotate(-1.5deg)',
                  }}
                >
                  Business
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-gray-600 dark:text-slate-300 leading-relaxed">
              You don&apos;t need to know anything about coding or servers. I build modern
              websites, booking systems, and mobile apps—and handle all the setup—so you
              can focus on serving your customers.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => scrollToSection('#inquiry')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                <Sparkles className="h-5 w-5" />
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => openWhatsApp()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-white/15 bg-white dark:bg-white/5 px-7 py-3.5 text-base font-semibold text-gray-800 dark:text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-500/60"
              >
                <FaWhatsapp className="h-5 w-5 text-emerald-500" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Elevated Trust & Client-Attraction Strip in Hero */}
          <div className="mt-12 rounded-3xl border border-gray-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-4 sm:p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-gray-200/70 dark:border-white/10">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Trusted Delivery for Businesses, Startups &amp; Growing Brands</span>
              </div>
              <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                Free 15-Min Consultation · Open to Budget Negotiation
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  icon: Award,
                  color: 'text-orange-500 bg-orange-500/15',
                  metric: '2+ Years',
                  title: 'Industry Experience',
                  sub: 'Proven web, app & cloud delivery',
                },
                {
                  icon: Briefcase,
                  color: 'text-sky-500 bg-sky-500/15',
                  metric: '15+ Projects',
                  title: 'Completed Live',
                  sub: 'Websites, POS, mobile & SaaS',
                },
                {
                  icon: MessageCircle,
                  color: 'text-emerald-500 bg-emerald-500/15',
                  metric: 'Flexible',
                  title: 'Communication & Pricing',
                  sub: 'Milestone-friendly & negotiable',
                },
                {
                  icon: TrendingUp,
                  color: 'text-purple-500 bg-purple-500/15',
                  metric: 'Up-to-Date',
                  title: 'Modern Tech & Network Trends',
                  sub: 'Fast, mobile-first & secure',
                },
              ].map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-gray-200/80 dark:border-white/10 bg-gray-50/80 dark:bg-[#07111f]/75 p-4 transition hover:-translate-y-0.5 hover:border-orange-500/40"
                  >
                    <div className={`rounded-xl p-2.5 shrink-0 ${badge.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base font-black text-gray-900 dark:text-white leading-tight">
                        {badge.metric}
                      </p>
                      <p className="text-xs font-bold text-gray-800 dark:text-slate-200 mt-0.5">
                        {badge.title}
                      </p>
                      <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                        {badge.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Who I Help (Client Focus) */}
      <section
        id="who-i-help"
        className="py-16 bg-white dark:bg-[#081526] border-y border-gray-100 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Built for Real Businesses
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Who I Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {audienceCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#0c182b] p-6 transition hover:border-orange-500/40 hover:-translate-y-0.5"
                >
                  <div className="inline-flex rounded-xl bg-sky-500/10 p-3 text-sky-600 dark:text-sky-400 mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="offerings" className="py-20 bg-blue-gradient">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              How I Can Help Your Business
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-orange-500 mx-auto my-4 rounded-full" />
            <p className="text-base sm:text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
              Pick what fits your business today—whether it&apos;s your very first website
              or automating manual daily work.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(cat.key)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeFilter === cat.key
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                    : 'bg-white dark:bg-slate-800/80 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10 hover:border-orange-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl p-7 sm:p-8 bg-white dark:bg-[#0c182b]/95 border border-blue-100 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`inline-flex rounded-2xl bg-gradient-to-br ${service.accentClass} p-3.5 text-white shadow-lg`}
                      >
                        <Icon className="h-7 w-7" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${service.badgeClass}`}
                      >
                        <Users className="h-3.5 w-3.5" />
                        <span>{service.bestFor}</span>
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
                      {service.tagline}
                    </p>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-3">
                      What You Get
                    </h4>
                    <ul className="space-y-2.5 mb-8">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start text-sm text-gray-700 dark:text-slate-300"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-500 mr-2.5 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100 dark:border-white/10">
                    <button
                      onClick={() => handleSelectForQuote(service.title)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-3 px-5 text-sm font-semibold transition shadow-md"
                    >
                      <span>Ask About This</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openWhatsApp(service.title)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 hover:border-emerald-500/50 text-gray-800 dark:text-slate-200 py-3 px-4 text-sm font-semibold transition"
                    >
                      <FaWhatsapp className="w-4 h-4 text-emerald-500" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Showcase / Shareable Demo Section */}
      <section id="showcase" className="py-20 bg-white dark:bg-[#07111f]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Live Websites, Mobile Apps &amp; Case Studies
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Real Solutions I&apos;ve Built
              </h2>
              <p className="mt-2 text-base text-gray-600 dark:text-slate-300 max-w-2xl">
                Explore real websites, our POS billing system, and the Keep Money mobile
                app—click any live site to preview or share it with your team.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:underline shrink-0"
            >
              <span>See full technical portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Showcase Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { key: 'all', label: 'All Work' },
              { key: 'websites', label: 'Live Websites & POS' },
              { key: 'mobile', label: 'Mobile App (Keep Money)' },
              { key: 'cases', label: 'Systems & Cloud' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() =>
                  setShowcaseFilter(tab.key as 'all' | 'websites' | 'mobile' | 'cases')
                }
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  showcaseFilter === tab.key
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                    : 'bg-gray-100 dark:bg-slate-800/80 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10 hover:border-orange-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 1. Live Websites & POS Hero Previews */}
          {(showcaseFilter === 'all' || showcaseFilter === 'websites') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-10">
              {liveWebsiteShowcases.map((site) => {
                const isCopied = copiedId === site.id;
                return (
                  <div
                    key={site.id}
                    className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#0c182b] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      {/* Browser Frame Top Bar */}
                      <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 bg-gray-100 dark:bg-[#081222] border-b border-gray-200 dark:border-white/10">
                        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0 flex-1 truncate rounded-md bg-white dark:bg-white/5 px-2.5 sm:px-3 py-1 text-[11px] font-medium text-gray-600 dark:text-slate-300 border border-gray-200/80 dark:border-white/10 hover:text-orange-500"
                        >
                          {site.url.replace(/^https?:\/\//, '')}
                        </a>
                        <span className="rounded-full bg-orange-500/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-orange-600 dark:text-orange-400 shrink-0">
                          {site.industry}
                        </span>
                      </div>

                      {/* Real Homepage Hero Screenshot */}
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block aspect-[2/1] w-full overflow-hidden bg-slate-900"
                      >
                        <img
                          src={site.heroImage}
                          alt={`${site.title} homepage hero`}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                            <span>Visit Live Site</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </a>

                      {/* Details */}
                      <div className="p-6">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                          {site.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                          &ldquo;{site.headline}&rdquo;
                        </p>
                        <p className="mt-2.5 text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                          {site.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {site.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="px-6 py-4 border-t border-gray-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/60 dark:bg-white/[0.02]">
                      <button
                        onClick={() =>
                          handleSelectForQuote(
                            site.recommendedService,
                            `Hi Naami, I liked "${site.title}" and would like something similar for my business.`
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                      >
                        <span>Build something similar</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(site.url);
                              setCopiedId(site.id);
                              trackEvent('copy_live_site_link', 'services_showcase', site.title);
                              setTimeout(() => setCopiedId(null), 2000);
                            } catch {
                              window.open(site.url, '_blank', 'noopener,noreferrer');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-slate-300 hover:border-orange-500/50 transition"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                              <span className="text-emerald-600 dark:text-emerald-400">
                                Copied!
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Share</span>
                            </>
                          )}
                        </button>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white transition"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. Featured Mobile App Showcase: Keep Money */}
          {(showcaseFilter === 'all' || showcaseFilter === 'mobile') && (
            <div className="mb-10 rounded-3xl border border-gray-200 dark:border-white/10 bg-gradient-to-br from-emerald-500/10 via-sky-500/5 to-transparent dark:bg-[#0c182b] p-6 sm:p-8 lg:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Info & Screen Selector */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Featured Mobile Application</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                      Keep Money — Smart Money Management App
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                      A clean, private personal &amp; business finance mobile app with multi-wallet
                      tracking, monthly cycle budgets, income allocation templates, visual pie
                      analytics, and PIN / Fingerprint security.
                    </p>
                  </div>

                  {/* Interactive Screen Switcher */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2.5">
                      Tap a screen to preview ({activeKeepMoneyIdx + 1} / {keepMoneyScreens.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {keepMoneyScreens.map((scr, idx) => (
                        <button
                          key={scr.id}
                          onClick={() => setActiveKeepMoneyIdx(idx)}
                          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                            activeKeepMoneyIdx === idx
                              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                              : 'bg-white dark:bg-white/5 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10 hover:border-emerald-500/50'
                          }`}
                        >
                          {scr.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Screen Caption */}
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#07111f]/80 p-4">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {keepMoneyScreens[activeKeepMoneyIdx].title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-slate-300">
                      {keepMoneyScreens[activeKeepMoneyIdx].caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      onClick={() =>
                        handleSelectForQuote(
                          'Mobile Apps (Android & iOS)',
                          'Hi Naami, I saw the Keep Money mobile app and would like to build a mobile app for my business.'
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition"
                    >
                      <span>Build a Mobile App Like This</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => openWhatsApp('Keep Money Mobile App')}
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 px-5 py-3 text-sm font-semibold text-gray-800 dark:text-white hover:border-emerald-500/50 transition"
                    >
                      <FaWhatsapp className="h-4 w-4 text-emerald-500" />
                      <span>Ask on WhatsApp</span>
                    </button>
                  </div>
                </div>

                {/* Right Phone Frame + Thumbnails */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-[240px] sm:w-[265px] rounded-[2.2rem] border-[6px] border-slate-800 dark:border-slate-700 bg-slate-950 p-1.5 shadow-2xl">
                    <div className="mx-auto mb-1.5 h-1.5 w-16 rounded-full bg-slate-700" />
                    <div className="overflow-hidden rounded-[1.6rem] bg-slate-900 aspect-[9/19]">
                      <img
                        src={keepMoneyScreens[activeKeepMoneyIdx].image}
                        alt={keepMoneyScreens[activeKeepMoneyIdx].title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Mini thumbnail strip */}
                  <div className="mt-4 flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                    {keepMoneyScreens.map((scr, idx) => (
                      <button
                        key={scr.id}
                        onClick={() => setActiveKeepMoneyIdx(idx)}
                        className={`h-14 w-8 rounded-lg overflow-hidden border-2 transition shrink-0 ${
                          activeKeepMoneyIdx === idx
                            ? 'border-emerald-500 scale-105'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                        title={scr.label}
                      >
                        <img
                          src={scr.image}
                          alt={scr.label}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Systems & Cloud Case Studies */}
          {(showcaseFilter === 'all' || showcaseFilter === 'cases') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {showcaseProjects.map((project) => {
                const Icon = project.icon;
                const isCopied = copiedId === project.id;
                return (
                  <div
                    key={project.id}
                    className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#0c182b] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    {/* Visual Preview Header */}
                    <div
                      className={`bg-gradient-to-br ${project.gradient} p-6 border-b border-gray-200/70 dark:border-white/10`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="rounded-full bg-white/80 dark:bg-white/10 px-3 py-1 text-xs font-semibold text-gray-800 dark:text-slate-200">
                          {project.industry}
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="rounded-xl bg-white dark:bg-[#07111f] p-3 text-orange-500 shadow-sm border border-gray-200/60 dark:border-white/10">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Business Problem -> Solution -> Impact */}
                    <div className="p-6 space-y-3.5 flex-1">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                          The Challenge
                        </p>
                        <p className="mt-1 text-sm text-gray-700 dark:text-slate-300">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                          What Was Built
                        </p>
                        <p className="mt-1 text-sm text-gray-700 dark:text-slate-300">
                          {project.solution}
                        </p>
                      </div>
                      <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          Business Result
                        </p>
                        <p className="mt-1 text-sm font-medium text-emerald-900 dark:text-emerald-200">
                          {project.impact}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions: Request Similar + Copy Shareable Link + Repo */}
                    <div className="px-6 py-4 border-t border-gray-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/60 dark:bg-white/[0.02]">
                      <button
                        onClick={() =>
                          handleSelectForQuote(
                            'Booking, Order & Management Systems',
                            `Hi Naami, I saw "${project.title}" and would like something similar for my business.`
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                      >
                        <span>Build something similar</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopyShareLink(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-slate-300 hover:border-orange-500/50 transition"
                          title="Copy link to share this example"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                              <span className="text-emerald-600 dark:text-emerald-400">
                                Copied!
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Share</span>
                            </>
                          )}
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-slate-300 hover:border-sky-500/50 transition"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>View</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Simple 4-Step Process */}
      <section className="py-20 bg-blue-gradient">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              How It Works (4 Simple Steps)
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-orange-500 mx-auto my-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0c182b]/95 p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-black text-gray-200 dark:text-white/15">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white dark:bg-[#07111f]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Common Questions
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-orange-500 mx-auto my-4 rounded-full" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#0c182b] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-gray-900 dark:text-white"
                  >
                    <span className="text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-orange-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-gray-600 dark:text-slate-300 leading-relaxed border-t border-gray-200/70 dark:border-white/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="py-20 bg-blue-gradient">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
                  Free Consultation
                </span>
                <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                  Tell Me About Your Business
                </h2>
                <p className="mt-3 text-gray-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  Not sure exactly what you need yet? No problem—just describe your business
                  and goal, and I&apos;ll suggest the simplest, most cost-effective option.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => openWhatsApp(formData.service)}
                  className="w-full flex items-center justify-between rounded-xl border border-emerald-500/30 bg-white dark:bg-[#0c182b] p-4 text-left transition hover:border-emerald-500 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-emerald-500/15 p-2.5 text-emerald-500">
                      <FaWhatsapp className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        Message on WhatsApp
                      </p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">
                        Fastest &amp; easiest way to chat
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </button>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('calendly_click', 'services_inquiry', 'book_call')}
                  className="flex items-center justify-between rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0c182b] p-4 transition hover:border-orange-500/50 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-orange-500/15 p-2.5 text-orange-500">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        Book a Free 15-Min Call
                      </p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">
                        Pick any convenient time slot
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center justify-between rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0c182b] p-4 transition hover:border-sky-500/50 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-sky-500/15 p-2.5 text-sky-500">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        Email Me Directly
                      </p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">
                        {personalInfo.email}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0c182b] p-6 sm:p-8 shadow-lg">
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-gray-300 dark:border-white/15 bg-gray-50 dark:bg-[#07111f] px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300 mb-1.5">
                      Email or Phone
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@business.com or WhatsApp"
                      className="w-full rounded-xl border border-gray-300 dark:border-white/15 bg-gray-50 dark:bg-[#07111f] px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300 mb-1.5">
                      What Do You Need?
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 dark:border-white/15 bg-gray-50 dark:bg-[#07111f] px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-orange-500 focus:outline-none"
                    >
                      {businessServices.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Not sure yet — need advice">
                        Not sure yet — need advice
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300 mb-1.5">
                      Your Business Type
                    </label>
                    <input
                      type="text"
                      value={formData.businessType}
                      onChange={(e) =>
                        setFormData({ ...formData, businessType: e.target.value })
                      }
                      placeholder="e.g. Shop, Travel, Clinic, Startup"
                      className="w-full rounded-xl border border-gray-300 dark:border-white/15 bg-gray-50 dark:bg-[#07111f] px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300 mb-1.5">
                    Tell Me Briefly What You&apos;d Like
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Example: I need a modern website, booking system, or mobile app with WhatsApp integration..."
                    className="w-full rounded-xl border border-gray-300 dark:border-white/15 bg-gray-50 dark:bg-[#07111f] px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                {submitStatus !== 'idle' && (
                  <div
                    className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
                      submitStatus === 'success'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                        : 'bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/30'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    )}
                    <span>{submitMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleSendInquiryViaWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send via Email</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-white/10 bg-white dark:bg-[#060f1c] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Naami Ahmed. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-orange-500 font-medium">
              Main Portfolio
            </Link>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-orange-500"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServicesPage;
