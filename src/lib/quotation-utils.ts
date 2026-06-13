import type { Currency, LineItem, QuotationForm, QuotationTotals } from '@/types/quotation';

// ── DATE HELPERS ──────────────────────────────────────────────────────────────
export function toDateInput(d: Date): string {
  return d.toISOString().split('T')[0];
}

export function fmtDate(str: string): string {
  if (!str) return '—';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ── QUOTE NUMBER ──────────────────────────────────────────────────────────────
export function generateQuoteNo(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const r = Math.floor(Math.random() * 900) + 100;
  return `QUO-${y}${m}-${r}`;
}

// ── CURRENCY & FORMATTING ─────────────────────────────────────────────────────
export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  IDR: 'Rp ',
  USD: '$',
  EUR: '€',
  SGD: 'S$',
  MYR: 'RM ',
};

export function getCurrencySymbol(currency: Currency): string {
  return CURRENCY_SYMBOLS[currency] ?? '';
}

export function fmt(n: number, currency: Currency): string {
  const sym = getCurrencySymbol(currency);
  const locale = currency === 'IDR' ? 'id-ID' : 'en-US';
  return sym + n.toLocaleString(locale, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

/** Tax label — shows "(PPN)" suffix when currency is IDR */
export function taxLabel(currency: Currency): string {
  return currency === 'IDR' ? 'Tax (PPN)' : 'Tax';
}

// ── HTML ESCAPE ───────────────────────────────────────────────────────────────
export function esc(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── CALCULATIONS ──────────────────────────────────────────────────────────────
export function calcTotals(
  items: LineItem[],
  discountPct: number,
  taxPct: number,
): QuotationTotals {
  const subtotal = items.reduce((s, r) => s + r.qty * r.price, 0);
  const discountAmt = (subtotal * discountPct) / 100;
  const afterDisc = subtotal - discountAmt;
  const taxAmt = (afterDisc * taxPct) / 100;
  const grand = afterDisc + taxAmt;
  return { subtotal, discountAmt, afterDisc, taxAmt, grand };
}

// ── VISIBLE ITEMS (non-empty rows) ────────────────────────────────────────────
export function getVisibleItems(items: LineItem[]) {
  return items.filter((r) => r.name || r.qty || r.price);
}

// ── PRINT HTML BUILDER ────────────────────────────────────────────────────────
export function buildPrintHTML(form: QuotationForm, logoDataURL: string | null): string {
  const visibleItems = getVisibleItems(form.items);
  const { subtotal, discountAmt, taxAmt, grand } = calcTotals(
    visibleItems,
    form.discountPct,
    form.taxPct,
  );

  const logoHtml = logoDataURL
    ? `<img style="max-height:52px;max-width:140px;object-fit:contain;" src="${logoDataURL}" />`
    : '';

  const itemRows = visibleItems
    .map(
      (item, i) => `
    <tr style="${i % 2 === 1 ? 'background:#f8fafc' : ''}">
      <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;text-align:center">${i + 1}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;">
        <div style="font-weight:600;color:#0f172a">${esc(item.name)}</div>
        ${item.desc ? `<div style="font-size:12px;color:#64748b;margin-top:2px">${esc(item.desc)}</div>` : ''}
      </td>
      <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right">${item.qty.toLocaleString()}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right">${fmt(item.price, form.currency)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:600">${fmt(item.qty * item.price, form.currency)}</td>
    </tr>`,
    )
    .join('');

  const tl = taxLabel(form.currency);

  return `<!DOCTYPE html><html>
<head>
<meta charset="UTF-8"/>
<title>Quotation ${esc(form.quoteNo)}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<style>
  body{font-family:'Inter',sans-serif;margin:0;padding:40px;color:#1e293b;background:#f1f5f9;font-size:14px;}
  .doc{background:white;max-width:800px;margin:0 auto;padding:48px;box-shadow:0 8px 32px rgba(0,0,0,.12);border-radius:12px;}
  @media print{body{background:white;padding:0;}.doc{box-shadow:none;border-radius:0;}.no-print{display:none!important;}}
  .print-btn{position:fixed;bottom:32px;right:32px;padding:12px 24px;background:#0f172a;color:white;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.2);}
</style>
</head>
<body>
<div class="doc">
  <div style="display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:24px;border-bottom:2.5px solid #0f172a;margin-bottom:28px;">
    <div>
      ${logoHtml}
      ${form.companyName ? `<div style="font-size:18px;font-weight:700;color:#0f172a;margin-top:8px;letter-spacing:-.02em">${esc(form.companyName)}</div>` : ''}
      ${form.companyAddress ? `<div style="font-size:12px;color:#64748b;margin-top:4px;white-space:pre-line">${esc(form.companyAddress)}</div>` : ''}
    </div>
    <div style="text-align:right">
      <div style="font-size:28px;font-weight:800;letter-spacing:-.03em;color:#0f172a">QUOTATION</div>
      <div style="font-size:13px;color:#64748b;margin-top:4px">${esc(form.quoteNo) || '—'}</div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:28px;">
    <div>
      <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8;margin-bottom:6px">Bill To</div>
      <div style="font-size:15px;font-weight:700;color:#0f172a">${esc(form.clientName) || '—'}</div>
      ${form.clientContact ? `<div style="font-size:13px;color:#475569;margin-top:2px">${esc(form.clientContact)}</div>` : ''}
      ${form.clientAddress ? `<div style="font-size:12px;color:#64748b;margin-top:4px;white-space:pre-line">${esc(form.clientAddress)}</div>` : ''}
    </div>
    <div style="text-align:right">
      <div style="margin-bottom:8px">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8;margin-bottom:3px">Date</div>
        <div style="font-weight:600;color:#0f172a">${fmtDate(form.quoteDate)}</div>
      </div>
      <div>
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8;margin-bottom:3px">Valid Until</div>
        <div style="font-weight:600;color:#0f172a">${fmtDate(form.quoteValid)}</div>
      </div>
    </div>
  </div>

  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
    <thead>
      <tr style="background:#0f172a;color:white;">
        <th style="padding:10px 12px;text-align:center;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;width:36px">#</th>
        <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;">Item &amp; Description</th>
        <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;width:60px">Qty</th>
        <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;width:120px">Unit Price</th>
        <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;width:120px">Total</th>
      </tr>
    </thead>
    <tbody>${itemRows}</tbody>
  </table>

  <div style="display:flex;justify-content:flex-end;margin-bottom:28px;">
    <div style="width:240px;">
      <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0"><span>Subtotal</span><span>${fmt(subtotal, form.currency)}</span></div>
      ${form.discountPct > 0 ? `<div style="display:flex;justify-content:space-between;padding:8px 0;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0"><span>Discount (${form.discountPct}%)</span><span style="color:#ef4444">−${fmt(discountAmt, form.currency)}</span></div>` : ''}
      ${form.taxPct > 0 ? `<div style="display:flex;justify-content:space-between;padding:8px 0;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0"><span>${tl} (${form.taxPct}%)</span><span>+${fmt(taxAmt, form.currency)}</span></div>` : ''}
      <div style="display:flex;justify-content:space-between;padding:12px 0;font-size:16px;font-weight:800;color:#0f172a;border-top:2px solid #0f172a"><span>Grand Total</span><span>${fmt(grand, form.currency)}</span></div>
    </div>
  </div>

  ${form.terms || form.notes ? `
    <div style="border-top:1px solid #e2e8f0;padding-top:16px;font-size:12px;color:#64748b;line-height:1.8;">
      ${form.terms ? `<div style="font-weight:700;color:#475569;margin-bottom:4px">Terms &amp; Conditions</div><div style="white-space:pre-line">${esc(form.terms)}</div>` : ''}
      ${form.notes ? `<div style="margin-top:10px"><strong>Note:</strong> ${esc(form.notes)}</div>` : ''}
    </div>` : ''}
</div>
<button class="print-btn no-print" onclick="window.print()">🖨 Print</button>
</body></html>`;
}
