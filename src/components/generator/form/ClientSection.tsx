import { useQuotation } from '../QuotationContext';

export function ClientSection() {
  const { form, updateField } = useQuotation();

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">Client</h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Bill To
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Client Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="clientName" className="text-[12px] font-medium text-muted-foreground">
            Client / Company Name *
          </label>
          <input
            id="clientName"
            type="text"
            placeholder="PT. Maju Bersama"
            value={form.clientName}
            onChange={(e) => updateField('clientName', e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Contact Person */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="clientContact" className="text-[12px] font-medium text-muted-foreground">
            Contact Person
          </label>
          <input
            id="clientContact"
            type="text"
            placeholder="Budi Santoso"
            value={form.clientContact}
            onChange={(e) => updateField('clientContact', e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Client Address — full width */}
        <div className="col-span-2 flex flex-col gap-1.5">
          <label htmlFor="clientAddress" className="text-[12px] font-medium text-muted-foreground">
            Client Address
          </label>
          <textarea
            id="clientAddress"
            placeholder="Jl. Raya Dieng No. 5, Malang"
            value={form.clientAddress}
            onChange={(e) => updateField('clientAddress', e.target.value)}
            rows={2}
            className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>
    </section>
  );
}
