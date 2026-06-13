import { useRef } from 'react';
import { useQuotation } from '../QuotationContext';

export function CompanySection() {
  const { form, updateField, logoDataURL, setLogoDataURL } = useQuotation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogoDataURL(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  function clearLogo() {
    setLogoDataURL(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">Company</h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Sender
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Company Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="companyName" className="text-[12px] font-medium text-muted-foreground">
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="Acme Corp"
            value={form.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Company Logo */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-medium text-muted-foreground">
            Company Logo
            <span className="ml-1 text-[11px] font-normal opacity-60">(re-upload after refresh)</span>
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="w-full cursor-pointer rounded-md border border-input bg-background px-3 py-1.5 text-[13px] text-foreground file:mr-3 file:cursor-pointer file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[12px] file:font-medium"
          />
          {logoDataURL && (
            <div className="flex items-center gap-3 mt-1">
              <img
                src={logoDataURL}
                alt="logo preview"
                className="h-10 w-16 rounded border border-dashed border-border bg-muted object-contain p-1"
              />
              <button
                onClick={clearLogo}
                className="text-[11px] text-destructive hover:underline"
              >
                ✕ Remove
              </button>
            </div>
          )}
        </div>

        {/* Company Address — full width */}
        <div className="col-span-2 flex flex-col gap-1.5">
          <label htmlFor="companyAddress" className="text-[12px] font-medium text-muted-foreground">
            Company Address
          </label>
          <textarea
            id="companyAddress"
            placeholder="Jl. Soekarno Hatta No. 1, Malang, East Java 65141"
            value={form.companyAddress}
            onChange={(e) => updateField('companyAddress', e.target.value)}
            rows={2}
            className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-[13.5px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>
    </section>
  );
}
