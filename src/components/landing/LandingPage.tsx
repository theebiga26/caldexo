import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BellRing,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FolderKanban,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageSquareQuote,
  Phone,
  Radio,
  SearchCheck,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { navigate, scrollToSection } from '../../lib/router';
import { CaldexoBrandMark } from '../ui/SharedUI';
import { NAV_ITEMS, SiteHeader } from '../site/SiteHeader';
import { SiteFooter } from '../site/SiteFooter';

const HERO_IMG = '/image.png';
const TURNSTILE_SITE_KEY = '0x4AAAAAAHE-R7WYRrWP4GRm';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}
const TESTIMONIAL_KASUN = '/KASUN%20PERERA.png';
const TESTIMONIAL_CLAIRE = '/CLAIRE%20BENNETT.png';
const TESTIMONIAL_MARCUS = '/MARCUS%20HOLLOWAY.png';
const TESTIMONIAL_NADEESHA = '/NADEESHA%20JAYAWARDENA.png';
const TESTIMONIAL_DINESH = '/DINESH%20WIJESEKERA.png';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  portrait: string;
  alt: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'T-01',
    name: 'KASUN PERERA',
    role: 'Head of Plant Telemetry · Lanka Precision Systems (Colombo)',
    quote:
      'Consolidating our turbine thermal streams and threshold rules in Caldexo cut shift anomaly triage from 45 minutes down to under 6 minutes.',
    portrait: TESTIMONIAL_KASUN,
    alt: 'Portrait of Kasun Perera, Head of Plant Telemetry',
  },
  {
    id: 'T-02',
    name: 'CLAIRE BENNETT',
    role: 'Lead Automation Engineer · Midwest Robotics Corp (Chicago, USA)',
    quote:
      'Instead of chasing fragmented PLC spreadsheets, our machining cells now report bearing temperatures and vibration RMS into one auditable platform.',
    portrait: TESTIMONIAL_CLAIRE,
    alt: 'Portrait of Claire Bennett, Lead Automation Engineer',
  },
  {
    id: 'T-03',
    name: 'MARCUS HOLLOWAY',
    role: 'Principal Reliability Engineer · Pacific Turbine Works (Seattle, USA)',
    quote:
      'Explicit min and max guardbands catch subtle substation load drift days before scheduled maintenance, eliminating unplanned line stops.',
    portrait: TESTIMONIAL_MARCUS,
    alt: 'Portrait of Marcus Holloway, Principal Reliability Engineer',
  },
  {
    id: 'T-04',
    name: 'NADEESHA JAYAWARDENA',
    role: 'Director of Edge Infrastructure · Ceylon Logistics Tech (Colombo)',
    quote:
      'Bringing OPC-UA gateways and webhook ingestion heartbeats into one registry gave our engineering and operations teams a shared source of truth.',
    portrait: TESTIMONIAL_NADEESHA,
    alt: 'Portrait of Nadeesha Jayawardena, Director of Edge Infrastructure',
  },
  {
    id: 'T-05',
    name: 'DINESH WIJESEKERA',
    role: 'Operations Control Manager · Serendib Grid Systems (Kandy)',
    quote:
      'Every flagged reading links straight to its rule, expected range, and operator resolution log—making weekly leadership audits effortless.',
    portrait: TESTIMONIAL_DINESH,
    alt: 'Portrait of Dinesh Wijesekera, Operations Control Manager',
  },
];

