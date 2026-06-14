import { useState, useCallback } from 'react';
import { useQuotation } from './QuotationContext';
import { calcTotals, fmt, fmtDate } from '@/lib/quotation-utils';
import type { ConfirmedSnapshot } from '@/types/quotation';

interface ConfirmModalProps {
  isOpen: boolean;
  action: 'pdf' | 'preview' | null;
  lastSnapshot: ConfirmedSnapshot | null;
  onClose: () => void;
  onEdit: () => void;
  onConfirm: () => void;
}

export function ConfirmModal({
  isOpen,
  action,
  lastSnapshot,
  onClose,
  onEdit,
  onConfirm,
}: ConfirmModalProps) {
  const { form } = useQuotation();
  const visibleItems = form.items.filter((r) => r.name || r.qty || r.price);
  const { subtotal, discountAmt, taxAmt, grand } = calcTotals(
    visibleItems,
    form.discountPct,
    form.taxPct,
  );

  // ── Change detection vs last confirmed snapshot ──────────────────────────
  const changes: { label: string; old: string; new: string }[] = [];
  if (lastSnapshot) {
    const checks = [
      ['Client', lastSnapshot.clientName, form.clientName],
      ['Quote No.', lastSnapshot.quoteNo, form.quoteNo],
      ['Date', lastSnapshot.quoteDate, form.quoteDate],
      ['Discount', `${lastSnapshot.discountPct}%`, `${form.discountPct}%`],
      ['Tax', `${lastSnapshot.taxPct}%`, `${form.taxPct}%`],
    ] as [string, string, string][];

    checks.forEach(([label, oldV, newV]) => {
      if (String(oldV || '—') !== String(newV || '—')) {
        changes.push({ label, old: oldV || '—', new: newV || '—' });
      }
    });

    const oldGrand = fmt(lastSnapshot.grand, form.currency);
    const newGrand = fmt(grand, form.currency);
    if (oldGrand !== newGrand) changes.push({ label: 'Grand Total', old: oldGrand, new: newGrand });

    if (lastSnapshot.itemCount !== visibleItems.length) {
      changes.push({
        label: 'Items',
        old: `${lastSnapshot.itemCount} items`,
        new: `${visibleItems.length} items`,
      });
    }
  }

  if (!isOpen) return null;

  const title = action === 'pdf' ? 'Confirm & Export PDF' : 'Confirm & Preview';
  const confirmLabel = action === 'pdf' ? '⬇ Generate PDF' : '🔍 Open Preview';

  const summaryRows = [
    ['Quote No.', form.quoteNo || '—'],
    ['Client', form.clientName || '—'],
    ['Date', fmtDate(form.quoteDate)],
    ['Valid Until', fmtDate(form.quoteValid)],
    ['Items', `${visibleItems.length} line item(s)`],
    ['Subtotal', fmt(subtotal, form.currency)],
    ...(form.discountPct > 0
      ? [['Discount', `${form.discountPct}% (−${fmt(discountAmt, form.currency)})`]]
      : []),
    ['Tax', `${form.taxPct}% (+${fmt(taxAmt, form.currency)})`],
    ['Grand Total', fmt(grand, form.currency)],
  ];

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/45 p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Modal */}
      <div className="w-full max-w-[560px] rounded-2xl bg-white p-8 shadow-[0_12px_32px_rgba(0,0,0,.12)]">
        {/* Header */}
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h3 className="text-[17px] font-bold tracking-tight">{title}</h3>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {changes.length > 0
                ? `${changes.length} change(s) detected since last time. Review before proceeding.`
                : 'Review your quotation details below.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-[14px] text-muted-foreground transition hover:bg-border"
          >
            ✕
          </button>
        </div>

        {/* Changes detected banner */}
        {changes.length > 0 && (
          <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              ⚡ Changes Detected
            </div>
            {changes.map((c) => (
              <div key={c.label} className="mb-1 flex items-center gap-2 text-[12px]">
                <span className="min-w-[90px] font-medium text-slate-500">{c.label}</span>
                <span className="text-[11px] text-red-400 line-through">{c.old}</span>
                <span className="text-[10px] text-slate-400">→</span>
                <span className="font-semibold text-green-600">{c.new}</span>
              </div>
            ))}
          </div>
        )}

        {/* Summary table */}
        <table className="mb-5 w-full border-collapse text-[13px]">
          <tbody>
            {summaryRows.map(([label, val]) => (
              <tr key={label}>
                <td className="w-[40%] border-b border-border py-2.5 px-3 font-medium text-muted-foreground">
                  {label}
                </td>
                <td className="border-b border-border py-2.5 px-3 font-semibold text-foreground">
                  {val}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer buttons */}
        <div className="flex justify-end gap-2.5 border-t border-border pt-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md border border-transparent px-4 py-2 text-[13px] font-medium text-muted-foreground transition hover:bg-muted"
          >
            Cancel
          </button>
          <button
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-[13px] font-medium text-foreground shadow-soft transition hover:bg-muted"
          >
            ✏ Edit
          </button>
          <button
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground shadow-soft transition hover:bg-[var(--color-primary-hover)]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
