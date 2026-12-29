import React, { useMemo, useState } from 'react';
import { Eye, Plus, Search } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { EventCategory, RecordedEvent } from '../../types';
import {
  EmptyState,
  Modal,
  Pagination,
  StatusLabel,
  formatDateTime,
} from '../ui/SharedUI';

const EVENT_CATEGORIES: EventCategory[] = [
  'Telemetry Reading',
  'Threshold Breach',
  'System Heartbeat',
  'Calibration',
];

export function EventsPage() {
  const { events, sources, streams, recordEvent, settings } = useCaldexo();

  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [dateRange, setDateRange] = useState<'ALL' | '24H' | '7D'>('ALL');
  const [page, setPage] = useState(1);

  const [viewingEvent, setViewingEvent] = useState<RecordedEvent | null>(null);
  const [recordOpen, setRecordOpen] = useState(false);

  // Record Event form
  const [streamId, setStreamId] = useState(streams[0]?.id ?? '');
  const [valueInput, setValueInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<EventCategory>('Telemetry Reading');
  const [notesInput, setNotesInput] = useState('');
  const [formError, setFormError] = useState('');

  const getSourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;
  const getStreamName = (id: string) => streams.find((s) => s.id === id)?.name ?? id;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const refTime = new Date('2026-12-07T22:30:00Z').getTime();

    return events.filter((evt) => {
      const matchesSearch =
        !q ||
        evt.id.toLowerCase().includes(q) ||
        getSourceName(evt.sourceId).toLowerCase().includes(q) ||
        getStreamName(evt.streamId).toLowerCase().includes(q) ||
        evt.notes.toLowerCase().includes(q);
      const matchesSource = sourceFilter === 'ALL' || evt.sourceId === sourceFilter;
      const matchesCat = categoryFilter === 'ALL' || evt.category === categoryFilter;

      let matchesDate = true;
      if (dateRange !== 'ALL') {
        const evtTime = new Date(evt.recordedAt).getTime();
        const windowMs = dateRange === '24H' ? 24 * 3600 * 1000 : 7 * 24 * 3600 * 1000;
        matchesDate = refTime - evtTime <= windowMs;
      }

      return matchesSearch && matchesSource && matchesCat && matchesDate;
    });
  }, [events, sources, streams, search, sourceFilter, categoryFilter, dateRange]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const selectedStream = streams.find((s) => s.id === streamId);

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!selectedStream) {
      setFormError('Select a valid stream.');
      return;
    }
    const parsed = Number(valueInput);
    if (!valueInput.trim() || Number.isNaN(parsed)) {
      setFormError('Enter a valid numeric measurement value.');
      return;
    }
    recordEvent({
      sourceId: selectedStream.sourceId,
      streamId: selectedStream.id,
      value: parsed,
      category: categoryInput,
      notes: notesInput.trim(),
    });
    setRecordOpen(false);
    setValueInput('');
    setNotesInput('');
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
              placeholder="Search event ID, source, stream, notes..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            aria-label="Filter by source"
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] max-w-[190px] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Sources</option>
            {sources.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by event category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Categories</option>
            {EVENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-[#F4F7FA] rounded-md">
            {(
              [
                { id: 'ALL', label: 'All Time' },
                { id: '24H', label: 'Last 24h' },
                { id: '7D', label: 'Last 7d' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDateRange(opt.id);
                  setPage(1);
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  dateRange === opt.id
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-[#526075] hover:text-[#102A43]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setStreamId(streams[0]?.id ?? '');
            setFormError('');
            setRecordOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Record Reading
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No recorded events match your criteria"
            description="Adjust the date window, source filter, or record a new operational reading."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">Event ID</th>
                  <th className="py-3 px-4">Source / Stream</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-right">Measurement</th>
                  <th className="py-3 px-4">Recorded At</th>
                  <th className="py-3 px-4">Evaluation</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((evt) => (
                  <tr key={evt.id} className="hover:bg-[#F4F7FA]/60">
                    <td className="py-3 px-4 font-mono text-xs font-medium text-[#102A43] whitespace-nowrap">
                      {evt.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#172B4D]">{getStreamName(evt.streamId)}</p>
                      <p className="text-xs text-[#526075]">{getSourceName(evt.sourceId)}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#526075] whitespace-nowrap">
                      {evt.category}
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
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setViewingEvent(evt)}
                        aria-label={`Inspect ${evt.id}`}
                        className="p-1.5 rounded text-[#526075] hover:text-[#102A43] hover:bg-[#F4F7FA] cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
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

      {/* Record Reading Modal */}
      <Modal
        open={recordOpen}
        onClose={() => setRecordOpen(false)}
        title="Record Operational Reading"
        subtitle="New readings are evaluated automatically against enabled threshold rules."
      >
        <form onSubmit={handleRecordSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="evt-stream" className="block text-xs font-medium text-[#172B4D] mb-1">
              Target Stream
            </label>
            <select
              id="evt-stream"
              value={streamId}
              onChange={(e) => setStreamId(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
            >
              {streams.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.id} · {st.name} ({st.unit})
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="evt-val" className="block text-xs font-medium text-[#172B4D] mb-1">
                Measurement Value ({selectedStream?.unit ?? ''})
              </label>
              <input
                id="evt-val"
                type="number"
                step="any"
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                placeholder="e.g., 95.5"
                className="w-full px-3 py-2 text-sm font-mono border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>
            <div>
              <label htmlFor="evt-cat" className="block text-xs font-medium text-[#172B4D] mb-1">
                Event Category
              </label>
              <select
                id="evt-cat"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value as EventCategory)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="evt-notes" className="block text-xs font-medium text-[#172B4D] mb-1">
              Operational Notes
            </label>
            <textarea
              id="evt-notes"
              rows={2}
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              placeholder="Optional observation or shift context..."
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-[#DC2626]">
              {formError}
            </p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setRecordOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#172B4D] border border-[#DDE5EE] rounded-md hover:bg-[#F4F7FA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] cursor-pointer"
            >
              Submit Reading
            </button>
          </div>
        </form>
      </Modal>

      {/* Event Detail Modal */}
      <Modal
        open={viewingEvent !== null}
        onClose={() => setViewingEvent(null)}
        title={viewingEvent ? `Event Record · ${viewingEvent.id}` : 'Event Details'}
        subtitle={viewingEvent ? formatDateTime(viewingEvent.recordedAt) : ''}
      >
        {viewingEvent && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#DDE5EE]">
              <span className="text-[#526075]">Evaluation Status</span>
              <StatusLabel status={viewingEvent.flagged ? 'Flagged' : 'Normal'} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-[#526075]">Source</p>
                <p className="mt-1 font-medium text-[#172B4D]">
                  {getSourceName(viewingEvent.sourceId)}
                </p>
                <p className="font-mono text-xs text-[#526075]">{viewingEvent.sourceId}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526075]">Stream</p>
                <p className="mt-1 font-medium text-[#172B4D]">
                  {getStreamName(viewingEvent.streamId)}
                </p>
                <p className="font-mono text-xs text-[#526075]">{viewingEvent.streamId}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526075]">Recorded Measurement</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#102A43] tabular-nums">
                  {viewingEvent.value} {viewingEvent.unit}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526075]">Category</p>
                <p className="mt-1 text-[#172B4D]">{viewingEvent.category}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075]">Operational Context</p>
              <p className="mt-1 p-3 bg-[#F4F7FA] border border-[#DDE5EE] rounded text-[#172B4D]">
                {viewingEvent.notes}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
