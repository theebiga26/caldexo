import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { WEEKLY_EVENT_SERIES } from '../../data/initialData';
import { EventCategory } from '../../types';
import { EventVolumeChart, HorizontalDistributionBar } from '../ui/Charts';
import { StatusLabel, formatDateTime } from '../ui/SharedUI';

const CATEGORIES: EventCategory[] = [
  'Telemetry Reading',
  'Threshold Breach',
  'System Heartbeat',
  'Calibration',
];

export function ReportsPage() {
  const { events, sources, streams, anomalies, pushToast } = useCaldexo();

  const [dateRange, setDateRange] = useState<'7D' | '24H' | 'ALL'>('7D');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const getSourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;
  const getStreamName = (id: string) => streams.find((s) => s.id === id)?.name ?? id;

  const filteredEvents = useMemo(() => {
    const refTime = new Date('2026-12-07T22:30:00Z').getTime();
    return events.filter((evt) => {
      const matchesCat = categoryFilter === 'ALL' || evt.category === categoryFilter;
      let matchesDate = true;
      if (dateRange !== 'ALL') {
        const evtTime = new Date(evt.recordedAt).getTime();
        const ms = dateRange === '24H' ? 24 * 3600 * 1000 : 7 * 24 * 3600 * 1000;
        matchesDate = refTime - evtTime <= ms;
      }
      return matchesCat && matchesDate;
    });
  }, [events, dateRange, categoryFilter]);

  const sourceSummaries = useMemo(() => {
    return sources.map((src) => {
      const srcEvents = filteredEvents.filter((e) => e.sourceId === src.id);
      const srcAnomalies = anomalies.filter((a) => a.sourceId === src.id);
      const streamCount = streams.filter((s) => s.sourceId === src.id).length;
      return {
        id: src.id,
        name: src.name,
        status: src.status,
        streamCount,
        eventCount: srcEvents.length,
        anomalyCount: srcAnomalies.length,
      };
    });
  }, [sources, streams, filteredEvents, anomalies]);

  const severityDistribution = [
    {
      label: 'Critical',
      count: anomalies.filter((a) => a.severity === 'Critical').length,
      color: '#DC2626',
    },
    {
      label: 'Warning',
      count: anomalies.filter((a) => a.severity === 'Warning').length,
      color: '#F59E0B',
    },
    {
      label: 'Advisory',
      count: anomalies.filter((a) => a.severity === 'Advisory').length,
      color: '#087E8B',
    },
  ];

  const handleDownloadCsv = () => {
    const header = ['Event ID', 'Source', 'Stream', 'Category', 'Value', 'Unit', 'Flagged', 'Recorded At', 'Notes'];
    const rows = filteredEvents.map((e) => [
      e.id,
      `"${getSourceName(e.sourceId).replace(/"/g, '""')}"`,
      `"${getStreamName(e.streamId).replace(/"/g, '""')}"`,
      e.category,
      String(e.value),
      e.unit,
      e.flagged ? 'Yes' : 'No',
      e.recordedAt,
      `"${e.notes.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `caldexo-operational-report-${dateRange.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    pushToast({
      title: 'Report downloaded',
      description: `Exported ${filteredEvents.length} event records to CSV.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      {/* Filter & Export Bar */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#F4F7FA] rounded-md">
            {(
              [
                { id: '24H', label: 'Last 24 Hours' },
                { id: '7D', label: 'Last 7 Days' },
                { id: 'ALL', label: 'All Recorded' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDateRange(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  dateRange === opt.id
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-[#526075] hover:text-[#102A43]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by event category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Event Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          Download Report (CSV)
        </button>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-[#DDE5EE] rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            Event Activity Trend
          </h2>
          <p className="text-xs text-[#526075] mb-4">
            Daily recorded operational volume and flagged anomaly counts
          </p>
          <EventVolumeChart data={WEEKLY_EVENT_SERIES} />
        </div>

        <div className="lg:col-span-4 bg-white border border-[#DDE5EE] rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            Anomaly Severity Distribution
          </h2>
          <p className="text-xs text-[#526075] mb-6">
            Proportion of flagged events by configured rule severity
          </p>
          <HorizontalDistributionBar items={severityDistribution} />
        </div>
      </div>

      {/* Source Performance Summary */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-[#DDE5EE]">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            Source Performance Summary
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                <th className="py-3 px-4">Source ID</th>
                <th className="py-3 px-4">Source Name</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Streams</th>
                <th className="py-3 px-4 text-right">Filtered Events</th>
                <th className="py-3 px-4 text-right">Anomalies</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE5EE]">
              {sourceSummaries.map((row) => (
                <tr key={row.id} className="hover:bg-[#F4F7FA]/60">
                  <td className="py-3 px-4 font-mono text-xs text-[#102A43]">{row.id}</td>
                  <td className="py-3 px-4 font-medium text-[#172B4D]">{row.name}</td>
                  <td className="py-3 px-4">
                    <StatusLabel status={row.status} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                    {row.streamCount}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs tabular-nums">
                    {row.eventCount}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs font-semibold text-[#DC2626] tabular-nums">
                    {row.anomalyCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Historical Event Reports Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-[#DDE5EE] flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            Historical Event Report ({filteredEvents.length} records)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                <th className="py-3 px-4">Event</th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">Stream</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Value</th>
                <th className="py-3 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE5EE]">
              {filteredEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-[#F4F7FA]/60">
                  <td className="py-2.5 px-4 font-mono text-xs text-[#102A43]">{evt.id}</td>
                  <td className="py-2.5 px-4 text-xs text-[#172B4D]">
                    {getSourceName(evt.sourceId)}
                  </td>
                  <td className="py-2.5 px-4 text-xs text-[#526075]">
                    {getStreamName(evt.streamId)}
                  </td>
                  <td className="py-2.5 px-4 text-xs text-[#526075]">{evt.category}</td>
                  <td className="py-2.5 px-4 text-right font-mono text-xs font-semibold text-[#172B4D] tabular-nums">
                    {evt.value} {evt.unit}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-xs text-[#526075] tabular-nums">
                    {formatDateTime(evt.recordedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
