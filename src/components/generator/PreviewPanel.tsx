import { QuotationPreviewCard } from './preview/QuotationPreviewCard';

interface PreviewPanelProps {
  onPreview: () => void;
  onExportPDF: () => void;
}

export function PreviewPanel({ onPreview, onExportPDF }: PreviewPanelProps) {
  return (
    <div className="overflow-y-auto bg-surface px-7 py-8">
      <div className="sticky top-6">
        {/* Label */}
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Live Preview
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Preview card */}
        <div className="rounded-xl border border-border bg-white p-7 shadow-card">
          <QuotationPreviewCard />
        </div>

        {/* Action buttons */}
        <div className="mt-3.5 flex gap-2">
          <button
            onClick={onPreview}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[13px] font-medium text-foreground shadow-soft transition-all hover:bg-muted"
          >
            🔍 Full Preview
          </button>
          <button
            onClick={onExportPDF}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-[13px] font-semibold text-primary-foreground shadow-soft transition-all hover:bg-[var(--color-primary-hover)] hover:shadow-elevated"
          >
            ⬇ Export PDF
          </button>
        </div>
      </div>
    </div>
  );
}
