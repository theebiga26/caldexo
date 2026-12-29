import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  PauseCircle,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import { ToastMessage } from '../../types';

export function CaldexoBrandMark({
  light = false,
  size = 'md',
}: {
  light?: boolean;
  size?: 'md' | 'lg';
}) {
  const sizeClasses =
    size === 'lg' ? 'h-10 sm:h-11 lg:h-12 w-auto' : 'h-9 sm:h-10 lg:h-11 w-auto';

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0">
      <img
        src="/LOGO.png"
        alt="Caldexo"
        width={size === 'lg' ? 144 : 132}
        height={size === 'lg' ? 48 : 44}
        className={`${sizeClasses} object-contain select-none block ${
          light ? 'brightness-0 invert' : ''
        }`}
      />
    </span>
  );
}

/**
 * Semantic status indicator with explicit icon + label (no hue-only signaling, no pill bubbles)
 */
export function StatusLabel({
  status,
}: {
  status:
    | 'Active'
    | 'Maintenance'
    | 'Inactive'
    | 'Paused'
    | 'Error'
    | 'Pending Review'
    | 'Under Investigation'
    | 'Reviewed'
    | 'Resolved'
    | 'Dismissed'
    | 'Critical'
    | 'Warning'
    | 'Advisory'
    | 'Enabled'
    | 'Disabled'
    | 'Suspended'
    | 'Invited'
    | 'Normal'
    | 'Flagged';
}) {
  const config: Record<string, { color: string; Icon: React.ComponentType<{ className?: string }> }> = {
    Active: { color: 'text-[#16A34A]', Icon: CheckCircle2 },
    Resolved: { color: 'text-[#16A34A]', Icon: CheckCircle2 },
    Enabled: { color: 'text-[#16A34A]', Icon: CheckCircle2 },
    Normal: { color: 'text-[#16A34A]', Icon: CheckCircle2 },
    Reviewed: { color: 'text-[#087E8B]', Icon: CheckCircle2 },
    'Under Investigation': { color: 'text-[#087E8B]', Icon: Info },
    Maintenance: { color: 'text-[#D97706]', Icon: PauseCircle },
    Paused: { color: 'text-[#D97706]', Icon: PauseCircle },
    Warning: { color: 'text-[#D97706]', Icon: AlertTriangle },
    'Pending Review': { color: 'text-[#D97706]', Icon: AlertTriangle },
    Advisory: { color: 'text-[#526075]', Icon: Info },
    Invited: { color: 'text-[#087E8B]', Icon: Info },
    Critical: { color: 'text-[#DC2626]', Icon: ShieldAlert },
    Flagged: { color: 'text-[#DC2626]', Icon: ShieldAlert },
    Error: { color: 'text-[#DC2626]', Icon: XCircle },
    Suspended: { color: 'text-[#DC2626]', Icon: XCircle },
    Inactive: { color: 'text-[#526075]', Icon: PauseCircle },
    Disabled: { color: 'text-[#526075]', Icon: PauseCircle },
    Dismissed: { color: 'text-[#526075]', Icon: XCircle },
  };

  const entry = config[status] ?? { color: 'text-[#526075]', Icon: Info };
  const Icon = entry.Icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${entry.color}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-lg',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={`w-full ${maxWidth} bg-white border border-[#DDE5EE] rounded-lg shadow-lg overflow-hidden max-h-[90vh] flex flex-col`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#DDE5EE]">
          <div>
            <h2 id="modal-title" className="font-display text-lg font-semibold text-[#172B4D]">
              {title}
            </h2>
            {subtitle && <p className="mt-0.5 text-sm text-[#526075]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-md text-[#526075] hover:text-[#172B4D] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title} maxWidth="max-w-md">
      <p className="text-sm text-[#526075] leading-relaxed">{message}</p>
      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-[#172B4D] bg-white border border-[#DDE5EE] rounded-md hover:bg-[#F4F7FA] transition-colors cursor-pointer whitespace-nowrap"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="px-4 py-2 text-sm font-medium text-white bg-[#DC2626] rounded-md hover:bg-[#B91C1C] transition-colors cursor-pointer whitespace-nowrap"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}) {
  if (totalItems === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-t border-[#DDE5EE] bg-[#F4F7FA]/60 text-xs text-[#526075]">
      <span className="tabular-nums">
        Page {page} of {Math.max(1, totalPages)} · {totalItems} total records
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DDE5EE] bg-white text-[#172B4D] disabled:opacity-40 hover:bg-[#F4F7FA] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Previous
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DDE5EE] bg-white text-[#172B4D] disabled:opacity-40 hover:bg-[#F4F7FA] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
        >
          Next
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="py-12 px-6 text-center border-t border-[#DDE5EE]">
      <p className="font-display text-sm font-semibold text-[#172B4D]">{title}</p>
      <p className="mt-1 text-sm text-[#526075] max-w-md mx-auto">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-24 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const accentMap = {
          success: 'border-[#16A34A]/40 bg-white text-[#172B4D]',
          warning: 'border-[#F59E0B]/40 bg-white text-[#172B4D]',
          error: 'border-[#DC2626]/40 bg-white text-[#172B4D]',
          info: 'border-[#087E8B]/40 bg-white text-[#172B4D]',
        };
        const iconMap = {
          success: <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />,
          warning: <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />,
          error: <ShieldAlert className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />,
          info: <Info className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />,
        };
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-lg border shadow-md ${accentMap[toast.variant]}`}
          >
            {iconMap[toast.variant]}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#172B4D]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[#526075]">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#526075] hover:text-[#172B4D] p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}
