import { useQuotation } from '../QuotationContext';
import { calcTotals, fmt, taxLabel } from '@/lib/quotation-utils';

export function TotalsArea() {
  const { form, updateField } = useQuotation();
  const { subtotal, discountAmt, taxAmt, grand } = calcTotals(
    form.items,
    form.discountPct,
    form.taxPct,
  );
  const tl = taxLabel(form.currency);

  return (
    <div className="space-y-3">
      {/* Discount & Tax inputs */}
      <div className="grid grid-cols-2 gap-3">
        {/* Discount */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Discount
          </label>
          <div className="relative">
            <input
              id="discountVal"
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={form.discountPct}
              onChange={(e) => updateField('discountPct', parseFloat(e.target.value) || 0)}
              className="w-full rounded-md border border-input bg-background py-2 pl-3 pr-8 text-[13px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-muted-foreground">
              %
            </span>
          </div>
        </div>

        {/* Tax */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {tl}
          </label>
          <div className="relative">
            <input
              id="taxVal"
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={form.taxPct}
              onChange={(e) => updateField('taxPct', parseFloat(e.target.value) || 0)}
              className="w-full rounded-md border border-input bg-background py-2 pl-3 pr-8 text-[13px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-muted-foreground">
              %
            </span>
          </div>
        </div>
      </div>

      {/* Totals summary */}
      <div className="flex justify-end">
        <div className="w-72 rounded-lg bg-muted px-5 py-4 space-y-2.5">
          {/* Subtotal */}
          <div className="flex justify-between text-[13px]">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums font-medium">{fmt(subtotal, form.currency)}</span>
          </div>

          {/* Discount row */}
          <div
            className={`flex justify-between text-[13px] transition-opacity ${form.discountPct > 0 ? 'opacity-100' : 'opacity-40'}`}
          >
            <span className="text-muted-foreground">
              Discount ({form.discountPct}%)
            </span>
            <span className="tabular-nums font-medium text-destructive">
              − {fmt(discountAmt, form.currency)}
            </span>
          </div>

          {/* Tax row */}
          <div
            className={`flex justify-between text-[13px] transition-opacity ${form.taxPct > 0 ? 'opacity-100' : 'opacity-40'}`}
          >
            <span className="text-muted-foreground">
              {tl} ({form.taxPct}%)
            </span>
            <span className="tabular-nums font-medium">
              + {fmt(taxAmt, form.currency)}
            </span>
          </div>

          {/* Grand total */}
          <div className="flex justify-between border-t border-border pt-2.5 text-[15px] font-bold">
            <span>Grand Total</span>
            <span className="tabular-nums text-primary">{fmt(grand, form.currency)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
