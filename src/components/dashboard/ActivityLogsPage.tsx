import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { ActivityCategory } from '../../types';
import { EmptyState, Pagination, formatDateTime } from '../ui/SharedUI';

const CATEGORIES: ActivityCategory[] = [
  'Source',
  'Stream',
  'Event',
  'Anomaly',
  'Rule',
  'User',
  'Settings',
  'Security',
];

export function ActivityLogsPage() {
  const { activityLogs, settings } = useCaldexo();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activityLogs.filter((log) => {
      const matchesSearch =
        !q ||
        log.userName.toLowerCase().includes(q) ||
        log.description.toLowerCase().includes(q) ||
        log.id.toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'ALL' || log.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [activityLogs, search, categoryFilter]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-4">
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
              placeholder="Search user, action description, or log ID..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            aria-label="Filter by action category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-[#526075] tabular-nums">
          {filtered.length} recorded actions
        </span>
      </div>

      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No activity logs match your filters"
            description="Try clearing the category filter or search term."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">Log ID</th>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Action Category</th>
                  <th className="py-3 px-4">Activity Description</th>
                  <th className="py-3 px-4">Date &amp; Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F4F7FA]/60">
                    <td className="py-3 px-4 font-mono text-xs text-[#102A43] whitespace-nowrap">
                      {log.id}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#172B4D] whitespace-nowrap">
                      {log.userName}
                    </td>
                    <td className="py-3 px-4 text-xs font-medium text-[#087E8B] whitespace-nowrap">
                      {log.category}
                    </td>
                    <td className="py-3 px-4 text-sm text-[#526075]">{log.description}</td>
                    <td className="py-3 px-4 font-mono text-xs text-[#526075] tabular-nums whitespace-nowrap">
                      {formatDateTime(log.timestamp)}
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
    </div>
  );
}
