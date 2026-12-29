import React, { useMemo, useState } from 'react';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { DataSource, SourceStatus, SourceType } from '../../types';
import {
  ConfirmDialog,
  EmptyState,
  Modal,
  Pagination,
  StatusLabel,
  formatDateTime,
} from '../ui/SharedUI';

const SOURCE_TYPES: SourceType[] = [
  'PLC Controller',
  'Industrial Gateway',
  'SCADA Bridge',
  'Environmental Sensor',
  'Application Webhook',
];

const SOURCE_STATUSES: SourceStatus[] = ['Active', 'Maintenance', 'Inactive'];

export function SourcesPage() {
  const { sources, streams, addSource, updateSource, deleteSource, settings } = useCaldexo();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<DataSource | null>(null);
  const [viewingSource, setViewingSource] = useState<DataSource | null>(null);
  const [deletingSource, setDeletingSource] = useState<DataSource | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<SourceType>('PLC Controller');
  const [endpoint, setEndpoint] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState<SourceStatus>('Active');
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sources.filter((s) => {
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q);
      const matchesType = typeFilter === 'ALL' || s.type === typeFilter;
      const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [sources, search, typeFilter, statusFilter]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreateModal = () => {
    setEditingSource(null);
    setName('');
    setDescription('');
    setType('PLC Controller');
    setEndpoint('');
    setLocation('');
    setStatus('Active');
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (src: DataSource) => {
    setEditingSource(src);
    setName(src.name);
    setDescription(src.description);
    setType(src.type);
    setEndpoint(src.endpoint);
    setLocation(src.location);
    setStatus(src.status);
    setFormError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim() || !description.trim() || !endpoint.trim() || !location.trim()) {
      setFormError('Please fill in source name, description, endpoint, and location.');
      return;
    }
    if (editingSource) {
      updateSource(editingSource.id, {
        name: name.trim(),
        description: description.trim(),
        type,
        endpoint: endpoint.trim(),
        location: location.trim(),
        status,
      });
    } else {
      addSource({
        name: name.trim(),
        description: description.trim(),
        type,
        endpoint: endpoint.trim(),
        location: location.trim(),
        status,
      });
    }
    setFormOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search sources by name, ID, or facility..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            aria-label="Filter by source type"
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Types</option>
            {SOURCE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by source status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Statuses</option>
            {SOURCE_STATUSES.map((st) => (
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
          Add New Source
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No data sources match your filters"
            description="Adjust your search query or register a new industrial data source."
            actionLabel="Add New Source"
            onAction={openCreateModal}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Source Name</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Streams</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((src) => {
                  const linkedStreams = streams.filter((st) => st.sourceId === src.id).length;
                  return (
                    <tr key={src.id} className="hover:bg-[#F4F7FA]/60">
                      <td className="py-3 px-4 font-mono text-xs font-medium text-[#102A43] whitespace-nowrap">
                        {src.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#172B4D]">{src.name}</p>
                        <p className="text-xs text-[#526075] line-clamp-1 max-w-md">
                          {src.description}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#172B4D] whitespace-nowrap">
                        {src.type}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#526075]">{src.location}</td>
                      <td className="py-3 px-4 font-mono text-xs text-[#172B4D] tabular-nums">
                        {linkedStreams}
                      </td>
                      <td className="py-3 px-4">
                        <StatusLabel status={src.status} />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setViewingSource(src)}
                            aria-label={`View ${src.name}`}
                            className="p-1.5 rounded text-[#526075] hover:text-[#102A43] hover:bg-[#F4F7FA] cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(src)}
                            aria-label={`Edit ${src.name}`}
                            className="p-1.5 rounded text-[#526075] hover:text-[#087E8B] hover:bg-[#F4F7FA] cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingSource(src)}
                            aria-label={`Delete ${src.name}`}
                            className="p-1.5 rounded text-[#526075] hover:text-[#DC2626] hover:bg-[#F4F7FA] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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

      {/* Add / Edit Source Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingSource ? `Edit Data Source · ${editingSource.id}` : 'Register New Data Source'}
        subtitle="Maintain source identity, protocol endpoint, and operational status."
      >
        <form onSubmit={handleSave} className="space-y-4" noValidate>
          <div>
            <label htmlFor="src-name" className="block text-xs font-medium text-[#172B4D] mb-1">
              Source Name
            </label>
            <input
              id="src-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Turbine Bay B — PLC Cluster"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="src-type" className="block text-xs font-medium text-[#172B4D] mb-1">
                Source Type
              </label>
              <select
                id="src-type"
                value={type}
                onChange={(e) => setType(e.target.value as SourceType)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {SOURCE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="src-status" className="block text-xs font-medium text-[#172B4D] mb-1">
                Status
              </label>
              <select
                id="src-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as SourceStatus)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {SOURCE_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="src-endpoint" className="block text-xs font-medium text-[#172B4D] mb-1">
              Endpoint / Connection URI
            </label>
            <input
              id="src-endpoint"
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              placeholder="opc.tcp://facility.caldexo.internal:4840"
              className="w-full px-3 py-2 text-sm font-mono border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div>
            <label htmlFor="src-location" className="block text-xs font-medium text-[#172B4D] mb-1">
              Facility / Location
            </label>
            <input
              id="src-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Munich Assembly Facility · Hall 3"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div>
            <label htmlFor="src-desc" className="block text-xs font-medium text-[#172B4D] mb-1">
              Description
            </label>
            <textarea
              id="src-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the equipment or application monitored by this source."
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
              {editingSource ? 'Save Changes' : 'Register Source'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Source Details Modal */}
      <Modal
        open={viewingSource !== null}
        onClose={() => setViewingSource(null)}
        title={viewingSource?.name ?? 'Source Details'}
        subtitle={viewingSource ? `${viewingSource.id} · ${viewingSource.type}` : ''}
      >
        {viewingSource && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#DDE5EE]">
              <span className="text-[#526075]">Operational Status</span>
              <StatusLabel status={viewingSource.status} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075]">Description</p>
              <p className="mt-1 text-[#172B4D]">{viewingSource.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-[#526075]">Location</p>
                <p className="mt-1 text-[#172B4D]">{viewingSource.location}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#526075]">Last Event Recorded</p>
                <p className="mt-1 font-mono text-xs text-[#172B4D] tabular-nums">
                  {formatDateTime(viewingSource.lastEventAt)}
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075]">Endpoint URI</p>
              <p className="mt-1 font-mono text-xs bg-[#F4F7FA] p-2.5 rounded border border-[#DDE5EE] break-all">
                {viewingSource.endpoint}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075] mb-2">
                Associated Streams ({streams.filter((st) => st.sourceId === viewingSource.id).length})
              </p>
              <div className="space-y-1.5">
                {streams
                  .filter((st) => st.sourceId === viewingSource.id)
                  .map((st) => (
                    <div
                      key={st.id}
                      className="flex items-center justify-between px-3 py-2 bg-[#F4F7FA] rounded border border-[#DDE5EE] text-xs"
                    >
                      <span className="font-medium text-[#172B4D]">
                        {st.name} <span className="font-mono text-[#526075]">({st.unit})</span>
                      </span>
                      <StatusLabel status={st.status} />
                    </div>
                  ))}
                {streams.filter((st) => st.sourceId === viewingSource.id).length === 0 && (
                  <p className="text-xs text-[#526075]">No streams linked to this source yet.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deletingSource !== null}
        title="Delete Data Source"
        message={`Are you sure you want to remove "${deletingSource?.name}" (${deletingSource?.id})? Any streams directly associated with this source will also be removed.`}
        onConfirm={() => {
          if (deletingSource) {
            deleteSource(deletingSource.id);
            setDeletingSource(null);
          }
        }}
        onCancel={() => setDeletingSource(null)}
      />
    </div>
  );
}
