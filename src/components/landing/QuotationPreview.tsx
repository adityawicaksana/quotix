import { FileText } from "lucide-react";

const formatIDR = (n: number) =>
  "Rp " + n.toLocaleString("id-ID");

export function QuotationPreview() {
  return (
    <div className="relative w-full max-w-md">
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent blur-2xl"
      />
      <div className="rounded-2xl border border-border bg-card p-6 shadow-elevated">
        <div className="flex items-start justify-between border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <FileText className="h-3.5 w-3.5" />
              Penawaran #INV-0042
            </div>
            <p className="mt-2 text-lg font-semibold text-foreground">
              PT Maju Jaya
            </p>
            <p className="text-sm text-muted-foreground">Jakarta Selatan</p>
          </div>
          <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
            Draft
          </span>
        </div>

        <div className="space-y-3 py-4 text-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">Web Development</p>
              <p className="text-xs text-muted-foreground">
                Landing Page + CMS
              </p>
            </div>
            <p className="font-medium tabular-nums text-foreground">
              {formatIDR(6_000_000)}
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>40 jam × Rp 150.000</span>
          </div>
        </div>

        <div className="space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatIDR(6_000_000)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>PPN 10%</span>
            <span className="tabular-nums">{formatIDR(600_000)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2 text-base font-semibold text-foreground">
            <span>Total</span>
            <span className="tabular-nums text-primary">
              {formatIDR(6_600_000)}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
          <span>Dibuat dalam 2 menit 47 detik</span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Siap dikirim
          </span>
        </div>
      </div>
    </div>
  );
}
