import React, { useMemo, useState } from 'react';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { DataStream, StreamCategory, StreamStatus } from '../../types';
import {
  ConfirmDialog,
  EmptyState,
  Modal,
  Pagination,
  StatusLabel,
  formatDateTime,
} from '../ui/SharedUI';

const STREAM_CATEGORIES: StreamCategory[] = [
  'Thermal',
  'Vibration',
  'Pressure',
  'Power Load',
  'Flow Rate',
  'API Throughput',
];

const STREAM_STATUSES: StreamStatus[] = ['Active', 'Paused', 'Error'];

export function StreamsPage() {
  const { streams, sources, addStream, updateStream, deleteStream, settings } = useCaldexo();

  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingStream, setEditingStream] = useState<DataStream | null>(null);
  const [viewingStream, setViewingStream] = useState<DataStream | null>(null);
  const [deletingStream, setDeletingStream] = useState<DataStream | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [sourceId, setSourceId] = useState(sources[0]?.id ?? '');
  const [category, setCategory] = useState<StreamCategory>('Thermal');
  const [unit, setUnit] = useState('°C');
  const [intervalLabel, setIntervalLabel] = useState('Every 15s');
  const [status, setStatus] = useState<StreamStatus>('Active');
  const [formError, setFormError] = useState('');

  const getSourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return streams.filter((st) => {
      const matchesSearch =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.id.toLowerCase().includes(q) ||
        getSourceName(st.sourceId).toLowerCase().includes(q);
      const matchesSource = sourceFilter === 'ALL' || st.sourceId === sourceFilter;
      const matchesCategory = categoryFilter === 'ALL' || st.category === categoryFilter;
      const matchesStatus = statusFilter === 'ALL' || st.status === statusFilter;
      return matchesSearch && matchesSource && matchesCategory && matchesStatus;
    });
  }, [streams, sources, search, sourceFilter, categoryFilter, statusFilter]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreateModal = () => {
    setEditingStream(null);
    setName('');
    setDescription('');
    setSourceId(sources[0]?.id ?? '');
    setCategory('Thermal');
    setUnit('°C');
    setIntervalLabel('Every 15s');
    setStatus('Active');
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (st: DataStream) => {
    setEditingStream(st);
    setName(st.name);
    setDescription(st.description);
    setSourceId(st.sourceId);
    setCategory(st.category);
    setUnit(st.unit);
    setIntervalLabel(st.intervalLabel);
    setStatus(st.status);
    setFormError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim() || !description.trim() || !sourceId || !unit.trim()) {
      setFormError('Please provide stream name, description, associated source, and measurement unit.');
      return;
    }
    if (editingStream) {
      updateStream(editingStream.id, {
        name: name.trim(),
        description: description.trim(),
        sourceId,
        category,
        unit: unit.trim(),
        intervalLabel: intervalLabel.trim() || 'Every 30s',
        status,
      });
    } else {
      addStream({
        name: name.trim(),
        description: description.trim(),
        sourceId,
        category,
        unit: unit.trim(),
        intervalLabel: intervalLabel.trim() || 'Every 30s',
        status,
      });
    }
    setFormOpen(false);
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
              placeholder="Search streams or sources..."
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
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] max-w-[200px] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Sources</option>
            {sources.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Categories</option>
            {STREAM_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Statuses</option>
            {STREAM_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create New Stream
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No data streams found"
            description="Adjust your filters or create a stream linked to a registered source."
            actionLabel="Create New Stream"
            onAction={openCreateModal}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Stream Name</th>
                  <th className="py-3 px-4">Associated Source</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Unit / Interval</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((st) => (
                  <tr key={st.id} className="hover:bg-[#F4F7FA]/60">
                    <td className="py-3 px-4 font-mono text-xs font-medium text-[#102A43] whitespace-nowrap">
                      {st.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#172B4D]">{st.name}</p>
                      <p className="text-xs text-[#526075] line-clamp-1 max-w-sm">
                        {st.description}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#172B4D]">
                      <span className="font-medium">{getSourceName(st.sourceId)}</span>
                      <span className="block font-mono text-[#526075]">{st.sourceId}</span>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#172B4D] whitespace-nowrap">
                      {st.category}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#526075] whitespace-nowrap">
                      {st.unit} · {st.intervalLabel}
                    </td>
                    <td className="py-3 px-4">
                      <StatusLabel status={st.status} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setViewingStream(st)}
                          aria-label={`View ${st.name}`}
                          className="p-1.5 rounded text-[#526075] hover:text-[#102A43] hover:bg-[#F4F7FA] cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(st)}
                          aria-label={`Edit ${st.name}`}
                          className="p-1.5 rounded text-[#526075] hover:text-[#087E8B] hover:bg-[#F4F7FA] cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingStream(st)}
                          aria-label={`Delete ${st.name}`}
                          className="p-1.5 rounded text-[#526075] hover:text-[#DC2626] hover:bg-[#F4F7FA] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Create / Edit Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingStream ? `Edit Stream · ${editingStream.id}` : 'Create Data Stream'}
        subtitle="Associate a measurement stream with an existing data source."
      >
        <form onSubmit={handleSave} className="space-y-4" noValidate>
          <div>
            <label htmlFor="str-name" className="block text-xs font-medium text-[#172B4D] mb-1">
              Stream Name
            </label>
            <input
              id="str-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Exhaust Manifold Temperature"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div>
            <label htmlFor="str-source" className="block text-xs font-medium text-[#172B4D] mb-1">
              Associated Data Source
            </label>
            <select
              id="str-source"
              value={sourceId}
              onChange={(e) => setSourceId(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
            >
              {sources.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} · {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="str-cat" className="block text-xs font-medium text-[#172B4D] mb-1">
                Stream Category
              </label>
              <select
                id="str-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as StreamCategory)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {STREAM_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="str-status" className="block text-xs font-medium text-[#172B4D] mb-1">
                Stream Status
              </label>
              <select
                id="str-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as StreamStatus)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {STREAM_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="str-unit" className="block text-xs font-medium text-[#172B4D] mb-1">
                Measurement Unit
              </label>
              <input
                id="str-unit"
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="°C, bar, kW, mm/s"
                className="w-full px-3 py-2 text-sm font-mono border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>
            <div>
              <label htmlFor="str-interval" className="block text-xs font-medium text-[#172B4D] mb-1">
                Sampling Interval
              </label>
              <input
                id="str-interval"
                type="text"
                value={intervalLabel}
                onChange={(e) => setIntervalLabel(e.target.value)}
                placeholder="Every 15s"
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="str-desc" className="block text-xs font-medium text-[#172B4D] mb-1">
              Description
            </label>
            <textarea
              id="str-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what telemetry signal this stream captures."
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
              onClick={() => setFormOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#172B4D] border border-[#DDE5EE] rounded-md hover:bg-[#F4F7FA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] cursor-pointer"
            >
              {editingStream ? 'Save Changes' : 'Create Stream'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Stream Details Modal */}
      <Modal
        open={viewingStream !== null}
        onClose={() => setViewingStream(null)}
        title={viewingStream?.name ?? 'Stream Details'}
        subtitle={viewingStream ? `${viewingStream.id} · ${viewingStream.category}` : ''}
      >
        {viewingStream && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#DDE5EE]">
              <span className="text-[#526075]">Status</span>
              <StatusLabel status={viewingStream.status} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075]">Description</p>
              <p className="mt-1 text-[#172B4D]">{viewingStream.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-[#526075]">Associated Source</p>
                <p className="mt-1 font-medium text-[#172B4D]">
                  {getSourceName(viewingStream.sourceId)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526075]">Unit &amp; Interval</p>
                <p className="mt-1 font-mono text-xs text-[#172B4D]">
                  {viewingStream.unit} · {viewingStream.intervalLabel}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526075]">Created</p>
                <p className="mt-1 font-mono text-xs text-[#172B4D]">
                  {formatDateTime(viewingStream.createdAt)}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={deletingStream !== null}
        title="Delete Data Stream"
        message={`Are you sure you want to delete "${deletingStream?.name}" (${deletingStream?.id})?`}
        onConfirm={() => {
          if (deletingStream) {
            deleteStream(deletingStream.id);
            setDeletingStream(null);
          }
        }}
        onCancel={() => setDeletingStream(null)}
      />
    </div>
  );
}
