import React, { useMemo, useState } from 'react';
import { Check, Eye, Search } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { AnomalyRecord, AnomalyReviewStatus, AnomalySeverity } from '../../types';
import {
  EmptyState,
  Modal,
  Pagination,
  StatusLabel,
  formatDateTime,
} from '../ui/SharedUI';

const SEVERITIES: AnomalySeverity[] = ['Critical', 'Warning', 'Advisory'];
const REVIEW_STATUSES: AnomalyReviewStatus[] = [
  'Pending Review',
  'Under Investigation',
  'Reviewed',
  'Resolved',
  'Dismissed',
];

export function AnomaliesPage() {
  const { anomalies, sources, streams, updateAnomalyStatus, settings } = useCaldexo();

  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const [inspecting, setInspecting] = useState<AnomalyRecord | null>(null);
  const [nextStatus, setNextStatus] = useState<AnomalyReviewStatus>('Reviewed');
  const [notes, setNotes] = useState('');

  const getSourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;
  const getStreamName = (id: string) => streams.find((s) => s.id === id)?.name ?? id;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return anomalies.filter((a) => {
      const matchesSearch =
        !q ||
        a.id.toLowerCase().includes(q) ||
        a.eventId.toLowerCase().includes(q) ||
        a.reason.toLowerCase().includes(q) ||
        getSourceName(a.sourceId).toLowerCase().includes(q) ||
        getStreamName(a.streamId).toLowerCase().includes(q);
      const matchesSev = severityFilter === 'ALL' || a.severity === severityFilter;
      const matchesStatus = statusFilter === 'ALL' || a.status === statusFilter;
      return matchesSearch && matchesSev && matchesStatus;
    });
  }, [anomalies, sources, streams, search, severityFilter, statusFilter]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openReviewModal = (item: AnomalyRecord) => {
    setInspecting(item);
    setNextStatus(item.status === 'Pending Review' ? 'Reviewed' : item.status);
    setNotes(item.resolutionNotes);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspecting) return;
    updateAnomalyStatus(inspecting.id, nextStatus, notes.trim());
    setInspecting(null);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search anomaly ID, event, stream, reason..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            aria-label="Filter by severity"
            value={severityFilter}
            onChange={(e) => {
              setSeverityFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Severities</option>
            {SEVERITIES.map((sv) => (
              <option key={sv} value={sv}>
                {sv}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by review status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Review Statuses</option>
            {REVIEW_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-[#526075] tabular-nums">
          {anomalies.filter((a) => a.status === 'Pending Review').length} pending review
        </p>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No anomalies match the selected filters"
            description="Flagged threshold breaches appear here when recorded values fall outside configured rules."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">Anomaly / Event</th>
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4">Stream &amp; Source</th>
                  <th className="py-3 px-4 text-right">Recorded vs Expected</th>
                  <th className="py-3 px-4">Detection Reason</th>
                  <th className="py-3 px-4">Review Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((anm) => (
                  <tr key={anm.id} className="hover:bg-[#F4F7FA]/60">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="font-mono text-xs font-semibold text-[#102A43]">{anm.id}</p>
                      <p className="font-mono text-[11px] text-[#526075]">{anm.eventId}</p>
                    </td>
                    <td className="py-3 px-4">
                      <StatusLabel status={anm.severity} />
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#172B4D]">{getStreamName(anm.streamId)}</p>
                      <p className="text-xs text-[#526075]">{getSourceName(anm.sourceId)}</p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                      <p className="font-semibold text-[#DC2626]">
                        {anm.recordedValue} {anm.unit}
                      </p>
                      <p className="text-[#526075]">Exp: {anm.expectedRange}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#526075] max-w-xs">
                      <p className="line-clamp-2">{anm.reason}</p>
                    </td>
                    <td className="py-3 px-4">
                      <StatusLabel status={anm.status} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {anm.status === 'Pending Review' && (
                          <button
                            type="button"
                            onClick={() =>
                              updateAnomalyStatus(
                                anm.id,
                                'Reviewed',
                                anm.resolutionNotes || 'Acknowledged during shift triage.'
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#087E8B] border border-[#087E8B]/40 rounded hover:bg-[#087E8B]/5 cursor-pointer whitespace-nowrap"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Mark Reviewed
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openReviewModal(anm)}
                          aria-label={`Review ${anm.id}`}
                          className="p-1.5 rounded text-[#526075] hover:text-[#102A43] hover:bg-[#F4F7FA] cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination
          page={page}
          totalPages={totalPages}
          totalItems={filtered.length}
          onPageChange={setPage}
        />
      </div>

      {/* Anomaly Detail & Status Update Modal */}
      <Modal
        open={inspecting !== null}
        onClose={() => setInspecting(null)}
        title={inspecting ? `Anomaly Review · ${inspecting.id}` : 'Anomaly Details'}
        subtitle={
          inspecting
            ? `Linked Event ${inspecting.eventId} · Detected ${formatDateTime(inspecting.detectedAt)}`
            : ''
        }
      >
        {inspecting && (
          <form onSubmit={handleSaveReview} className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4 p-3.5 bg-[#F4F7FA] border border-[#DDE5EE] rounded-md">
              <div>
                <p className="text-xs text-[#526075]">Recorded Value</p>
                <p className="mt-0.5 font-mono text-base font-semibold text-[#DC2626] tabular-nums">
                  {inspecting.recordedValue} {inspecting.unit}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#526075]">Expected Threshold</p>
                <p className="mt-0.5 font-mono text-base font-semibold text-[#102A43] tabular-nums">
                  {inspecting.expectedRange}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#526075]">Severity</p>
                <div className="mt-1">
                  <StatusLabel status={inspecting.severity} />
                </div>
              </div>
              <div>
                <p className="text-xs text-[#526075]">Last Reviewed By</p>
                <p className="mt-1 text-xs font-medium text-[#172B4D]">
                  {inspecting.reviewedBy ?? 'Unassigned'}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#526075]">Detection Reason</p>
              <p className="mt-1 text-[#172B4D]">{inspecting.reason}</p>
            </div>

            <div>
              <label htmlFor="anm-status" className="block text-xs font-medium text-[#172B4D] mb-1">
                Update Review Status
              </label>
              <select
                id="anm-status"
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value as AnomalyReviewStatus)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {REVIEW_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="anm-notes" className="block text-xs font-medium text-[#172B4D] mb-1">
                Investigation / Resolution Notes
              </label>
              <textarea
                id="anm-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Document root cause, equipment checks, or maintenance actions..."
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setInspecting(null)}
                className="px-4 py-2 text-sm font-medium text-[#172B4D] border border-[#DDE5EE] rounded-md hover:bg-[#F4F7FA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] cursor-pointer"
              >
                Save Review Update
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
