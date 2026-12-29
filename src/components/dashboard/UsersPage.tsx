import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { PlatformUser, UserRole, UserStatus } from '../../types';
import {
  ConfirmDialog,
  EmptyState,
  Modal,
  Pagination,
  StatusLabel,
  formatDateTime,
} from '../ui/SharedUI';

const ROLES: UserRole[] = ['Administrator', 'Operations Lead', 'Data Engineer', 'Viewer'];
const STATUSES: UserStatus[] = ['Active', 'Invited', 'Suspended'];

export function UsersPage() {
  const { users, currentUser, addUser, updateUser, deleteUser, settings } = useCaldexo();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<PlatformUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<PlatformUser | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState<UserRole>('Data Engineer');
  const [status, setStatus] = useState<UserStatus>('Active');
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesSearch =
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q);
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchesStatus = statusFilter === 'ALL' || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const pageSize = settings.preferences.rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreateModal = () => {
    setEditingUser(null);
    setFullName('');
    setEmail('');
    setDepartment('');
    setRole('Data Engineer');
    setStatus('Active');
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (u: PlatformUser) => {
    setEditingUser(u);
    setFullName(u.fullName);
    setEmail(u.email);
    setDepartment(u.department);
    setRole(u.role);
    setStatus(u.status);
    setFormError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!fullName.trim() || !email.trim() || !department.trim()) {
      setFormError('Full name, email address, and department are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Enter a valid email address.');
      return;
    }
    if (editingUser) {
      updateUser(editingUser.id, {
        fullName: fullName.trim(),
        email: email.trim(),
        department: department.trim(),
        role,
        status,
      });
    } else {
      addUser({
        fullName: fullName.trim(),
        email: email.trim(),
        department: department.trim(),
        role,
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
              placeholder="Search name, email, department..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Roles</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by account status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white text-[#172B4D] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="ALL">All Statuses</option>
            {STATUSES.map((st) => (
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
          Add New User
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
        {paginated.length === 0 ? (
          <EmptyState
            title="No users match your search"
            description="Adjust role or status filters, or add a team member."
            actionLabel="Add New User"
            onAction={openCreateModal}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DDE5EE] bg-[#F4F7FA] text-xs font-semibold text-[#526075]">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">User Profile</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Last Active</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE5EE]">
                {paginated.map((u) => (
                  <tr key={u.id} className="hover:bg-[#F4F7FA]/60">
                    <td className="py-3 px-4 font-mono text-xs text-[#102A43] whitespace-nowrap">
                      {u.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#172B4D]">
                        {u.fullName}
                        {currentUser?.id === u.id && (
                          <span className="ml-2 text-xs text-[#087E8B]">(You)</span>
                        )}
                      </p>
                      <p className="font-mono text-xs text-[#526075]">{u.email}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#526075]">{u.department}</td>
                    <td className="py-3 px-4 text-xs font-medium text-[#172B4D] whitespace-nowrap">
                      {u.role}
                    </td>
                    <td className="py-3 px-4">
                      <StatusLabel status={u.status} />
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#526075] tabular-nums whitespace-nowrap">
                      {formatDateTime(u.lastActiveAt)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(u)}
                          aria-label={`Edit ${u.fullName}`}
                          className="p-1.5 rounded text-[#526075] hover:text-[#087E8B] hover:bg-[#F4F7FA] cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingUser(u)}
                          aria-label={`Delete ${u.fullName}`}
                          disabled={currentUser?.id === u.id}
                          className="p-1.5 rounded text-[#526075] hover:text-[#DC2626] hover:bg-[#F4F7FA] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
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

      {/* Add / Edit User Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingUser ? `Edit User · ${editingUser.id}` : 'Add New User'}
        subtitle="Configure team member profile, assigned role, and account status."
      >
        <form onSubmit={handleSave} className="space-y-4" noValidate>
          <div>
            <label htmlFor="usr-name" className="block text-xs font-medium text-[#172B4D] mb-1">
              Full Name
            </label>
            <input
              id="usr-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Clara Hoffmann"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div>
            <label htmlFor="usr-email" className="block text-xs font-medium text-[#172B4D] mb-1">
              Email Address
            </label>
            <input
              id="usr-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="c.hoffmann@caldexo.net"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div>
            <label htmlFor="usr-dept" className="block text-xs font-medium text-[#172B4D] mb-1">
              Department
            </label>
            <input
              id="usr-dept"
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Industrial Telemetry Operations"
              className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="usr-role" className="block text-xs font-medium text-[#172B4D] mb-1">
                Role Assignment
              </label>
              <select
                id="usr-role"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="usr-status" className="block text-xs font-medium text-[#172B4D] mb-1">
                Account Status
              </label>
              <select
                id="usr-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as UserStatus)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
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
              {editingUser ? 'Save User' : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deletingUser !== null}
        title="Delete User Account"
        message={`Are you sure you want to remove ${deletingUser?.fullName} (${deletingUser?.email}) from the workspace?`}
        onConfirm={() => {
          if (deletingUser) {
            deleteUser(deletingUser.id);
            setDeletingUser(null);
          }
        }}
        onCancel={() => setDeletingUser(null)}
      />
    </div>
  );
}
