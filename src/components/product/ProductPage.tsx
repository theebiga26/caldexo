import { useEffect, useState, type MouseEvent } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck2,
  FileSpreadsheet,
  Layers,
  Lock,
  Radio,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Workflow,
} from 'lucide-react';
import { SiteHeader } from '../site/SiteHeader';
import { SiteFooter } from '../site/SiteFooter';
import { scrollToSection } from '../../lib/router';
import { WorkspacePreview } from './WorkspacePreview';
import {
  ARCHITECTURE_LAYERS,
  CORE_MODULES,
  GOVERNANCE_ITEMS,
  INDUSTRY_USE_CASES,
  NVIDIA_SHOWCASE_ITEMS,
  ROADMAP_MILESTONES,
  WORKFLOW_STEPS,
  type UseCaseCategory,
} from './productData';

// TODO: Replace with verified [USER_SUPPLIED_DASHBOARD_URL] once provisioned.
const WORKSPACE_DASHBOARD_URL = '#workspace-url-pending';

const MODULE_ICONS = [Database, Radio, FileSpreadsheet, ShieldAlert, BarChart3] as const;
const GOVERNANCE_ICONS = [Lock, FileCheck2, Workflow, ShieldCheck] as const;

export function ProductPage() {
  const [useCaseFilter, setUseCaseFilter] = useState<'All' | UseCaseCategory>('All');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Product — Caldexo';

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute('href') ?? null;
    if (canonical) {
      canonical.setAttribute('href', 'https://caldexo.net/product');
    }

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    const previousOgUrl = ogUrl?.getAttribute('content') ?? null;
    if (ogUrl) {
      ogUrl.setAttribute('content', 'https://caldexo.net/product');
    }

    return () => {
      document.title = previousTitle;
      if (canonical && previousCanonical) {
        canonical.setAttribute('href', previousCanonical);
      }
      if (ogUrl && previousOgUrl) {
        ogUrl.setAttribute('content', previousOgUrl);
      }
    };
  }, []);

  const handleExploreArchitecture = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById('technical-architecture');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactEngineering = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection('contact');
  };

  const filteredUseCases =
    useCaseFilter === 'All'
      ? INDUSTRY_USE_CASES
      : INDUSTRY_USE_CASES.filter((item) => item.category === useCaseFilter);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#172B4D]">
      <SiteHeader variant="product" />

      <main id="product" className="flex-1 bg-white">
        {/* SECTION 1: PRODUCT HERO */}
        <section className="relative overflow-hidden border-b border-[#1B3B5A] bg-[#102A43] text-white">
          <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35B7C9]">
                INDUSTRIAL DATA INFRASTRUCTURE · PLATFORM ARCHITECTURE
              </p>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
                Structured Industrial Data Streaming &amp; Anomaly Management
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                Caldexo centralizes industrial data source registries, organizes measurement streams
                and event records, and flags unusual readings using configurable threshold
                rules—giving engineering teams full source-to-rule traceability.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={WORKSPACE_DASHBOARD_URL}
                  aria-label="Launch Workspace (dashboard URL pending configuration)"
                  title="Workspace URL pending configuration"
                  className="inline-flex items-center gap-2 rounded-full bg-[#087E8B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#066671] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35B7C9]"
                >
                  <span>Launch Workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#technical-architecture"
                  onClick={handleExploreArchitecture}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35B7C9]"
                >
                  <span>Explore Architecture</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <ul
                aria-label="Platform highlights"
                className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-6"
              >
                {[
                  'Source-to-Stream Traceability',
                  'Configurable Threshold Rules',
                  'PHP / Laravel · SQL Architecture',
                ].map((badge) => (
                  <li
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#E2E8F0]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#35B7C9]" aria-hidden="true" />
                    <span>{badge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: ILLUSTRATIVE APPLICATION PREVIEW */}
        <section className="border-b border-[#DDE5EE] bg-[#F4F7FA] py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                  INTERACTIVE WORKSPACE SIMULATION
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                  Inspect Sources, Event Records &amp; Threshold Queues
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#526075] sm:text-sm">
                Switch between sample operational views below. All records and review toggles run
                locally in the browser for demonstration.
              </p>
            </div>
            <WorkspacePreview />
          </div>
        </section>

        {/* SECTION 3: PRODUCT OVERVIEW */}
        <section className="border-b border-[#DDE5EE] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                  PLATFORM OVERVIEW
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl text-balance">
                  One Organized Workspace for Industrial Data Operations
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#526075] sm:text-base">
                  Disconnected device records across manufacturing controllers, facility sensors,
                  and IT systems make operational visibility and anomaly investigation slow.
                  Engineering teams lose time reconciling spreadsheets and unlinked logs instead of
                  reviewing threshold breaches.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#526075] sm:text-base">
                  Caldexo replaces fragmented tracking with a structured five-stage operational flow
                  backed by relational source-to-rule lineage.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      num: '01',
                      title: 'Centralized Source Registry',
                      detail:
                        'Maintain a single directory of industrial controllers, sensors, and application endpoints with facility tags.',
                    },
                    {
                      num: '02',
                      title: 'Stream Organization',
                      detail:
                        'Group measurement streams under registered sources with standardized physical units and sampling metadata.',
                    },
                    {
                      num: '03',
                      title: 'Structured Event Records',
                      detail:
                        'Store timestamped event readings with categories and source references for rapid filtering and audit.',
                    },
                    {
                      num: '04',
                      title: 'Rule-Based Anomaly Flags',
                      detail:
                        'Evaluate recorded values against configurable min/max guardbands and surface Critical or Warning flags.',
                    },
                    {
                      num: '05',
                      title: 'Operational Reporting',
                      detail:
                        'Summarize source reliability, flagged-record counts, and review histories with CSV export.',
                    },
                  ].map((item, idx) => (
                    <li
                      key={item.num}
                      className={`rounded-lg border border-[#DDE5EE] bg-[#F4F7FA]/60 p-4 ${
                        idx === 4 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#102A43] font-mono text-xs font-semibold text-white">
                          {item.num}
                        </span>
                        <h3 className="font-display text-sm font-semibold text-[#102A43]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#526075]">{item.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE PRODUCT MODULES (5 MODULES) */}
        <section className="border-b border-[#DDE5EE] bg-[#F4F7FA] py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                CORE MVP CAPABILITIES
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                Five Structured Modules in the Core Platform
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526075] sm:text-base">
                Every module below is part of the implemented MVP scope, built on relational SQL
                entities and explicit operational workflows.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CORE_MODULES.map((mod, index) => {
                const Icon = MODULE_ICONS[index] ?? Activity;
                return (
                  <article
                    key={mod.number}
                    className={`flex flex-col justify-between rounded-xl border border-[#DDE5EE] bg-white p-6 shadow-[0_2px_10px_rgba(16,42,67,0.03)] ${
                      index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#087E8B]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span>
                            Module {mod.number} · {mod.eyebrow}
                          </span>
                        </span>
                        <span className="rounded border border-[#16A34A]/25 bg-[#F0FDF4] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#15803D]">
                          {mod.badge}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-[#102A43]">
                        {mod.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#526075]">
                        {mod.description}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-1.5 border-t border-[#DDE5EE] pt-4 text-xs text-[#172B4D]">
                      {mod.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#087E8B]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: HOW IT WORKS (5-STEP WORKFLOW) */}
        <section className="border-b border-[#DDE5EE] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                OPERATIONAL WORKFLOW
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                How Caldexo Works from Registry to Review
              </h2>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WORKFLOW_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative flex flex-col rounded-xl border border-[#DDE5EE] bg-[#F4F7FA]/50 p-5"
                >
                  <span className="font-mono text-xs font-bold tracking-wider text-[#087E8B]">
                    {item.step} · STEP
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#102A43]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#526075]">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 6: TECHNICAL ARCHITECTURE */}
        <section
          id="technical-architecture"
          className="border-b border-[#DDE5EE] bg-[#F4F7FA] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                SYSTEM ARCHITECTURE
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                Layered Web, Laravel &amp; SQL Architecture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526075] sm:text-base">
                The current Caldexo platform runs on a clean three-tier web architecture, with a
                decoupled future acceleration layer conceptually separated for later releases.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {ARCHITECTURE_LAYERS.map((layer) => {
                const isProposed = layer.status === 'Proposed Showcase';
                return (
                  <div
                    key={layer.layer}
                    className={`rounded-xl border p-6 transition-colors ${
                      isProposed
                        ? 'border-dashed border-[#087E8B]/45 bg-white/80'
                        : 'border-[#DDE5EE] bg-white'
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                              isProposed
                                ? 'border border-[#087E8B]/30 bg-[#087E8B]/10 text-[#087E8B]'
                                : 'border border-[#16A34A]/25 bg-[#F0FDF4] text-[#15803D]'
                            }`}
                          >
                            {layer.status}
                          </span>
                          <span className="font-mono text-xs text-[#526075]">{layer.stack}</span>
                        </div>
                        <h3 className="mt-2 flex items-center gap-2 font-display text-lg font-bold text-[#102A43]">
                          {isProposed ? (
                            <Cpu className="h-4 w-4 text-[#087E8B]" aria-hidden="true" />
                          ) : (
                            <Layers className="h-4 w-4 text-[#087E8B]" aria-hidden="true" />
                          )}
                          <span>{layer.layer}</span>
                        </h3>
                      </div>

                      <p className="text-sm leading-relaxed text-[#526075] lg:col-span-5">
                        {layer.description}
                      </p>

                      <ul className="space-y-1.5 text-xs text-[#172B4D] lg:col-span-3">
                        {layer.capabilities.map((cap) => (
                          <li key={cap} className="flex items-center gap-2">
                            <Server
                              className="h-3.5 w-3.5 shrink-0 text-[#087E8B]"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: TECHNOLOGY FOUNDATION — NVIDIA TECHNICAL SHOWCASE */}
        <section className="border-b border-[#DDE5EE] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                TECHNICAL SHOWCASE · PROPOSED FUTURE ARCHITECTURE
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                Technology Foundation — NVIDIA Technical Showcase
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526075] sm:text-base">
                Conceptual acceleration and inference components evaluated for future platform
                iterations beyond the initial PHP/Laravel and SQL release.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NVIDIA_SHOWCASE_ITEMS.map((item) => (
                <article
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-[#DDE5EE] bg-[#F4F7FA]/55 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#526075]">
                        {item.domain}
                      </span>
                      <span className="inline-flex items-center rounded border border-[#087E8B]/30 bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#087E8B]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#102A43]">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#526075] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 rounded-lg border border-[#DDE5EE] bg-[#F4F7FA] px-4 py-3 text-xs leading-relaxed text-[#526075] sm:text-sm">
              The current Caldexo web application is built on PHP/Laravel and SQL. The NVIDIA
              technologies above are presented as a technical showcase and proposed future
              architecture.
            </p>
          </div>
        </section>

        {/* SECTION 8: GOVERNANCE & ENTERPRISE READINESS */}
        <section className="border-b border-[#DDE5EE] bg-[#F4F7FA] py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                GOVERNANCE &amp; TRACEABILITY
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                Operational Controls &amp; Auditability
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526075] sm:text-base">
                Built-in access controls, resolution audit trails, and relational data validation
                keep industrial operations accountable.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {GOVERNANCE_ITEMS.map((item, index) => {
                const Icon = GOVERNANCE_ICONS[index] ?? ShieldCheck;
                return (
                  <article
                    key={item.title}
                    className="rounded-xl border border-[#DDE5EE] bg-white p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#102A43] text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#526075]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#102A43]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 9: ADVANCED TECHNOLOGY ROADMAP — Q3–Q4 PLAN */}
        <section className="relative overflow-hidden border-b border-[#1B3B5A] bg-[#102A43] py-16 text-white sm:py-20">
          <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35B7C9]">
                ADVANCED TECHNOLOGY ROADMAP — Q3–Q4 PLAN
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Planned Milestones &amp; Development Stages.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {ROADMAP_MILESTONES.map((milestone) => (
                <article
                  key={milestone.number}
                  className="rounded-xl border border-[#2B4C6F] bg-[#143352]/90 p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#35B7C9]/35 bg-[#087E8B]/20 font-mono text-xs font-bold text-[#35B7C9]">
                      {milestone.number}
                    </span>
                    <span className="inline-flex items-center rounded border border-[#35B7C9]/35 bg-[#0B2239] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#35B7C9]">
                      {milestone.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {milestone.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: INDUSTRY USE CASES */}
        <section className="border-b border-[#DDE5EE] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                  DEPLOYMENT ENVIRONMENTS
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                  Built for Plant, Edge &amp; IT Telemetry Teams
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter industry use cases"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-[#DDE5EE] bg-[#F4F7FA] p-1"
              >
                {(['All', 'Plant & Edge', 'Telemetry & IT'] as const).map((category) => {
                  const active = useCaseFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setUseCaseFilter(category)}
                      aria-pressed={active}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                        active
                          ? 'bg-[#102A43] text-white'
                          : 'text-[#526075] hover:text-[#102A43]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredUseCases.map((uc) => (
                <article
                  key={uc.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DDE5EE] bg-[#F4F7FA]/50 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#087E8B]">
                        {uc.category}
                      </span>
                      <SlidersHorizontal
                        className="h-4 w-4 text-[#526075]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#102A43]">
                      {uc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526075]">{uc.summary}</p>
                  </div>

                  <p className="mt-5 border-t border-[#DDE5EE] pt-3 font-mono text-[11px] leading-relaxed text-[#526075]">
                    {uc.sampleStreams}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 11: FINAL CTA */}
        <section className="bg-[#F4F7FA] py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#DDE5EE] bg-white p-8 shadow-[0_6px_24px_rgba(16,42,67,0.05)] sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                  START WITH STRUCTURED TELEMETRY
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
                  Explore the Caldexo Operations Workspace
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#526075] sm:text-base">
                  Review your registered data sources, measurement streams, and threshold-based
                  anomaly queues—or reach out to our engineering desk to discuss your deployment
                  requirements.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
                <a
                  href={WORKSPACE_DASHBOARD_URL}
                  aria-label="Launch Workspace (dashboard URL pending configuration)"
                  title="Workspace URL pending configuration"
                  className="inline-flex items-center gap-2 rounded-full bg-[#102A43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#087E8B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
                >
                  <span>Launch Workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/"
                  onClick={handleContactEngineering}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDE5EE] bg-[#F4F7FA] px-6 py-3 text-sm font-semibold text-[#102A43] transition-colors hover:border-[#087E8B] hover:text-[#087E8B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
                >
                  <span>Contact Engineering</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="product" />
    </div>
  );
}
