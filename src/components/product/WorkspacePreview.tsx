import { useMemo, useState } from 'react';
import { CheckCircle2, Database, FileSpreadsheet, Search, ShieldAlert } from 'lucide-react';
import { StatusLabel } from '../ui/SharedUI';
import {
  PREVIEW_ANOMALIES,
  PREVIEW_EVENTS,
  PREVIEW_SOURCES,
  type PreviewAnomalyItem,
} from './productData';

type WorkspaceTab = 'sources' | 'events' | 'anomalies';

export function WorkspacePreview() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('sources');
  const [eventQuery, setEventQuery] = useState('');
  const [anomalies, setAnomalies] = useState<PreviewAnomalyItem[]>(PREVIEW_ANOMALIES);

  const filteredEvents = useMemo(() => {
    const q = eventQuery.trim().toLowerCase();
    if (!q) return PREVIEW_EVENTS;
    return PREVIEW_EVENTS.filter(
      (evt) =>
        evt.streamName.toLowerCase().includes(q) ||
        evt.sourceRef.toLowerCase().includes(q) ||
        evt.category.toLowerCase().includes(q) ||
        evt.unit.toLowerCase().includes(q) ||
        evt.id.toLowerCase().includes(q)
    );
  }, [eventQuery]);

  const toggleReviewed = (id: string) => {
    setAnomalies((prev) =>
      prev.map((item) => (item.id === id ? { ...item, reviewed: !item.reviewed } : item))
    );
  };

  const pendingCount = anomalies.filter((item) => !item.reviewed).length;

  return (
    <div className="rounded-xl border border-[#DDE5EE] bg-white shadow-[0_8px_30px_rgba(16,42,67,0.06)] overflow-hidden">
      {/* Top Workspace Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE5EE] bg-[#F4F7FA] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#087E8B]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-wide text-[#102A43]">
            CALDEXO OPERATIONS WORKSPACE
          </span>
        </div>
        <span className="inline-flex items-center rounded-full border border-[#087E8B]/25 bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#087E8B]">
          Illustrative Workspace Preview · Sample Data
        </span>
      </div>

      {/* Interactive View Tabs */}
      <div
        role="tablist"
        aria-label="Workspace preview views"
        className="flex flex-wrap items-center gap-1.5 border-b border-[#DDE5EE] bg-white px-4 pt-3 sm:px-6"
      >
        <button
          type="button"
          role="tab"
          id="tab-sources"
          aria-selected={activeTab === 'sources'}
          aria-controls="panel-sources"
          onClick={() => setActiveTab('sources')}
          className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
            activeTab === 'sources'
              ? 'border-[#087E8B] text-[#102A43]'
              : 'border-transparent text-[#526075] hover:text-[#102A43]'
          }`}
        >
          <Database className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sources</span>
          <span className="rounded bg-[#F4F7FA] px-1.5 py-0.5 font-mono text-[11px] text-[#526075]">
            {PREVIEW_SOURCES.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-events"
          aria-selected={activeTab === 'events'}
          aria-controls="panel-events"
          onClick={() => setActiveTab('events')}
          className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
            activeTab === 'events'
              ? 'border-[#087E8B] text-[#102A43]'
              : 'border-transparent text-[#526075] hover:text-[#102A43]'
          }`}
        >
          <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Event Log</span>
          <span className="rounded bg-[#F4F7FA] px-1.5 py-0.5 font-mono text-[11px] text-[#526075]">
            {PREVIEW_EVENTS.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-anomalies"
          aria-selected={activeTab === 'anomalies'}
          aria-controls="panel-anomalies"
          onClick={() => setActiveTab('anomalies')}
          className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
            activeTab === 'anomalies'
              ? 'border-[#087E8B] text-[#102A43]'
              : 'border-transparent text-[#526075] hover:text-[#102A43]'
          }`}
        >
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Anomaly Queue</span>
          <span className="rounded bg-[#FEF2F2] px-1.5 py-0.5 font-mono text-[11px] text-[#DC2626]">
            {pendingCount} open
          </span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-4 sm:p-6">
        {activeTab === 'sources' && (
          <div id="panel-sources" role="tabpanel" aria-labelledby="tab-sources">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#526075]">
                Registered industrial devices, gateways, and application endpoints with facility tags
                and stream counts.
              </p>
              <span className="font-mono text-[11px] text-[#526075]">
                Local Sample Registry · 4 Sources
              </span>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#DDE5EE]">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-[11px] font-semibold uppercase tracking-wider text-[#526075]">
                    <th className="px-4 py-3">Source</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Facility Tag</th>
                    <th className="px-4 py-3 text-right">Streams</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE5EE] bg-white">
                  {PREVIEW_SOURCES.map((src) => (
                    <tr key={src.id} className="hover:bg-[#F4F7FA]/60 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#172B4D]">{src.name}</div>
                        <div className="font-mono text-[11px] text-[#526075]">{src.id}</div>
                      </td>
                      <td className="px-4 py-3 text-[#526075]">{src.type}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex rounded border border-[#DDE5EE] bg-[#F4F7FA] px-2 py-0.5 font-mono text-[11px] text-[#102A43]">
                          {src.facilityTag}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums font-medium text-[#172B4D]">
                        {src.streamCount}
                      </td>
                      <td className="px-4 py-3">
                        <StatusLabel status={src.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div id="panel-events" role="tabpanel" aria-labelledby="tab-events">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#526075]">
                Structured operational event records with standardized physical units and source
                references.
              </p>
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#526075]"
                  aria-hidden="true"
                />
                <label htmlFor="preview-event-search" className="sr-only">
                  Filter sample event log
                </label>
                <input
                  id="preview-event-search"
                  type="text"
                  value={eventQuery}
                  onChange={(e) => setEventQuery(e.target.value)}
                  placeholder="Filter by stream, unit, or source..."
                  className="w-full rounded-md border border-[#DDE5EE] bg-[#F4F7FA] py-1.5 pl-8 pr-3 text-xs text-[#172B4D] placeholder:text-[#526075] focus:border-[#087E8B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#DDE5EE]">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-[11px] font-semibold uppercase tracking-wider text-[#526075]">
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Stream</th>
                    <th className="px-4 py-3">Source Reference</th>
                    <th className="px-4 py-3 text-right">Recorded Value</th>
                    <th className="px-4 py-3">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE5EE] bg-white">
                  {filteredEvents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-xs text-[#526075]">
                        No sample event records match &ldquo;{eventQuery}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filteredEvents.map((evt) => (
                      <tr key={evt.id} className="hover:bg-[#F4F7FA]/60 transition-colors">
                        <td className="px-4 py-3 font-mono tabular-nums text-[#526075]">
                          {evt.timestamp}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-[#172B4D]">{evt.streamName}</span>
                          <span className="ml-2 font-mono text-[11px] text-[#526075]">
                            {evt.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#526075]">{evt.sourceRef}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#102A43]">
                          {evt.value}{' '}
                          <span className="font-normal text-[#526075]">{evt.unit}</span>
                        </td>
                        <td className="px-4 py-3">
                          <StatusLabel status={evt.state} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'anomalies' && (
          <div id="panel-anomalies" role="tabpanel" aria-labelledby="tab-anomalies">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#526075]">
                Threshold-flagged records comparing expected guardbands against recorded values.
              </p>
              <span className="font-mono text-[11px] text-[#526075]">
                Interactive local UI state only
              </span>
            </div>
            <div className="space-y-3">
              {anomalies.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col gap-3 rounded-lg border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                    item.reviewed
                      ? 'border-[#DDE5EE] bg-[#F4F7FA]/70'
                      : 'border-[#DDE5EE] bg-white'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold ${
                          item.severity === 'Critical'
                            ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]'
                            : 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]'
                        }`}
                      >
                        {item.severity}
                      </span>
                      <span className="text-sm font-semibold text-[#172B4D]">
                        {item.streamName}
                      </span>
                      <span className="font-mono text-[11px] text-[#526075]">
                        {item.id} · {item.timestamp}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#526075]">
                      <span>Source: {item.sourceRef}</span>
                      <span>Rule: {item.ruleName}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5 font-mono text-xs tabular-nums">
                      <span className="text-[#526075]">
                        Expected:{' '}
                        <strong className="font-semibold text-[#172B4D]">
                          {item.expectedRange}
                        </strong>
                      </span>
                      <span className="text-[#526075]">
                        Recorded:{' '}
                        <strong
                          className={`font-semibold ${
                            item.severity === 'Critical' ? 'text-[#DC2626]' : 'text-[#B45309]'
                          }`}
                        >
                          {item.recordedValue}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => toggleReviewed(item.id)}
                      aria-pressed={item.reviewed}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                        item.reviewed
                          ? 'border border-[#087E8B]/30 bg-[#087E8B]/10 text-[#087E8B] hover:bg-[#087E8B]/15'
                          : 'bg-[#102A43] text-white hover:bg-[#087E8B]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.reviewed ? 'Reviewed' : 'Mark as Reviewed'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
