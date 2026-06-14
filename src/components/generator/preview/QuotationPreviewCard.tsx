import { useQuotation } from '../QuotationContext';
import { calcTotals, fmt, fmtDate, esc, taxLabel, getVisibleItems } from '@/lib/quotation-utils';

export function QuotationPreviewCard() {
  const { form, logoDataURL } = useQuotation();
  const visibleItems = getVisibleItems(form.items);
  const { subtotal, discountAmt, taxAmt, grand } = calcTotals(
    visibleItems,
    form.discountPct,
    form.taxPct,
  );
  const tl = taxLabel(form.currency);
  const hasContent = form.companyName || form.clientName || visibleItems.length > 0;

  if (!hasContent) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center gap-3 text-muted-foreground">
        <span className="text-4xl">📄</span>
        <p className="text-[13px]">Fill in the form to see your quotation preview</p>
      </div>
    );
  }

  return (
    <div className="preview-card min-h-[500px]">
      {/* ── HEADER ─────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          paddingBottom: '16px',
          borderBottom: '2px solid #0f172a',
          marginBottom: '16px',
        }}
      >
        <div>
          {logoDataURL ? (
            <img
              src={logoDataURL}
              alt="logo"
              style={{ maxHeight: '40px', maxWidth: '110px', objectFit: 'contain' }}
            />
          ) : (
            <div style={{ fontSize: '10px', color: '#94a3b8', fontStyle: 'italic' }}>No logo</div>
          )}
          {form.companyName && (
            <div
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#0f172a',
                letterSpacing: '-0.02em',
                marginTop: '4px',
              }}
              dangerouslySetInnerHTML={{ __html: esc(form.companyName) }}
            />
          )}
          {form.companyAddress && (
            <div
              style={{ fontSize: '9px', color: '#64748b', marginTop: '2px', whiteSpace: 'pre-line' }}
              dangerouslySetInnerHTML={{ __html: esc(form.companyAddress) }}
            />
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.02em', color: '#0f172a', lineHeight: 1 }}>
            QUOTATION
          </div>
          <div style={{ fontSize: '10px', color: '#64748b', marginTop: '4px' }}>
            {form.quoteNo || 'QUO-XXXX'}
          </div>
        </div>
      </div>

      {/* ── META ───────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
        <div>
          <div style={{ fontSize: '8.5px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '3px' }}>
            Bill To
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 500, color: '#1e293b' }}>
            {form.clientName || '—'}
          </div>
          {form.clientContact && (
            <div style={{ fontSize: '9.5px', color: '#64748b' }}>{form.clientContact}</div>
          )}
          {form.clientAddress && (
            <div style={{ fontSize: '9px', color: '#64748b', marginTop: '2px', whiteSpace: 'pre-line' }}>
              {form.clientAddress}
            </div>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ marginBottom: '4px' }}>
            <div style={{ fontSize: '8.5px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '3px' }}>Date</div>
            <div style={{ fontSize: '10.5px', fontWeight: 500 }}>{fmtDate(form.quoteDate)}</div>
          </div>
          <div>
            <div style={{ fontSize: '8.5px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '3px' }}>Valid Until</div>
            <div style={{ fontSize: '10.5px', fontWeight: 500 }}>{fmtDate(form.quoteValid)}</div>
          </div>
        </div>
      </div>

      {/* ── ITEMS TABLE ─────────────────────────────── */}
      <table className="pv-table">
        <thead>
          <tr>
            <th style={{ width: '24px' }}>#</th>
            <th>Item &amp; Description</th>
            <th style={{ width: '36px', textAlign: 'right' }}>Qty</th>
            <th style={{ width: '80px', textAlign: 'right' }}>Unit Price</th>
            <th style={{ width: '80px', textAlign: 'right' }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {visibleItems.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', color: '#94a3b8', fontStyle: 'italic', padding: '14px 8px' }}>
                No items added yet
              </td>
            </tr>
          ) : (
            visibleItems.map((item, i) => (
              <tr key={item.id}>
                <td>{i + 1}</td>
                <td>
                  <div style={{ fontWeight: 600, color: '#1e293b' }}>{item.name || '—'}</div>
                  {item.desc && (
                    <div style={{ fontSize: '8.5px', color: '#64748b', marginTop: '1px' }}>
                      {item.desc}
                    </div>
                  )}
                </td>
                <td style={{ textAlign: 'right' }}>{item.qty.toLocaleString()}</td>
                <td style={{ textAlign: 'right' }}>{fmt(item.price, form.currency)}</td>
                <td style={{ textAlign: 'right', fontWeight: 500 }}>
                  {fmt(item.qty * item.price, form.currency)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ── TOTALS ──────────────────────────────────── */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '14px' }}>
        <div style={{ width: '170px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '9.5px', color: '#475569' }}>
            <span>Subtotal</span><span>{fmt(subtotal, form.currency)}</span>
          </div>
          {form.discountPct > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '9.5px', color: '#475569' }}>
              <span>Discount ({form.discountPct}%)</span>
              <span style={{ color: '#ef4444' }}>− {fmt(discountAmt, form.currency)}</span>
            </div>
          )}
          {form.taxPct > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '9.5px', color: '#475569' }}>
              <span>{tl} ({form.taxPct}%)</span>
              <span>+ {fmt(taxAmt, form.currency)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '6px', borderTop: '1.5px solid #0f172a', fontSize: '11px', fontWeight: 700, color: '#0f172a' }}>
            <span>Grand Total</span><span>{fmt(grand, form.currency)}</span>
          </div>
        </div>
      </div>

      {/* ── FOOTER ──────────────────────────────────── */}
      {(form.terms || form.notes) && (
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '10px', fontSize: '8.5px', color: '#94a3b8', lineHeight: 1.7 }}>
          {form.terms && (
            <>
              <div style={{ fontWeight: 600, color: '#64748b', marginBottom: '3px' }}>Terms &amp; Conditions</div>
              <div style={{ whiteSpace: 'pre-line' }}>{form.terms}</div>
            </>
          )}
          {form.notes && (
            <div style={{ marginTop: '6px' }}>
              <span style={{ fontWeight: 600, color: '#64748b' }}>Note: </span>{form.notes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
