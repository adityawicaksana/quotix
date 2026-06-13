import { Sparkles } from 'lucide-react';
import { useQuotation } from './QuotationContext';

interface GeneratorTopbarProps {
  onPreview: () => void;
  onExportPDF: () => void;
}

export function GeneratorTopbar({ onPreview, onExportPDF }: GeneratorTopbarProps) {
  const { resetForm } = useQuotation();

  function handleReset() {
    if (window.confirm('Reset everything and start fresh?')) {
      resetForm();
    }
  }

  return (
    <header className="gen-no-print sticky top-0 z-50 flex h-[60px] items-center justify-between border-b border-border bg-background/80 px-8 shadow-soft backdrop-blur-md">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <span className="text-[15px] font-bold tracking-tight text-foreground">Quotix</span>
        <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Generator
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-transparent px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          ↺ Reset
        </button>
        <button
          onClick={onPreview}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-[13px] font-medium text-foreground shadow-soft transition-all hover:bg-muted"
        >
          👁 Preview
        </button>
        <button
          onClick={onExportPDF}
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[13px] font-semibold text-primary-foreground shadow-soft transition-all hover:bg-[var(--color-primary-hover)] hover:shadow-elevated"
        >
          ⬇ Export PDF
        </button>
      </div>
    </header>
  );
}
