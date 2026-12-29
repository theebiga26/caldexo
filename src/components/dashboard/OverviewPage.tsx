import { ArrowRight } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { WEEKLY_EVENT_SERIES } from '../../data/initialData';
import { EventVolumeChart, HorizontalDistributionBar } from '../ui/Charts';
import { StatusLabel, formatDateTime } from '../ui/SharedUI';

export function OverviewPage() {
  const { sources, streams, events, anomalies, setDashboardPage } = useCaldexo();

  const activeStreamsCount = streams.filter((s) => s.status === 'Active').length;
  const activeSourcesCount = sources.filter((s) => s.status === 'Active').length;
  const openAnomaliesCount = anomalies.filter(
    (a) => a.status === 'Pending Review' || a.status === 'Under Investigation'
  ).length;

  const anomalyBreakdown = [
    {
      label: 'Pending Review',
      count: anomalies.filter((a) => a.status === 'Pending Review').length,
      color: '#F59E0B',
    },
    {
      label: 'Under Investigation',
      count: anomalies.filter((a) => a.status === 'Under Investigation').length,
      color: '#087E8B',
    },
    {
      label: 'Reviewed',
      count: anomalies.filter((a) => a.status === 'Reviewed').length,
      color: '#35B7C9',
    },
    {
      label: 'Resolved',
      count: anomalies.filter((a) => a.status === 'Resolved').length,
      color: '#16A34A',
    },
  ];

  const getSourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;
  const getStreamName = (id: string) => streams.find((s) => s.id === id)?.name ?? id;

  return (
    <div className="space-y-6">
      {/* KPI Summary Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setDashboardPage('sources')}
          className="text-left bg-white border border-[#DDE5EE] rounded-lg p-5 hover:border-[#087E8B] transition-colors cursor-pointer"
        >
          <p className="text-xs font-medium text-[#526075]">Total Registered Sources</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#102A43] tabular-nums">
            {sources.length}
          </p>
          <p className="mt-2 text-xs text-[#16A34A] tabular-nums">
            {activeSourcesCount} active · {sources.length - activeSourcesCount} maintenance/inactive
          </p>
        </button>

        <button
          type="button"
          onClick={() => setDashboardPage('streams')}
          className="text-left bg-white border border-[#DDE5EE] rounded-lg p-5 hover:border-[#087E8B] transition-colors cursor-pointer"
        >
          <p className="text-xs font-medium text-[#526075]">Total Active Streams</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#102A43] tabular-nums">
            {activeStreamsCount}
          </p>
          <p className="mt-2 text-xs text-[#526075] tabular-nums">
            Out of {streams.length} configured streams
          </p>
        </button>

        <button
          type="button"
          onClick={() => setDashboardPage('events')}
          className="text-left bg-white border border-[#DDE5EE] rounded-lg p-5 hover:border-[#087E8B] transition-colors cursor-pointer"
        >
          <p className="text-xs font-medium text-[#526075]">Total Recorded Events</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#102A43] tabular-nums">
            {events.length}
          </p>
          <p className="mt-2 text-xs text-[#526075] tabular-nums">
            {events.filter((e) => e.flagged).length} threshold breaches logged
          </p>
        </button>

        <button
          type="button"
          onClick={() => setDashboardPage('anomalies')}
          className="text-left bg-white border border-[#DDE5EE] rounded-lg p-5 hover:border-[#087E8B] transition-colors cursor-pointer"
        >
          <p className="text-xs font-medium text-[#526075]">Total Flagged Anomalies</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#DC2626] tabular-nums">
            {anomalies.length}
          </p>
          <p className="mt-2 text-xs text-[#D97706] tabular-nums">
            {openAnomaliesCount} awaiting review or investigation
          </p>
        </button>
      </section>

      {/* Charts Row */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-[#DDE5EE] rounded-lg p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-[#102A43]">
                Event Volume &amp; Anomaly Activity
              </h2>
              <p className="text-xs text-[#526075]">
                7-day operational event ingestion with flagged threshold markers
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDashboardPage('reports')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>Full Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <EventVolumeChart data={WEEKLY_EVENT_SERIES} />
        </div>

        <div className="lg:col-span-4 bg-white border border-[#DDE5EE] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-[#102A43]">
              Anomaly Status Summary
            </h2>
            <p className="text-xs text-[#526075] mb-6">
              Distribution across triage and resolution stages
            </p>
            <HorizontalDistributionBar items={anomalyBreakdown} />
          </div>

          <div className="mt-6 pt-4 border-t border-[#DDE5EE] flex items-center justify-between">
            <span className="text-xs text-[#526075]">
              {anomalies.filter((a) => a.severity === 'Critical').length} Critical ·{' '}
              {anomalies.filter((a) => a.severity === 'Warning').length} Warning
            </span>
            <button
              type="button"
              onClick={() => setDashboardPage('anomalies')}
              className="text-xs font-semibold text-[#087E8B] hover:underline cursor-pointer whitespace-nowrap"
            >
              Review Queue
            </button>
          </div>
        </div>
      </section>

      {/* Source Activity Overview & Recent Event Activity */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[#DDE5EE] flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[#102A43]">
              Source Activity Overview
            </h2>
            <button
              type="button"
              onClick={() => setDashboardPage('sources')}
              className="text-xs font-semibold text-[#087E8B] hover:underline cursor-pointer"
            >
              Manage Sources
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-2.5 px-4">Source</th>
                  <th className="py-2.5 px-4">Streams</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {sources.slice(0, 5).map((source) => {
                  const streamCount = streams.filter((st) => st.sourceId === source.id).length;
                  return (
                    <tr key={source.id} className="hover:bg-[#F4F7FA]/60">
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#172B4D]">{source.name}</p>
                        <p className="text-xs text-[#526075]">{source.type}</p>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#172B4D] tabular-nums">
                        {streamCount}
                      </td>
                      <td className="py-3 px-4">
                        <StatusLabel status={source.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[#DDE5EE] flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[#102A43]">
              Recent Event Activity
            </h2>
            <button
              type="button"
              onClick={() => setDashboardPage('events')}
              className="text-xs font-semibold text-[#087E8B] hover:underline cursor-pointer"
            >
              All Events
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-2.5 px-4">Event</th>
                  <th className="py-2.5 px-4">Stream / Source</th>
                  <th className="py-2.5 px-4 text-right">Value</th>
                  <th className="py-2.5 px-4">Recorded</th>
                  <th className="py-2.5 px-4">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {events.slice(0, 6).map((evt) => (
                  <tr key={evt.id} className="hover:bg-[#F4F7FA]/60">
                    <td className="py-3 px-4 font-mono text-xs font-medium text-[#102A43]">
                      {evt.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#172B4D]">{getStreamName(evt.streamId)}</p>
                      <p className="text-xs text-[#526075]">{getSourceName(evt.sourceId)}</p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs font-semibold text-[#172B4D] tabular-nums whitespace-nowrap">
                      {evt.value} {evt.unit}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#526075] tabular-nums whitespace-nowrap">
                      {formatDateTime(evt.recordedAt)}
                    </td>
                    <td className="py-3 px-4">
                      <StatusLabel status={evt.flagged ? 'Flagged' : 'Normal'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
