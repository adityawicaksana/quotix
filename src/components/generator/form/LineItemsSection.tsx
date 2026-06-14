import { useQuotation } from '../QuotationContext';
import { fmt } from '@/lib/quotation-utils';
import type { Currency } from '@/types/quotation';

const CURRENCIES: { value: Currency; label: string }[] = [
  { value: 'IDR', label: 'IDR (Rp)' },
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'SGD', label: 'SGD (S$)' },
  { value: 'MYR', label: 'MYR (RM)' },
];

export function LineItemsSection() {
  const { form, updateField, updateItem, addItem, removeItem } = useQuotation();

  function handleItemChange(
    id: string,
    field: 'name' | 'desc' | 'qty' | 'price',
    raw: string,
  ) {
    if (field === 'qty' || field === 'price') {
      updateItem(id, { [field]: parseFloat(raw) || 0 });
    } else {
      updateItem(id, { [field]: raw });
    }
  }

  function autoResize(el: HTMLTextAreaElement) {
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  }

  const itemCount = form.items.length;

  return (
    <section>
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">Line Items</h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Currency selector */}
      <div className="mb-4 flex items-center gap-3">
        <label className="text-[12px] font-medium text-muted-foreground">Currency</label>
        <select
          id="currency"
          value={form.currency}
          onChange={(e) => updateField('currency', e.target.value as Currency)}
          className="rounded-md border border-input bg-muted px-3 py-1.5 text-[13px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
        >
          {CURRENCIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Items table */}
      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-muted">
              <th className="w-9 border-b border-border px-2 py-2 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                #
              </th>
              <th className="min-w-[110px] border-b border-border px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Item
              </th>
              <th className="min-w-[150px] border-b border-border px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Description
              </th>
              <th className="w-16 border-b border-border px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Qty
              </th>
              <th className="w-28 border-b border-border px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Unit Price
              </th>
              <th className="w-24 border-b border-border px-2 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Total
              </th>
              <th className="w-9 border-b border-border" />
            </tr>
          </thead>
          <tbody>
            {form.items.map((item, index) => {
              const total = item.qty * item.price;
              return (
                <tr key={item.id} className="group border-b border-border last:border-b-0">
                  {/* Row number */}
                  <td className="px-2 py-1.5 text-center text-[12px] text-muted-foreground">
                    {index + 1}
                  </td>

                  {/* Item name */}
                  <td className="px-1 py-1">
                    <input
                      type="text"
                      placeholder="Item name"
                      value={item.name}
                      onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                      className="gen-row-input"
                    />
                  </td>

                  {/* Description */}
                  <td className="px-1 py-1">
                    <textarea
                      rows={1}
                      placeholder="Description…"
                      value={item.desc}
                      onChange={(e) => {
                        handleItemChange(item.id, 'desc', e.target.value);
                        autoResize(e.target);
                      }}
                      className="gen-row-input"
                    />
                  </td>

                  {/* Qty */}
                  <td className="px-1 py-1">
                    <input
                      type="number"
                      min={0}
                      step={1}
                      value={item.qty}
                      onChange={(e) => handleItemChange(item.id, 'qty', e.target.value)}
                      className="gen-row-input"
                    />
                  </td>

                  {/* Unit Price */}
                  <td className="px-1 py-1">
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      value={item.price}
                      onChange={(e) => handleItemChange(item.id, 'price', e.target.value)}
                      className="gen-row-input"
                    />
                  </td>

                  {/* Row total */}
                  <td className="px-2 py-1.5 text-right text-[12.5px] font-medium tabular-nums text-muted-foreground">
                    {item.qty > 0 || item.price > 0 ? fmt(total, form.currency) : '—'}
                  </td>

                  {/* Delete row */}
                  <td className="px-1 py-1 text-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      title="Delete row"
                      className="flex h-6 w-6 items-center justify-center rounded text-[13px] text-muted-foreground/40 transition hover:bg-destructive/10 hover:text-destructive"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add row button */}
      <button
        onClick={addItem}
        className="mt-2.5 w-full rounded-md border border-dashed border-border py-2 text-[13px] font-medium text-muted-foreground transition hover:border-primary hover:bg-primary/5 hover:text-primary"
      >
        + Add Item
      </button>
    </section>
  );
}