interface UseCaseItem {
  id: string;
  domain: 'plant' | 'telemetry';
  eyebrow: string;
  title: string;
  desc: string;
  protocol: string;
  cadence: string;
  signals: string[];
  outcome: string;
  workflowSteps: string[];
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const USE_CASES: UseCaseItem[] = [
  {
    id: 'UC-01',
    domain: 'plant',
    eyebrow: 'Manufacturing Operations · Production & Equipment',
    title: 'Manufacturing Operations',
    desc: 'Organize equipment readings, production-related records, and operational events for structured review.',
    protocol: 'OPC-UA & PLC Gateways',
    cadence: 'Continuous cell sampling · Production event records',
    signals: ['Equipment Readings', 'Production Logs', 'Operational Events'],
    outcome: 'Structured line review',
    workflowSteps: ['Equipment Source', 'Production Stream', 'Threshold Rule', 'Event Review'],
    icon: Cpu,
  },
  {
    id: 'UC-02',
    domain: 'plant',
    eyebrow: 'Smart Infrastructure · Energy & Utilities',
    title: 'Smart Infrastructure',
    desc: 'Maintain infrastructure information, energy readings, and historical operational records.',
    protocol: 'SCADA Bridge & Energy Meters',
    cadence: 'Scheduled facility intervals · Historical record retention',
    signals: ['Infrastructure Info', 'Energy Readings', 'Historical Records'],
    outcome: 'Centralized site records',
    workflowSteps: ['Facility Source', 'Energy Stream', 'Rule Evaluation', 'Historical Log'],
    icon: Zap,
  },
  {
    id: 'UC-03',
    domain: 'plant',
    eyebrow: 'Industrial IoT · Connected Devices',
    title: 'Industrial IoT',
    desc: 'Register connected devices and organize their associated measurement streams and recorded events.',
    protocol: 'OPC-UA · MQTT TLS · Modbus TCP',
    cadence: 'Device registry metadata · Stream-linked events',
    signals: ['Device Registry', 'Measurement Streams', 'Recorded Events'],
    outcome: 'Organized device streams',
    workflowSteps: ['Device Registration', 'Stream Grouping', 'Event Capture', 'Threshold Check'],
    icon: Radio,
  },
  {
    id: 'UC-04',
    domain: 'telemetry',
    eyebrow: 'Application & API Operations · Service Events',
    title: 'Application & API Operations',
    desc: 'Maintain structured application events and source-related records for technical investigation.',
    protocol: 'HTTPS Webhooks & Service Endpoints',
    cadence: 'Event-driven ingestion · Source-referenced investigation',
    signals: ['App Events', 'Source Records', 'Technical Audit'],
    outcome: 'Traceable event records',
    workflowSteps: ['App Source', 'Event Stream', 'Rule Check', 'Investigation'],
    icon: GitBranch,
  },
  {
    id: 'UC-05',
    domain: 'telemetry',
    eyebrow: 'Environmental Monitoring · Ambient Telemetry',
    title: 'Environmental Monitoring',
    desc: 'Organize recorded temperature, pressure, humidity, and other environmental measurements.',
    protocol: 'Environmental Sensor Arrays · Standardized Units',
    cadence: 'Multi-zone readings · °C, bar, %RH unit standardization',
    signals: ['Temperature °C', 'Pressure bar', 'Humidity %RH'],
    outcome: 'Standardized readings',
    workflowSteps: ['Sensor Array', 'Unit Mapping', 'Range Threshold', 'Summary Log'],
    icon: Gauge,
  },
  {
    id: 'UC-06',
    domain: 'telemetry',
    eyebrow: 'IT Infrastructure · Rules & Anomalies',
    title: 'IT Infrastructure',
    desc: 'Manage infrastructure event records and apply configurable rules to identify unusual recorded values.',
    protocol: 'Infrastructure Collectors & Threshold Engine',
    cadence: 'Configurable min/max rules · Flagged value review',
    signals: ['Event Records', 'Configurable Rules', 'Anomaly Flags'],
    outcome: 'Early anomaly identification',
    workflowSteps: ['IT Source', 'Metric Stream', 'Threshold Rule', 'Flagged Review'],
    icon: Server,
  },
];

const FAQS = [
  {
    num: '01',
    question: 'What is Caldexo?',
    answer:
      'Caldexo is a web-based platform for managing industrial data sources, events, and unusual readings.',
  },
  {
    num: '02',
    question: 'What types of data sources can be managed through Caldexo?',
    answer:
      'Users can register devices, applications, and industrial data sources with associated metadata.',
  },
  {
    num: '03',
    question: 'How does Caldexo identify unusual readings?',
    answer: 'It uses configurable threshold rules to flag unusual recorded values.',
  },
  {
    num: '04',
    question: 'Can users review historical event records?',
    answer: 'Yes. Users can search, filter, and review historical events and flagged records.',
  },
  {
    num: '05',
    question: 'Does Caldexo support real-time streaming and AI-based anomaly detection?',
    answer:
      'These capabilities are not included in the initial release, which focuses on structured data management and rule-based classification.',
  },
];

export function LandingPage() {
  const { pushToast } = useCaldexo();
  const [heroMenuOpen, setHeroMenuOpen] = useState(false);
  const [useCaseFilter, setUseCaseFilter] = useState<'all' | 'plant' | 'telemetry'>('all');
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx] ?? TESTIMONIALS[0];
  const prevTestimonialIdx =
    (activeTestimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
  const nextTestimonialIndices = [1, 2, 3].map(
    (offset) => (activeTestimonialIdx + offset) % TESTIMONIALS.length
  );

  const visibleUseCases =
    useCaseFilter === 'all'
      ? USE_CASES
      : USE_CASES.filter((item) => item.domain === useCaseFilter);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactNotes, setContactNotes] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      window.history.replaceState({}, '', window.location.pathname || '/');
      if (targetId) {
        requestAnimationFrame(() => scrollToSection(targetId));
      }
    }
  }, []);

  useEffect(() => {
    if (contactSubmitted) {
      return;
    }

    let cancelled = false;
    let pollId: number | undefined;

    const mountWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) {
        return false;
      }
      if (turnstileWidgetIdRef.current) {
        return true;
      }
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (token: string) => {
          setTurnstileToken(token);
          setContactError('');
        },
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });
      return true;
    };

    if (!mountWidget()) {
      pollId = window.setInterval(() => {
        if (mountWidget() && pollId !== undefined) {
          window.clearInterval(pollId);
        }
      }, 250);
    }

    return () => {
      cancelled = true;
      if (pollId !== undefined) {
        window.clearInterval(pollId);
      }
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [contactSubmitted]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (!contactName.trim() || !contactEmail.trim() || !contactNotes.trim()) {
      setContactError('Please complete your name, work email, and inquiry details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid work email address.');
      return;
    }
    if (!turnstileToken) {
      setContactError('Please complete the Cloudflare verification check before submitting.');
      return;
    }

    setContactSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/mpprbagz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          organization: contactOrg.trim(),
          message: contactNotes.trim(),
          'cf-turnstile-response': turnstileToken,
          _subject: `Caldexo Engineering Inquiry — ${contactName.trim()}`,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; errors?: Array<{ message?: string }> }
        | null;

      if (!response.ok) {
        const apiMessage = payload?.errors
          ?.map((err) => err.message)
          .filter(Boolean)
          .join(' ');
        setContactError(
          apiMessage || 'Unable to submit your inquiry right now. Please try again shortly.'
        );
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.reset(turnstileWidgetIdRef.current);
        }
        setTurnstileToken('');
        return;
      }

      setContactSubmitted(true);
      setTurnstileToken('');
      pushToast({
        title: 'Inquiry sent',
        description: `Our engineering team will reply to ${contactEmail.trim()} within one business day.`,
        variant: 'success',
      });
    } catch {
      setContactError('Network error while sending your inquiry. Please check your connection and try again.');
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
      setTurnstileToken('');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div id="home" className="min-h-screen bg-white text-[#172B4D] overflow-x-clip">

      <SiteHeader revealOnScroll />

      {/* Hero Section — Full-Viewport Edge-to-Edge Architectural Cutout Showcase */}
      <section className="bg-white p-2 sm:p-3 lg:p-4 min-h-svh flex flex-col border-b border-[#DDE5EE]">
        <div className="relative flex-1 w-full overflow-hidden rounded-[22px] sm:rounded-[30px] lg:rounded-[36px] bg-[#102A43] flex flex-col justify-between shadow-[0_24px_60px_-24px_rgba(16,42,67,0.3)]">
            {/* Full-Cover Background Workspace Photo */}
            <img
              src={HERO_IMG}
              alt="Engineers reviewing detected anomalies and system health telemetry on Caldexo"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Layered Scrims for Crisp Navigation & Centered Copy Contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#102A43]/85 via-[#102A43]/40 to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(16,42,67,0.84)_0%,rgba(16,42,67,0.68)_38%,rgba(16,42,67,0.28)_78%,rgba(16,42,67,0.48)_100%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102A43]/90 via-[#102A43]/30 to-transparent pointer-events-none"
            />

            {/* Top Integrated Architectural Header Bar with Inverted White Corner Cutouts */}
            <div className="relative z-20 flex items-start justify-between gap-3">
              {/* Top-Left Carved White Logo Notch */}
              <div className="relative bg-white rounded-br-[20px] sm:rounded-br-[26px] pr-3 pb-2 pl-2 pt-1.5 sm:pr-5 sm:pb-3 sm:pl-3 sm:pt-2 shrink-0 flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute top-0 -right-5 w-5 h-5 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 100% 100%, transparent 20px, #FFFFFF 20.5px)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-5 left-0 w-5 h-5 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 100% 100%, transparent 20px, #FFFFFF 20.5px)',
                  }}
                />
                <a
                  href="/"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('home');
                  }}
                  aria-label="Caldexo home"
                  className="inline-flex items-center"
                >
                  <CaldexoBrandMark />
                </a>
              </div>

              {/* Top-Center Inline Navigation Links */}
              <nav
                aria-label="Hero navigation"
                className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 pt-4 px-4"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href="/"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="text-xs xl:text-sm font-medium text-white/90 hover:text-[#35B7C9] transition-colors whitespace-nowrap drop-shadow-[0_1px_6px_rgba(16,42,67,0.8)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Top-Right Carved White Action Notch */}
              <div className="relative bg-white rounded-bl-[20px] sm:rounded-bl-[26px] pl-2.5 pb-2 pr-1.5 pt-1.5 sm:pl-4 sm:pb-3 sm:pr-2 sm:pt-2 shrink-0 flex items-center gap-1.5 sm:gap-2">
                <span
                  aria-hidden="true"
                  className="absolute top-0 -left-5 w-5 h-5 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 0 100%, transparent 20px, #FFFFFF 20.5px)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-5 right-0 w-5 h-5 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 0 100%, transparent 20px, #FFFFFF 20.5px)',
                  }}
                />

                <a
                  href="/product"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate('/product');
                  }}
                  className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#102A43] hover:bg-[#087E8B] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Product
                </a>

                <a
                  href="/product"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate('/product');
                  }}
                  aria-label="Open Product Page"
                  title="Product Page"
                  className="hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#102A43] hover:bg-[#087E8B] text-white items-center justify-center transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </a>

                <button
                  type="button"
                  onClick={() => setHeroMenuOpen((open) => !open)}
                  aria-label={heroMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={heroMenuOpen}
                  className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F4F7FA] border border-[#DDE5EE] text-[#102A43] hover:bg-[#087E8B] hover:text-white transition-colors flex items-center justify-center"
                >
                  {heroMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Mobile & Tablet Hero Navigation Dropdown */}
            {heroMenuOpen && (
              <div className="lg:hidden absolute top-14 sm:top-16 inset-x-3 z-30 rounded-2xl bg-white/95 backdrop-blur-md border border-[#DDE5EE] shadow-xl p-4">
                <nav aria-label="Mobile hero navigation" className="grid grid-cols-2 gap-1.5">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href="/"
                      onClick={(event) => {
                        event.preventDefault();
                        setHeroMenuOpen(false);
                        scrollToSection(item.id);
                      }}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-[#102A43] hover:bg-[#F4F7FA] hover:text-[#087E8B] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-3 pt-3 border-t border-[#DDE5EE] flex items-center gap-2">
                  <a
                    href="/"
                    onClick={(event) => {
                      event.preventDefault();
                      setHeroMenuOpen(false);
                      scrollToSection('contact');
                    }}
                    className="flex-1 text-center py-2 rounded-full bg-[#102A43] text-white text-xs font-semibold"
                  >
                    Contact Us
                  </a>
                  <a
                    href="/product"
                    onClick={(event) => {
                      event.preventDefault();
                      setHeroMenuOpen(false);
                      navigate('/product');
                    }}
                    className="flex-1 text-center py-2 rounded-full bg-[#087E8B] text-white text-xs font-semibold"
                  >
                    Product
                  </a>
                </div>
              </div>
            )}

            {/* Centered Hero Headline, Description & Pill CTA */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-8 lg:px-12 py-4 sm:py-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A43]/75 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-mono font-medium text-[#35B7C9] mb-3 sm:mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                <span>Industrial Data Infrastructure</span>
              </div>

              <h1
                className="font-display font-bold tracking-[-0.025em] text-white max-w-3xl text-balance drop-shadow-[0_2px_18px_rgba(16,42,67,0.7)]"
                style={{ fontSize: 'clamp(1.65rem, 4.1vw, 3.35rem)', lineHeight: 1.08 }}
              >
                Industrial Data Streaming{' '}
                <span className="text-[#35B7C9]">&amp; Anomaly Management</span>
              </h1>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-white/90 leading-relaxed max-w-xl mx-auto drop-shadow-[0_1px_12px_rgba(16,42,67,0.85)]">
                Caldexo organizes industrial data sources, manages event records, and identifies
                unusual readings using configurable thresholds, providing centralized data
                visibility and anomaly monitoring.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('platform');
                  }}
                  className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#087E8B] hover:bg-[#066671] text-white text-xs sm:text-sm font-semibold shadow-[0_12px_30px_rgba(8,126,139,0.45)] transition-all group"
                >
                  <span>Explore More</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#087E8B] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom Frosted Telemetry Summary & Domain Quick-Links */}
            <div className="relative z-10 px-2.5 sm:px-6 pb-2.5 sm:pb-5">
              <div className="max-w-3xl mx-auto rounded-2xl bg-[#102A43]/80 backdrop-blur-md border border-white/15 px-3 py-2 sm:px-5 sm:py-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-2 sm:gap-4 text-white">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 sm:gap-x-4 gap-y-1 text-[10px] sm:text-xs text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-display font-bold text-[#35B7C9]">+100%</span>
                    <span className="text-white/85">Source-to-stream traceability</span>
                  </span>
                  <span className="hidden sm:inline text-white/25">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-display font-bold text-[#35B7C9]">&lt; 5 min</span>
                    <span className="text-white/85">Threshold rule setup</span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {[
                    { code: 'PLC', targetId: 'platform', label: 'Platform Overview' },
                    { code: 'IoT', targetId: 'use-cases', label: 'Industry Use Cases' },
                    { code: 'API', targetId: 'features', label: 'Key Capabilities' },
                    { code: 'CSV', targetId: 'pricing', label: 'Monthly Plans' },
                  ].map((pill) => (
                    <a
                      key={pill.code}
                      href="/"
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection(pill.targetId);
                      }}
                      aria-label={pill.label}
                      title={pill.label}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-white/20 bg-white/10 hover:bg-[#087E8B] hover:border-[#087E8B] text-[10px] font-mono font-semibold text-white transition-colors"
                    >
                      {pill.code}
                    </a>
                  ))}
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Vision, Mission, About Us & Benefits Section */}
      <section id="about" className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header + Compact Impact Strip */}
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F4F7FA] border border-[#DDE5EE] text-xs font-semibold text-[#087E8B]">
                <span>About Caldexo · Vision &amp; Mission</span>
              </div>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43] text-balance">
                Bringing Structure to Industrial Data Management
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#526075] leading-relaxed max-w-2xl">
                Industrial teams manage data from multiple devices and systems, making it
                challenging to maintain visibility and investigate unusual readings.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 border border-[#DDE5EE] rounded-lg bg-[#F4F7FA] divide-y sm:divide-y-0 sm:divide-x divide-[#DDE5EE] overflow-hidden">
              <div className="p-4">
                <p className="font-mono text-xl font-bold text-[#102A43] tabular-nums">87%</p>
                <p className="mt-1 text-[11px] leading-snug text-[#526075]">
                  Faster shift anomaly triage
                </p>
              </div>
              <div className="p-4">
                <p className="font-mono text-xl font-bold text-[#087E8B] tabular-nums">100%</p>
                <p className="mt-1 text-[11px] leading-snug text-[#526075]">
                  Source-to-rule traceability
                </p>
              </div>
              <div className="p-4">
                <p className="font-mono text-xl font-bold text-[#102A43] tabular-nums">5-Stage</p>
                <p className="mt-1 text-[11px] leading-snug text-[#526075]">
                  Auditable review lifecycle
                </p>
              </div>
            </div>
          </div>

          {/* Asymmetric Vision & Mission Architectural Bento */}
          <div className="mt-12 grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Vision Monolith (5 cols) */}
            <div className="lg:col-span-5 bg-[#102A43] text-white rounded-lg border border-[#1B3B5A] border-l-4 border-l-[#35B7C9] p-5 sm:p-7 lg:p-8 flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#35B7C9]">
                    <span className="w-8 h-8 rounded-md bg-white/10 border border-white/15 flex items-center justify-center">
                      <Compass className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <span>Our Vision</span>
                  </div>
                  <span className="font-mono text-[11px] text-white/50">01 / PURPOSE</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white leading-snug text-balance">
                  Clearer Operational Visibility Across Connected Industries.
                </h3>
                <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
                  Make industrial data easier to organize, understand, and review through
                  structured information management.
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-[11px] font-mono text-[#35B7C9]">
                <div className="bg-white/5 rounded px-2.5 py-2 border border-white/10">
                  Traceable Telemetry
                </div>
                <div className="bg-white/5 rounded px-2.5 py-2 border border-white/10">
                  Proactive Reliability
                </div>
                <div className="bg-white/5 rounded px-2.5 py-2 border border-white/10">
                  Human-Ready Insight
                </div>
              </div>
            </div>

            {/* Mission Control Panel (7 cols) */}
            <div className="lg:col-span-7 bg-[#F4F7FA] border border-[#DDE5EE] rounded-lg p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                    <span className="w-8 h-8 rounded-md bg-white border border-[#DDE5EE] flex items-center justify-center text-[#087E8B]">
                      <Target className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <span>Our Mission</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#526075]">02 / EXECUTION</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#102A43] leading-snug text-balance">
                  Simplifying Industrial Data Management.
                </h3>
                <p className="mt-3 text-sm text-[#526075] leading-relaxed">
                  Equip engineering and operations teams with practical tools to manage data
                  sources, organize operational records, and review unusual values.
                </p>
              </div>

              <div className="mt-8 grid sm:grid-cols-3 gap-3">
                {[
                  {
                    code: 'M-01',
                    label: 'Signal Over Noise',
                    detail: 'Threshold guardbands filter out non-actionable drift.',
                  },
                  {
                    code: 'M-02',
                    label: 'Audit by Design',
                    detail: 'Every rule breach carries timestamp, owner, and notes.',
                  },
                  {
                    code: 'M-03',
                    label: 'Operator Speed',
                    detail: 'Single-console triage across plants and endpoints.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.code}
                    className="bg-white border border-[#DDE5EE] rounded-md p-3.5"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#087E8B]">
                      {pillar.code}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-[#102A43]">{pillar.label}</p>
                    <p className="mt-1 text-xs text-[#526075] leading-relaxed">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Engineering Advantages Matrix + Field Evidence Case Card */}
          <div className="mt-10 grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 border border-[#DDE5EE] rounded-lg p-5 sm:p-7 bg-white flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                  Operational Advantages
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#102A43]">
                  Why engineering teams standardize on Caldexo
                </h3>
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {[
                  {
                    num: '01',
                    title: 'Improved operational visibility',
                    desc: 'View registered sources, stream health, and recent anomalies from one overview.',
                    Icon: Eye,
                  },
                  {
                    num: '02',
                    title: 'Organized data management',
                    desc: 'Keep device descriptions, stream units, and user permissions cleanly structured.',
                    Icon: FolderKanban,
                  },
                  {
                    num: '03',
                    title: 'Simplified event investigation',
                    desc: 'Trace every flagged anomaly directly back to its source reading and threshold rule.',
                    Icon: SearchCheck,
                  },
                  {
                    num: '04',
                    title: 'Faster anomaly identification',
                    desc: 'Surface critical and warning breaches immediately with clear expected ranges.',
                    Icon: BellRing,
                  },
                ].map((benefit) => (
                  <div
                    key={benefit.title}
                    className="p-4 rounded-md border border-[#DDE5EE] bg-[#F4F7FA]/55 hover:border-[#087E8B]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#087E8B]">
                        {benefit.num}
                      </span>
                      <span className="w-7 h-7 rounded-md bg-white border border-[#DDE5EE] text-[#087E8B] flex items-center justify-center shrink-0">
                        <benefit.Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-[#102A43]">{benefit.title}</p>
                    <p className="mt-1 text-xs text-[#526075] leading-relaxed">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#DDE5EE] rounded-lg overflow-hidden bg-[#F4F7FA] flex flex-col justify-between">
              <div className="bg-[#102A43] px-5 py-3.5 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#35B7C9]">
                  Operational Evidence
                </span>
                <span className="font-mono text-xs font-semibold text-white tabular-nums">
                  45m → &lt; 6m triage
                </span>
              </div>

              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                <blockquote className="text-base lg:text-lg font-medium text-[#102A43] leading-relaxed">
                  “Before Caldexo, our Munich and Stuttgart teams audited turbine thermal logs and
                  substation power spikes in separate spreadsheets. Consolidating our streams and
                  threshold rules cut anomaly triage time from 45 minutes to under 6 minutes per
                  shift.”
                </blockquote>

                <div className="mt-6 pt-5 border-t border-[#DDE5EE]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#172B4D]">Lukas Weber</p>
                      <p className="text-xs text-[#526075]">
                        Head of Plant Telemetry · Rhine-Neckar Precision Systems
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-white border border-[#DDE5EE] font-mono text-xs font-semibold text-[#087E8B] tabular-nums">
                      87% faster
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white border border-[#DDE5EE] rounded p-3">
                      <p className="font-mono text-[10px] text-[#526075] uppercase">Before</p>
                      <p className="mt-0.5 font-semibold text-[#172B4D]">45 min · Spreadsheets</p>
                    </div>
                    <div className="bg-white border border-[#087E8B]/40 rounded p-3">
                      <p className="font-mono text-[10px] text-[#087E8B] uppercase">With Caldexo</p>
                      <p className="mt-0.5 font-semibold text-[#102A43]">&lt; 6 min · Live Rules</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview Section */}
      <section id="platform" className="py-14 sm:py-16 lg:py-20 bg-[#F4F7FA] border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B]">Platform Overview</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
              A Structured Platform for Industrial Data Operations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
              Caldexo brings source information, measurement streams, operational events, and
              anomaly reviews together within one organized workspace.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6">
            {[
              {
                num: '01.',
                title: 'Centralized Source Registry',
                body: 'Maintain registered devices, applications, and industrial data source information.',
                Icon: Database,
              },
              {
                num: '02.',
                title: 'Stream Organization',
                body: 'Group measurement streams by source, category, and associated metadata.',
                Icon: Workflow,
              },
              {
                num: '03.',
                title: 'Structured Event Records',
                body: 'Keep operational readings and event information organized for easy reference.',
                Icon: FileSpreadsheet,
              },
              {
                num: '04.',
                title: 'Rule-Based Anomaly Flags',
                body: 'Identify unusual recorded values using configurable thresholds.',
                Icon: SlidersHorizontal,
              },
              {
                num: '05.',
                title: 'Operational Reporting',
                body: 'Review source activity, event summaries, and flagged-record information.',
                Icon: BarChart3,
              },
            ].map((item) => (
              <div
                key={item.num}
                className="group bg-white border border-[#DDE5EE] hover:border-[#087E8B]/50 transition-colors rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#087E8B]">{item.num}</span>
                    <span className="w-8 h-8 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] group-hover:bg-[#102A43] group-hover:text-[#35B7C9] group-hover:border-[#102A43] transition-colors flex items-center justify-center">
                      <item.Icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-[#172B4D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#526075] leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Section — Asymmetric Bento Grid */}
      <section id="features" className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B]">Key Capabilities</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
              Purpose-Built Modules for Industrial Data Management
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
              Manage data sources, measurement streams, event records, anomaly classification, and
              reporting through dedicated modules.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 (col-span-2) */}
            <div className="md:col-span-2 border border-[#DDE5EE] rounded-lg p-5 sm:p-7 bg-[#F4F7FA]/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#526075]">
                  <span className="w-8 h-8 rounded-md bg-white border border-[#DDE5EE] text-[#087E8B] flex items-center justify-center shrink-0">
                    <Database className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono font-medium">Module 01 · Registry &amp; Metadata</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#102A43]">
                  Data Source Management
                </h3>
                <p className="mt-2 text-sm text-[#526075] max-w-2xl leading-relaxed">
                  Register and maintain information about devices, applications, and industrial
                  systems. Organize source descriptions, configuration details, and associated
                  metadata.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#DDE5EE] grid sm:grid-cols-3 gap-4 text-xs text-[#172B4D]">
                <div>
                  <p className="font-semibold">Connected Inventory</p>
                  <p className="mt-0.5 text-[#526075]">Organize devices and application feeds</p>
                </div>
                <div>
                  <p className="font-semibold">Endpoint Metadata</p>
                  <p className="mt-0.5 text-[#526075]">Maintain descriptions and facility tags</p>
                </div>
                <div>
                  <p className="font-semibold">Activity Monitoring</p>
                  <p className="mt-0.5 text-[#526075]">Track Active, Maintenance, and Inactive states</p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="border border-[#DDE5EE] rounded-lg p-5 sm:p-7 bg-white">
              <div className="flex items-center gap-3 text-xs text-[#526075]">
                <span className="w-8 h-8 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] flex items-center justify-center shrink-0">
                  <GitBranch className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="font-mono font-medium">Module 02 · Telemetry Schema</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102A43]">
                Stream Management
              </h3>
              <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                Create and organize measurement streams linked to registered sources. Maintain
                stream categories, units, descriptions, and configuration information.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-[#172B4D]">
                <li>· Categorized units (°C, mm/s, kW, bar, L/min)</li>
                <li>· Configurable sampling interval metadata</li>
                <li>· Pause or inspect streams per facility</li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="border border-[#DDE5EE] rounded-lg p-5 sm:p-7 bg-white">
              <div className="flex items-center gap-3 text-xs text-[#526075]">
                <span className="w-8 h-8 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="font-mono font-medium">Module 03 · Operational Log</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102A43]">
                Event Management
              </h3>
              <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                Maintain operational event records with timestamps, recorded values, categories, and
                source references. Search and filter records when required.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-[#172B4D]">
                <li>· Monospace tabular numerals and units</li>
                <li>· Instant search and date-window filtering</li>
                <li>· Detailed payload inspection drawer</li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="border border-[#DDE5EE] rounded-lg p-5 sm:p-7 bg-white">
              <div className="flex items-center gap-3 text-xs text-[#526075]">
                <span className="w-8 h-8 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="font-mono font-medium">Module 04 · Threshold Guard</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102A43]">
                Anomaly Classification
              </h3>
              <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                Configure threshold rules to identify unusual recorded values. Flag matching records
                and track their review and resolution statuses.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-[#172B4D]">
                <li>· Expected range vs recorded value comparison</li>
                <li>· Explicit Critical and Warning classification</li>
                <li>· Mark as Reviewed &amp; Resolution audit trail</li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="border border-[#DDE5EE] rounded-lg p-5 sm:p-7 bg-[#102A43] text-white">
              <div className="flex items-center gap-3 text-xs text-[#35B7C9]">
                <span className="w-8 h-8 rounded-md bg-white/10 border border-white/15 text-[#35B7C9] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="font-mono font-medium">Module 05 · Historical Insights</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                Analytics &amp; Reporting
              </h3>
              <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                View registered source information, event counts, and flagged-record summaries.
                Generate historical activity reports for operational reference.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-white/90">
                <li>· Event activity volume &amp; anomaly trend charts</li>
                <li>· Source-level reliability summaries</li>
                <li>· One-click CSV report download</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F4F7FA] border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B]">How It Works</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
              From Data Registration to Anomaly Review
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
              Follow a structured process for organizing industrial information, maintaining event
              records, and reviewing unusual values.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {[
              {
                step: '01',
                title: 'Register Data Sources',
                desc: 'Add devices, applications, and industrial source information.',
                Icon: HardDrive,
              },
              {
                step: '02',
                title: 'Organize Data Streams',
                desc: 'Define stream categories, units, descriptions, and associated metadata.',
                Icon: Workflow,
              },
              {
                step: '03',
                title: 'Maintain Event Records',
                desc: 'Organize timestamps, recorded values, categories, and source references.',
                Icon: ClipboardList,
              },
              {
                step: '04',
                title: 'Classify Unusual Values',
                desc: 'Apply configurable threshold rules and identify records requiring review.',
                Icon: SlidersHorizontal,
              },
              {
                step: '05',
                title: 'Review Reports',
                desc: 'Examine flagged records and historical operational activity.',
                Icon: FileCheck2,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group bg-white border border-[#DDE5EE] hover:border-[#087E8B]/50 transition-colors rounded-lg p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-lg font-semibold text-[#087E8B] tabular-nums">
                    {item.step}
                  </p>
                  <span className="w-8 h-8 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] group-hover:bg-[#102A43] group-hover:text-[#35B7C9] group-hover:border-[#102A43] transition-colors flex items-center justify-center">
                    <item.Icon className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-[#172B4D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#526075] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Use Cases Section — Seamless Architectural Matrix */}
      <section id="use-cases" className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#087E8B]">
                <Layers className="w-4 h-4" strokeWidth={1.75} />
                <span>Industry Use Cases</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
                Supporting Data Management Across Industrial Environments
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
                Caldexo organizes operational data across manufacturing, infrastructure, and
                connected systems.
              </p>
            </div>

            {/* Domain Filter Tabs */}
            <div
              role="group"
              aria-label="Filter use cases by domain"
              className="w-full sm:w-auto flex flex-wrap sm:inline-flex items-center bg-[#F4F7FA] border border-[#DDE5EE] rounded-md p-1 gap-1"
            >
              {[
                { id: 'all' as const, label: 'All (6)' },
                { id: 'plant' as const, label: 'Plant & Edge (3)' },
                { id: 'telemetry' as const, label: 'Telemetry & IT (3)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setUseCaseFilter(tab.id)}
                  aria-pressed={useCaseFilter === tab.id}
                  className={`flex-1 sm:flex-none px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap text-center ${
                    useCaseFilter === tab.id
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#526075] hover:text-[#102A43]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Seamless 1px-Divided Architectural Grid */}
          <div className="mt-10 sm:mt-12 rounded-2xl border border-[#DDE5EE] bg-[#DDE5EE] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden">
            {visibleUseCases.map((uc, idx) => {
              const Icon = uc.icon;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={uc.id}
                  className="group relative bg-white hover:bg-[#F4F7FA]/85 transition-colors p-5 sm:p-7 flex flex-col justify-between"
                >
                  {/* Top Hover Accent Rail */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[3px] bg-[#087E8B] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />

                  <div>
                    {/* Top Row: Index + Domain Tag + Icon Tile */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#087E8B]">
                            {numLabel}.
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#F4F7FA] border border-[#DDE5EE] font-mono text-[10px] font-medium text-[#526075]">
                            {uc.domain === 'plant' ? 'Plant & Edge' : 'Telemetry & IT'}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#102A43] leading-snug">
                          {uc.title}
                        </h3>
                      </div>

                      <div className="w-10 h-10 rounded-lg bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] group-hover:bg-[#102A43] group-hover:text-[#35B7C9] group-hover:border-[#102A43] transition-colors flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-[#526075] leading-relaxed">{uc.desc}</p>
                  </div>

                  {/* Bottom Structured Metadata & Signals */}
                  <div className="mt-6 pt-5 border-t border-[#DDE5EE]/80 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {uc.signals.map((sig) => (
                        <span
                          key={sig}
                          className="px-2.5 py-0.5 rounded bg-[#F4F7FA] border border-[#DDE5EE] font-mono text-[11px] font-medium text-[#172B4D]"
                        >
                          {sig}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[11px] text-[#526075] min-w-0 truncate">
                        {uc.protocol}
                      </span>
                      <span className="font-semibold text-[#087E8B] whitespace-nowrap shrink-0">
                        {uc.outcome}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-14 sm:py-16 lg:py-20 bg-[#F4F7FA] border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B]">Transparent Pricing</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
              Predictable monthly plans scaled to your facilities and telemetry volume
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
              Start with a single-site pilot and expand across regional plants with zero per-event
              surprise fees. Every tier includes threshold rules and CSV audit exports.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {/* Tier 1: Starter */}
            <div className="bg-white border border-[#DDE5EE] rounded-lg p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] flex items-center justify-center">
                      <Compass className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#102A43]">Site Pilot</h3>
                  </div>
                  <span className="font-mono text-xs text-[#526075]">Single Facility</span>
                </div>
                <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                  For engineering teams validating telemetry streams and anomaly thresholds on one
                  production line or lab.
                </p>

                <div className="mt-6 pb-6 border-b border-[#DDE5EE] flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-[#102A43] tabular-nums">
                    $79
                  </span>
                  <span className="text-sm text-[#526075]">/ month</span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#172B4D]">
                  {[
                    'Up to 10 registered data sources',
                    'Up to 50 active measurement streams',
                    '30-day event history & payload inspection',
                    'Min/max threshold rules & anomaly flags',
                    'Up to 5 engineer & operator seats',
                    'One-click CSV event & audit export',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://buy.stripe.com/test_4gM6oJbhL9LP74lgIK4Ni0h"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  pushToast({
                    title: 'Opening Stripe Checkout',
                    description: 'Redirecting to secure payment for Site Pilot (US$79.00/month).',
                    variant: 'info',
                  });
                }}
                className="mt-8 w-full px-4 py-2.5 text-sm font-semibold text-[#102A43] bg-white border border-[#DDE5EE] rounded-md hover:border-[#087E8B] hover:text-[#087E8B] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Start Site Pilot</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Tier 2: Operations (Recommended) */}
            <div className="bg-white border-2 border-[#087E8B] rounded-lg p-5 sm:p-7 flex flex-col justify-between relative shadow-sm">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-md bg-[#087E8B]/10 border border-[#087E8B]/25 text-[#087E8B] flex items-center justify-center">
                      <Layers className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#102A43]">Operations</h3>
                  </div>
                  <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide bg-[#087E8B]/10 text-[#087E8B] rounded">
                    Recommended
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                  For multi-line manufacturing plants and operations teams needing full triage
                  workflows and SLA reporting.
                </p>

                <div className="mt-6 pb-6 border-b border-[#DDE5EE] flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-[#102A43] tabular-nums">
                    $179
                  </span>
                  <span className="text-sm text-[#526075]">/ month</span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#172B4D]">
                  {[
                    'Up to 75 registered data sources',
                    'Unlimited measurement streams & units',
                    '12-month event retention & fast filtering',
                    '5-stage anomaly investigation & resolution log',
                    'Up to 25 seats with role-based permissions',
                    'Scheduled reliability & severity reports',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://buy.stripe.com/test_eVqcN785z9LPbkB3VY4Ni0i"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  pushToast({
                    title: 'Opening Stripe Checkout',
                    description: 'Redirecting to secure payment for Operations (US$179.00/month).',
                    variant: 'success',
                  });
                }}
                className="mt-8 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Subscribe to Operations</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Tier 3: Enterprise */}
            <div className="md:col-span-2 lg:col-span-1 bg-[#102A43] text-white border border-[#1B3B5A] rounded-lg p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-md bg-white/10 border border-white/15 text-[#35B7C9] flex items-center justify-center">
                      <Building2 className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">Enterprise</h3>
                  </div>
                  <span className="font-mono text-xs text-[#35B7C9]">Multi-Plant</span>
                </div>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  For distributed industrial enterprises, energy networks, and regulated SCADA
                  environments with custom SLAs.
                </p>

                <div className="mt-6 flex flex-wrap items-baseline gap-2 border-b border-white/15 pb-6">
                  <span className="font-display text-4xl font-bold text-white">Custom</span>
                  <span className="text-sm text-[#CBD5E1]">volume-based licensing</span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-white/90">
                  {[
                    'Unlimited sources, plants & edge gateways',
                    'Configurable multi-year telemetry retention',
                    'Custom OPC-UA, MQTT & SCADA bridge onboarding',
                    'SAML SSO, audit compliance & dedicated VPC',
                    'Unlimited team seats & custom facility roles',
                    'Dedicated solutions engineer & 99.95% SLA',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#35B7C9] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  if (!contactNotes.trim()) {
                    setContactNotes(
                      'Interested in the Enterprise Multi-Plant plan for our industrial facilities.'
                    );
                  }
                  scrollToSection('contact');
                }}
                className="mt-8 w-full px-4 py-2.5 text-sm font-semibold text-[#102A43] bg-white rounded-md hover:bg-[#F4F7FA] transition-colors text-center"
              >
                Contact Engineering Sales
              </a>
            </div>
          </div>

          {/* All-plans assurance strip */}
          <div className="mt-8 bg-white border border-[#DDE5EE] rounded-lg px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#526075]">
            <div className="flex items-center gap-2.5 text-[#172B4D] font-medium">
              <span className="w-7 h-7 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] text-[#087E8B] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <span>Included across every Caldexo deployment:</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>TLS-encrypted ingestion</span>
              <span>· Unlimited read-only audit exports</span>
              <span>· Zero lock-in CSV/JSON portability</span>
              <span>· Guided workspace onboarding</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section — Interactive Spotlight + Thumbnail Strip (3 Male, 2 Female) */}
      <section id="testimonials" className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#087E8B]">
                <MessageSquareQuote className="w-4 h-4" strokeWidth={1.75} />
                <span>Customer Voices</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
                Trusted by plant engineers and telemetry leaders
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
                Hear from operations directors, reliability engineers, and automation leads using
                Caldexo across manufacturing plants and distributed infrastructure every day.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#526075] mr-2 tabular-nums">
                0{activeTestimonialIdx + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveTestimonialIdx(prevTestimonialIdx)}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-md border border-[#DDE5EE] bg-white text-[#102A43] hover:border-[#087E8B] hover:text-[#087E8B] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveTestimonialIdx((activeTestimonialIdx + 1) % TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-md border border-[#DDE5EE] bg-white text-[#102A43] hover:border-[#087E8B] hover:text-[#087E8B] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Spotlight Composition Matching Reference Layout */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            {/* Left Prev Thumbnail (Desktop) */}
            <div className="hidden lg:flex lg:col-span-2 justify-end">
              <button
                type="button"
                onClick={() => setActiveTestimonialIdx(prevTestimonialIdx)}
                aria-label={`Select testimonial from ${TESTIMONIALS[prevTestimonialIdx].name}`}
                className="group w-full aspect-square rounded-lg overflow-hidden border border-[#DDE5EE] shadow-sm hover:border-[#087E8B] transition-all cursor-pointer relative"
              >
                <img
                  src={TESTIMONIALS[prevTestimonialIdx].portrait}
                  alt={TESTIMONIALS[prevTestimonialIdx].alt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <span className="sr-only">{TESTIMONIALS[prevTestimonialIdx].name}</span>
              </button>
            </div>

            {/* Center Featured Square Portrait */}
            <div className="lg:col-span-4">
              <div className="w-full max-w-[380px] mx-auto lg:max-w-none aspect-square rounded-xl overflow-hidden border border-[#DDE5EE] shadow-xl bg-[#F4F7FA] relative">
                <img
                  src={activeTestimonial.portrait}
                  alt={activeTestimonial.alt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right Quote Details + Next 3 Thumbnails */}
            <div className="lg:col-span-6 flex flex-col justify-between lg:min-h-[360px]">
              <div className="bg-[#F4F7FA] border border-[#DDE5EE] rounded-xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-semibold text-[#087E8B]">
                    {activeTestimonial.id}
                  </span>
                  <span className="text-[11px] font-medium text-[#526075]">
                    Verified Operations Lead
                  </span>
                </div>
                <blockquote className="text-base sm:text-lg font-medium text-[#102A43] leading-relaxed">
                  “{activeTestimonial.quote}”
                </blockquote>
                <div className="mt-5 pt-4 border-t border-[#DDE5EE]">
                  <p className="font-display text-sm font-bold tracking-wide uppercase text-[#102A43]">
                    {activeTestimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#526075]">{activeTestimonial.role}</p>
                </div>
              </div>

              {/* Desktop Next 3 Thumbnails Strip */}
              <div className="hidden lg:grid grid-cols-3 gap-4 pt-6">
                {nextTestimonialIndices.map((idx) => {
                  const person = TESTIMONIALS[idx];
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => setActiveTestimonialIdx(idx)}
                      aria-label={`Select testimonial from ${person.name}`}
                      title={`${person.name} — ${person.role}`}
                      className="group w-full aspect-square rounded-lg overflow-hidden border border-[#DDE5EE] shadow-sm hover:border-[#087E8B] transition-all cursor-pointer"
                    >
                      <img
                        src={person.portrait}
                        alt={person.alt}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Mobile & Tablet All-5 Thumbnail Selector */}
              <div className="grid grid-cols-5 gap-2 sm:gap-3 pt-5 lg:hidden">
                {TESTIMONIALS.map((person, idx) => {
                  const isActive = idx === activeTestimonialIdx;
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => setActiveTestimonialIdx(idx)}
                      aria-label={`Select testimonial from ${person.name}`}
                      aria-pressed={isActive}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#087E8B] ring-2 ring-[#35B7C9]/40 shadow-md'
                          : 'border-[#DDE5EE] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={person.portrait}
                        alt={person.alt}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-14 sm:py-16 lg:py-20 bg-[#F4F7FA] border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#087E8B]">
              <HelpCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>FAQ</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
              Frequently Asked Questions About Caldexo
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
              Find answers to common questions about Caldexo&apos;s industrial data management
              capabilities, anomaly classification, and platform functionality.
            </p>

            <div className="mt-8 p-5 rounded-lg bg-white border border-[#DDE5EE]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                Need Deployment Specifics?
              </p>
              <p className="mt-1.5 text-sm text-[#526075] leading-relaxed">
                Reach our engineering specialists directly for workspace configuration, source
                onboarding, or threshold setup guidance.
              </p>
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection('contact');
                }}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#087E8B] transition-colors"
              >
                <span>Ask our engineering desk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-trigger-${idx}`;
              return (
                <div
                  key={item.num}
                  className={`rounded-lg border transition-colors bg-white overflow-hidden ${
                    isOpen
                      ? 'border-[#087E8B] border-l-4 border-l-[#087E8B]'
                      : 'border-[#DDE5EE] hover:border-[#087E8B]/50'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <span className="font-mono text-xs font-semibold text-[#087E8B] shrink-0 mt-0.5 sm:mt-0">
                        {item.num}
                      </span>
                      <span className="font-display text-sm sm:text-base font-semibold text-[#102A43] leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#526075] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#087E8B]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pr-5 pb-5 pl-5 sm:pr-6 sm:pb-5 sm:pl-[3.6rem] pt-0 text-sm text-[#526075] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & CTA Section — Unified Architectural Split Card */}
      <section id="contact" className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Aligned Section Header */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#087E8B]">
                <Mail className="w-4 h-4" strokeWidth={1.75} />
                <span>Contact Us</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43] text-balance">
                Begin organizing your operational data with Caldexo
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
                Questions about deploying Caldexo for your plant telemetry or engineering team? Reach
                our product specialists directly using the regional desks or inquiry form below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:operations@caldexo.net"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#F4F7FA] border border-[#DDE5EE] font-mono text-xs font-medium text-[#102A43] hover:border-[#087E8B] hover:text-[#087E8B] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#087E8B]" />
                <span>operations@caldexo.net</span>
              </a>
            </div>
          </div>

          {/* Unified 12-Column Split Container */}
          <div className="mt-10 rounded-2xl border border-[#DDE5EE] overflow-hidden grid lg:grid-cols-12 bg-white shadow-sm">
            {/* Left Dark Navy Regional Offices Panel */}
            <div className="lg:col-span-5 bg-[#102A43] text-white p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#35B7C9]">
                  Global Operations &amp; Offices
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  Direct Regional Engineering Desks
                </h3>

                <div className="mt-6 space-y-4">
                  {/* Sri Lanka Office */}
                  <div className="p-4 sm:p-5 rounded-lg bg-[#1B3B5A]/65 border border-white/10 border-l-4 border-l-[#35B7C9]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#35B7C9]">
                        <Building2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Sri Lanka Office</span>
                      </span>
                      <span className="font-mono text-[10px] text-white/60">LK · HQ</span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-semibold text-white">
                      Caldexo Technologies (Private) Limited
                    </p>
                    <div className="mt-3 space-y-2 text-xs text-[#CBD5E1]">
                      <p className="flex items-start gap-2.5 leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-[#35B7C9] shrink-0 mt-0.5" strokeWidth={1.75} />
                        <span>14, Sir Baron Jayathilaka Mawatha, Colombo 01, Sri Lanka</span>
                      </p>
                      <p className="flex items-center gap-2.5 font-mono text-white">
                        <Phone className="w-3.5 h-3.5 text-[#35B7C9] shrink-0" strokeWidth={1.75} />
                        <a href="tel:+94117652500" className="hover:text-[#35B7C9] transition-colors whitespace-nowrap">
                          +94 11 765 2500
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* United States Office */}
                  <div className="p-4 sm:p-5 rounded-lg bg-[#1B3B5A]/65 border border-white/10 border-l-4 border-l-[#35B7C9]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#35B7C9]">
                        <Globe className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>United States Office</span>
                      </span>
                      <span className="font-mono text-[10px] text-white/60">US · NA</span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-semibold text-white">
                      Caldexo Technologies, Inc.
                    </p>
                    <div className="mt-3 space-y-2 text-xs text-[#CBD5E1]">
                      <p className="flex items-start gap-2.5 leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-[#35B7C9] shrink-0 mt-0.5" strokeWidth={1.75} />
                        <span>360 E 2nd Street, Suite 800, Los Angeles, CA 90012, USA</span>
                      </p>
                      <p className="flex items-center gap-2.5 font-mono text-white">
                        <Phone className="w-3.5 h-3.5 text-[#35B7C9] shrink-0" strokeWidth={1.75} />
                        <a href="tel:+12134332400" className="hover:text-[#35B7C9] transition-colors whitespace-nowrap">
                          +1 213-433-2400
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                <p className="font-mono text-[10px] uppercase text-[#94A3B8]">Engineering Desk</p>
                <a
                  href="mailto:operations@caldexo.net"
                  className="font-mono text-[#35B7C9] hover:text-white transition-colors break-all"
                >
                  operations@caldexo.net
                </a>
              </div>
            </div>

            {/* Right Clean Form Surface */}
            <div className="lg:col-span-7 p-4 sm:p-8 lg:p-10 bg-[#F4F7FA]/45 flex flex-col justify-center">
              {contactSubmitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#102A43]">
                    Thank you, {contactName}
                  </h3>
                  <p className="mt-2 text-sm text-[#526075] max-w-md mx-auto">
                    Your message has been logged for our technical team. We will follow up at{' '}
                    <span className="font-medium text-[#172B4D]">{contactEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactName('');
                      setContactEmail('');
                      setContactOrg('');
                      setContactNotes('');
                    }}
                    className="mt-6 px-4 py-2 text-sm font-medium text-[#087E8B] border border-[#087E8B] rounded-md hover:bg-[#087E8B]/5 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  action="https://formspree.io/f/mpprbagz"
                  method="POST"
                  onSubmit={handleContactSubmit}
                  className="space-y-5"
                  noValidate
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DDE5EE]">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#102A43]">
                        Send an Engineering Inquiry
                      </h3>
                      <p className="text-xs text-[#526075]">
                        Share your source endpoints, stream volume, or deployment requirements.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-white border border-[#DDE5EE] font-mono text-[11px] font-medium text-[#087E8B]">
                      1 Business Day SLA
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#172B4D] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        disabled={contactSubmitting}
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B] disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#172B4D] mb-1.5">
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        disabled={contactSubmitting}
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Enter your work email"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B] disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-semibold text-[#172B4D] mb-1.5">
                      Organization (Optional)
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      disabled={contactSubmitting}
                      value={contactOrg}
                      onChange={(e) => setContactOrg(e.target.value)}
                      placeholder="Enter your organization name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B] disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-notes" className="block text-xs font-semibold text-[#172B4D] mb-1.5">
                      Operational Requirements
                    </label>
                    <textarea
                      id="contact-notes"
                      name="message"
                      rows={4}
                      required
                      disabled={contactSubmitting}
                      value={contactNotes}
                      onChange={(e) => setContactNotes(e.target.value)}
                      placeholder="Enter your operational requirements, data sources, or monitoring goals..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B] disabled:opacity-60"
                    />
                  </div>

                  {/* Cloudflare Turnstile Verification Widget */}
                  <div className="pt-1 max-w-full overflow-x-auto">
                    <div ref={turnstileContainerRef} className="min-h-[65px]" />
                  </div>

                  {contactError && (
                    <p role="alert" className="text-xs font-medium text-[#DC2626]">
                      {contactError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#DDE5EE]">
                    <span className="text-xs text-[#526075]">
                      Typical response within 1 business day.
                    </span>
                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>{contactSubmitting ? 'Sending...' : 'Submit Inquiry'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
