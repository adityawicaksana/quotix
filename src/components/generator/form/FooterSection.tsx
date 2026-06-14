import { useQuotation } from '../QuotationContext';

export function FooterSection() {
  const { form, updateField } = useQuotation();

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
          Footer &amp; Terms
        </h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Bottom of document
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {/* Terms & Conditions */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="terms" className="text-[12px] font-medium text-muted-foreground">
            Terms &amp; Conditions
          </label>
          <textarea
            id="terms"
            rows={4}
            placeholder={
              '1. Payment due within 30 days of invoice.\n2. Prices are valid for 30 days from quotation date.\n3. All prices exclude applicable taxes unless stated.'
            }
            value={form.terms}
            onChange={(e) => updateField('terms', e.target.value)}
            className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Notes / Remarks */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="notes" className="text-[12px] font-medium text-muted-foreground">
            Notes / Remarks
          </label>
          <textarea
            id="notes"
            rows={2}
            placeholder="Thank you for your business!"
            value={form.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>
    </section>
  );
}
