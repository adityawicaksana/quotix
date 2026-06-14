import { useQuotation } from '../QuotationContext';

export function QuoteDetailsSection() {
  const { form, updateField } = useQuotation();

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
          Quotation Details
        </h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Meta
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Quote Number */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quoteNo" className="text-[12px] font-medium text-muted-foreground">
            Quotation No. *
          </label>
          <input
            id="quoteNo"
            type="text"
            placeholder="QUO-202406-001"
            value={form.quoteNo}
            onChange={(e) => updateField('quoteNo', e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Date */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quoteDate" className="text-[12px] font-medium text-muted-foreground">
            Date
          </label>
          <input
            id="quoteDate"
            type="date"
            value={form.quoteDate}
            onChange={(e) => updateField('quoteDate', e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Valid Until */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quoteValid" className="text-[12px] font-medium text-muted-foreground">
            Valid Until
          </label>
          <input
            id="quoteValid"
            type="date"
            value={form.quoteValid}
            onChange={(e) => updateField('quoteValid', e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>
    </section>
  );
}
