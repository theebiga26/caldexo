import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { ThresholdRule } from '../../types';
import {
  ConfirmDialog,
  EmptyState,
  Modal,
  Pagination,
  StatusLabel,
} from '../ui/SharedUI';

export function RulesPage() {
  const {
    rules,
    sources,
    streams,
    addRule,
    updateRule,
    toggleRuleEnabled,
    deleteRule,
    settings,
  } = useCaldexo();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ENABLED' | 'DISABLED'>('ALL');
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<ThresholdRule | null>(null);
  const [deletingRule, setDeletingRule] = useState<ThresholdRule | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [streamId, setStreamId] = useState(streams[0]?.id ?? '');
  const [minThreshold, setMinThreshold] = useState('');
  const [maxThreshold, setMaxThreshold] = useState('');
  const [severity, setSeverity] = useState<'Warning' | 'Critical'>('Warning');
  const [enabled, setEnabled] = useState(true);
  const [formError, setFormError] = useState('');

  const getSourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;
  const getStream = (id: string) => streams.find((s) => s.id === id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rules.filter((r) => {
      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'ENABLED' && r.enabled) ||
        (statusFilter === 'DISABLED' && !r.enabled);
      return matchesSearch && matchesStatus;
    });
  }, [rules, search, statusFilter]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreateModal = () => {
    setEditingRule(null);
    setName('');
    setDescription('');
    setStreamId(streams[0]?.id ?? '');
    setMinThreshold('0');
    setMaxThreshold('100');
    setSeverity('Warning');
    setEnabled(true);
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (rule: ThresholdRule) => {
    setEditingRule(rule);
    setName(rule.name);
    setDescription(rule.description);
    setStreamId(rule.streamId);
    setMinThreshold(String(rule.minThreshold));
    setMaxThreshold(String(rule.maxThreshold));
    setSeverity(rule.severity);
    setEnabled(rule.enabled);
    setFormError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const targetStream = getStream(streamId);
    if (!name.trim() || !description.trim() || !targetStream) {
      setFormError('Please provide a rule name, description, and associated stream.');
      return;
    }
    const min = Number(minThreshold);
    const max = Number(maxThreshold);
    if (Number.isNaN(min) || Number.isNaN(max)) {
      setFormError('Minimum and maximum thresholds must be valid numbers.');
      return;
    }
    if (min >= max) {
      setFormError('Minimum threshold must be strictly less than maximum threshold.');
      return;
    }
    if (editingRule) {
      updateRule(editingRule.id, {
        name: name.trim(),
        description: description.trim(),
        sourceId: targetStream.sourceId,
        streamId: targetStream.id,
        minThreshold: min,
        maxThreshold: max,
        severity,
        enabled,
      });
    } else {
      addRule({
        name: name.trim(),
        description: description.trim(),
        sourceId: targetStream.sourceId,
        streamId: targetStream.id,
        minThreshold: min,
        maxThreshold: max,
        severity,
        enabled,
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
              placeholder="Search rules by name or ID..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            aria-label="Filter by rule state"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'ALL' | 'ENABLED' | 'DISABLED');
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Rules</option>
            <option value="ENABLED">Enabled</option>
            <option value="DISABLED">Disabled</option>
          </select>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create New Rule
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No threshold rules found"
            description="Create a minimum/maximum threshold rule to flag unusual stream values."
            actionLabel="Create New Rule"
            onAction={openCreateModal}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Rule Name</th>
                  <th className="py-3 px-4">Stream / Source</th>
                  <th className="py-3 px-4 text-right">Threshold Window</th>
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((rule) => {
                  const stream = getStream(rule.streamId);
                  return (
                    <tr key={rule.id} className="hover:bg-[#F4F7FA]/60">
                      <td className="py-3 px-4 font-mono text-xs font-medium text-[#102A43] whitespace-nowrap">
                        {rule.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#172B4D]">{rule.name}</p>
                        <p className="text-xs text-[#526075] line-clamp-1 max-w-sm">
                          {rule.description}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <p className="font-medium text-[#172B4D]">
                          {stream?.name ?? rule.streamId}
                        </p>
                        <p className="text-[#526075]">{getSourceName(rule.sourceId)}</p>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-[#172B4D] tabular-nums whitespace-nowrap">
                        {rule.minThreshold} – {rule.maxThreshold} {stream?.unit ?? ''}
                      </td>
                      <td className="py-3 px-4">
                        <StatusLabel status={rule.severity} />
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => toggleRuleEnabled(rule.id)}
                          title="Toggle rule activation"
                          className="cursor-pointer hover:opacity-80"
                        >
                          <StatusLabel status={rule.enabled ? 'Enabled' : 'Disabled'} />
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEditModal(rule)}
                            aria-label={`Edit ${rule.name}`}
                            className="p-1.5 rounded text-[#526075] hover:text-[#087E8B] hover:bg-[#F4F7FA] cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingRule(rule)}
                            aria-label={`Delete ${rule.name}`}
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

      {/* Create / Edit Rule Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingRule ? `Edit Threshold Rule · ${editingRule.id}` : 'Create Threshold Rule'}
        subtitle="Readings outside the minimum and maximum boundaries trigger anomaly flags."
      >
        <form onSubmit={handleSave} className="space-y-4" noValidate>
          <div>
            <label htmlFor="rul-name" className="block text-xs font-medium text-[#172B4D] mb-1">
              Rule Name
            </label>
            <input
              id="rul-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Bearing Overheat Protection"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div>
            <label htmlFor="rul-stream" className="block text-xs font-medium text-[#172B4D] mb-1">
              Associated Stream
            </label>
            <select
              id="rul-stream"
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
              <label htmlFor="rul-min" className="block text-xs font-medium text-[#172B4D] mb-1">
                Minimum Threshold ({getStream(streamId)?.unit ?? ''})
              </label>
              <input
                id="rul-min"
                type="number"
                step="any"
                value={minThreshold}
                onChange={(e) => setMinThreshold(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>
            <div>
              <label htmlFor="rul-max" className="block text-xs font-medium text-[#172B4D] mb-1">
                Maximum Threshold ({getStream(streamId)?.unit ?? ''})
              </label>
              <input
                id="rul-max"
                type="number"
                step="any"
                value={maxThreshold}
                onChange={(e) => setMaxThreshold(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <div>
              <label htmlFor="rul-sev" className="block text-xs font-medium text-[#172B4D] mb-1">
                Breach Severity
              </label>
              <select
                id="rul-sev"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as 'Warning' | 'Critical')}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                <option value="Warning">Warning</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-[#172B4D] pt-4 cursor-pointer">
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
                className="rounded border-[#DDE5EE] text-[#087E8B]"
              />
              Rule enabled immediately
            </label>
          </div>

          <div>
            <label htmlFor="rul-desc" className="block text-xs font-medium text-[#172B4D] mb-1">
              Description
            </label>
            <textarea
              id="rul-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the operational reason for this threshold limit."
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
              {editingRule ? 'Save Rule' : 'Create Rule'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deletingRule !== null}
        title="Delete Threshold Rule"
        message={`Are you sure you want to delete "${deletingRule?.name}" (${deletingRule?.id})?`}
        onConfirm={() => {
          if (deletingRule) {
            deleteRule(deletingRule.id);
            setDeletingRule(null);
          }
        }}
        onCancel={() => setDeletingRule(null)}
      />
    </div>
  );
}
