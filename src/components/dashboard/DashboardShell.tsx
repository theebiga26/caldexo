import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  ClipboardList,
  Database,
  GitBranch,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldAlert,
  Sliders,
  Users,
  X,
} from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { DashboardPage } from '../../types';
import { CaldexoBrandMark } from '../ui/SharedUI';

const AVATAR_IMG = '/src/assets/images/avatar_operations_lead_1796711303571.jpg';

const NAV_GROUPS: {
  label: string;
  items: { id: DashboardPage; label: string; Icon: React.ComponentType<{ className?: string }> }[];
}[] = [
  {
    label: 'Monitoring',
    items: [
      { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
      { id: 'events', label: 'Events', Icon: Activity },
      { id: 'anomalies', label: 'Anomalies', Icon: ShieldAlert },
      { id: 'reports', label: 'Reports', Icon: BarChart3 },
    ],
  },
  {
    label: 'Configuration',
    items: [
      { id: 'sources', label: 'Sources', Icon: Database },
      { id: 'streams', label: 'Streams', Icon: GitBranch },
      { id: 'rules', label: 'Rules', Icon: Sliders },
    ],
  },
  {
    label: 'Administration',
    items: [
      { id: 'users', label: 'Users', Icon: Users },
      { id: 'activity-logs', label: 'Activity Logs', Icon: ClipboardList },
      { id: 'settings', label: 'Settings', Icon: Settings },
    ],
  },
];

const PAGE_TITLES: Record<DashboardPage, { title: string; subtitle: string }> = {
  overview: {
    title: 'Operational Overview',
    subtitle: 'Centralized summary of registered sources, stream activity, and flagged anomalies.',
  },
  sources: {
    title: 'Data Source Management',
    subtitle: 'Register and organize connected industrial controllers, gateways, and webhooks.',
  },
  streams: {
    title: 'Stream Management',
    subtitle: 'Define measurement streams, engineering units, and source associations.',
  },
  events: {
    title: 'Event Management',
    subtitle: 'Search, filter, and inspect timestamped operational readings across streams.',
  },
  anomalies: {
    title: 'Anomaly Review',
    subtitle: 'Investigate unusual values, update review statuses, and record resolution notes.',
  },
  rules: {
    title: 'Rule Configuration',
    subtitle: 'Configure minimum and maximum threshold rules to flag out-of-bounds readings.',
  },
  reports: {
    title: 'Reports & Analytics',
    subtitle: 'Historical event summaries, source performance, and exportable CSV reports.',
  },
  users: {
    title: 'User Management',
    subtitle: 'Manage platform operators, role assignments, and account access states.',
  },
  'activity-logs': {
    title: 'Activity Logs',
    subtitle: 'Chronological audit history of administrative and operator actions.',
  },
  settings: {
    title: 'Application Settings',
    subtitle: 'Update profile information, password credentials, and notification preferences.',
  },
};

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const {
    currentUser,
    dashboardPage,
    setDashboardPage,
    setAppView,
    logout,
    anomalies,
  } = useCaldexo();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingAnomaliesCount = anomalies.filter(
    (a) => a.status === 'Pending Review' || a.status === 'Under Investigation'
  ).length;

  const pageMeta = PAGE_TITLES[dashboardPage];

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full">
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
        <button
          type="button"
          onClick={() => setDashboardPage('overview')}
          className="cursor-pointer whitespace-nowrap"
        >
          <CaldexoBrandMark light />
        </button>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation drawer"
          className="lg:hidden p-1.5 text-[#CBD5E1] hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Workspace navigation" className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map(({ id, label, Icon }) => {
                const active = dashboardPage === id;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDashboardPage(id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#087E8B] text-white'
                          : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{label}</span>
                      </span>
                      {id === 'anomalies' && pendingAnomaliesCount > 0 && (
                        <span className="font-mono text-xs tabular-nums text-[#35B7C9]">
                          {pendingAnomaliesCount}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1">
        <button
          type="button"
          onClick={() => setAppView('landing')}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-[#CBD5E1] hover:bg-white/10 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <Globe className="w-4 h-4 shrink-0" />
          Public Website
        </button>
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-[#CBD5E1] hover:bg-white/10 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[256px] shrink-0 bg-[#102A43] text-white sticky top-0 h-screen">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#102A43]/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-[264px] bg-[#102A43] text-white h-full">
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb on left, Operator Profile + Action on right */}
        <header className="sticky top-0 z-30 bg-white border-b border-[#DDE5EE] h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-md text-[#102A43] hover:bg-[#F4F7FA] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-[#526075] hidden sm:inline">Workspace</span>
              <span className="text-[#94A3B8] hidden sm:inline">/</span>
              <span className="font-display font-semibold text-[#102A43] truncate">
                {pageMeta.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setDashboardPage('settings')}
              className="flex items-center gap-2.5 py-1 px-2 rounded-md hover:bg-[#F4F7FA] transition-colors cursor-pointer"
            >
              <img
                src={AVATAR_IMG}
                alt={currentUser?.fullName ?? 'Operator profile'}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-[#DDE5EE]"
              />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-[#172B4D] leading-tight whitespace-nowrap">
                  {currentUser?.fullName ?? 'Elena Rostova'}
                </p>
                <p className="text-[11px] text-[#526075] leading-tight whitespace-nowrap">
                  {currentUser?.role ?? 'Operations Lead'}
                </p>
              </div>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#102A43]">
              {pageMeta.title}
            </h1>
            <p className="mt-1 text-sm text-[#526075]">{pageMeta.subtitle}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
