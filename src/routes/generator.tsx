import { useState, useCallback } from 'react';
import { createFileRoute } from '@tanstack/react-router';

import { useQuotationStore } from '@/hooks/useQuotationStore';
import { QuotationContext } from '@/components/generator/QuotationContext';
import { GeneratorTopbar } from '@/components/generator/GeneratorTopbar';
import { FormPanel } from '@/components/generator/FormPanel';
import { PreviewPanel } from '@/components/generator/PreviewPanel';
import { ConfirmModal } from '@/components/generator/ConfirmModal';
import { Toast } from '@/components/generator/Toast';
import { buildPrintHTML, calcTotals, getVisibleItems } from '@/lib/quotation-utils';
import type { ConfirmedSnapshot } from '@/types/quotation';

import '@/components/generator/generator.css';

// ── ROUTE DEFINITION ─────────────────────────────────────────────────────────
export const Route = createFileRoute('/generator')({
  head: () => ({
    meta: [
      { title: 'Quotix — Quotation Generator' },
      {
        name: 'description',
        content:
          'Generate professional quotations in minutes with Quotix. Fill in your details and export to PDF.',
      },
    ],
  }),
  component: GeneratorPage,
});

// ── PAGE COMPONENT ────────────────────────────────────────────────────────────
function GeneratorPage() {
  const store = useQuotationStore();

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<'pdf' | 'preview' | null>(null);
  const [lastSnapshot, setLastSnapshot] = useState<ConfirmedSnapshot | null>(null);

  // Toast state
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => setToastMsg(msg), []);
  const dismissToast = useCallback(() => setToastMsg(null), []);

  // ── Open modal ─────────────────────────────────────────────────────────────
  function openConfirmModal(action: 'pdf' | 'preview') {
    setPendingAction(action);
    setModalOpen(true);
  }

  // ── Close / cancel modal ───────────────────────────────────────────────────
  function handleClose() {
    setModalOpen(false);
    setPendingAction(null);
  }

  // ── Edit: close modal, focus first field ───────────────────────────────────
  function handleEdit() {
    handleClose();
    showToast('Edit your quotation and click Preview or Export when ready.');
    setTimeout(() => {
      document.getElementById('companyName')?.focus();
    }, 100);
  }

  // ── Confirm: save snapshot + execute action ────────────────────────────────
  function handleConfirm() {
    const { form, logoDataURL } = store;
    const visibleItems = getVisibleItems(form.items);
    const { grand } = calcTotals(visibleItems, form.discountPct, form.taxPct);

    // Save confirmed snapshot for future change detection
    setLastSnapshot({
      clientName: form.clientName,
      quoteNo: form.quoteNo,
      quoteDate: form.quoteDate,
      discountPct: form.discountPct,
      taxPct: form.taxPct,
      grand,
      itemCount: visibleItems.length,
    });

    handleClose();

    if (pendingAction === 'pdf') {
      exportPDF(form, logoDataURL);
    } else {
      openFullPreview(form, logoDataURL);
    }
  }

  // ── Full preview: open in new window ──────────────────────────────────────
  function openFullPreview(
    form: typeof store.form,
    logoDataURL: string | null,
  ) {
    const html = buildPrintHTML(form, logoDataURL);
    const w = window.open('', '_blank', 'width=800,height=900');
    if (!w) {
      showToast('Popup blocked — please allow popups for this site.');
      return;
    }
    w.document.write(html);
    w.document.close();
    showToast('Preview opened in a new tab.');
  }

  // ── Export PDF: open print dialog in new window ───────────────────────────
  function exportPDF(
    form: typeof store.form,
    logoDataURL: string | null,
  ) {
    showToast('Generating PDF…');
    const html = buildPrintHTML(form, logoDataURL);
    const w = window.open('', '_blank', 'width=900,height=1000');
    if (!w) {
      showToast('Popup blocked — please allow popups for this site.');
      return;
    }
    w.document.write(html);
    w.document.close();
    w.onload = () => {
      setTimeout(() => {
        try {
          w.print();
        } catch {
          /* ignore */
        }
      }, 600);
    };
    showToast('✓ PDF window opened — use Print → Save as PDF');
  }

  return (
    <QuotationContext.Provider value={store}>
      <div className="flex min-h-screen flex-col bg-surface text-foreground">
        {/* Topbar */}
        <GeneratorTopbar
          onPreview={() => openConfirmModal('preview')}
          onExportPDF={() => openConfirmModal('pdf')}
        />

        {/* Two-column layout */}
        <main
          className="grid flex-1"
          style={{ gridTemplateColumns: '1fr 420px', minHeight: 'calc(100vh - 60px)' }}
        >
          <FormPanel />
          <PreviewPanel
            onPreview={() => openConfirmModal('preview')}
            onExportPDF={() => openConfirmModal('pdf')}
          />
        </main>

        {/* Confirm modal */}
        <ConfirmModal
          isOpen={modalOpen}
          action={pendingAction}
          lastSnapshot={lastSnapshot}
          onClose={handleClose}
          onEdit={handleEdit}
          onConfirm={handleConfirm}
        />

        {/* Toast */}
        <Toast message={toastMsg} onDismiss={dismissToast} />
      </div>
    </QuotationContext.Provider>
  );
}
