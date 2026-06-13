// ── CURRENCY ──────────────────────────────────────────────────────────────────
export type Currency = 'IDR' | 'USD' | 'EUR' | 'SGD' | 'MYR';

// ── LINE ITEM ─────────────────────────────────────────────────────────────────
export interface LineItem {
  id: string;
  name: string;
  desc: string;
  qty: number;
  price: number;
}

// ── MAIN FORM STATE ───────────────────────────────────────────────────────────
export interface QuotationForm {
  companyName: string;
  companyAddress: string;
  quoteNo: string;
  quoteDate: string;
  quoteValid: string;
  clientName: string;
  clientContact: string;
  clientAddress: string;
  currency: Currency;
  discountPct: number;
  taxPct: number;
  items: LineItem[];
  terms: string;
  notes: string;
}

// ── COMPUTED TOTALS ───────────────────────────────────────────────────────────
export interface QuotationTotals {
  subtotal: number;
  discountAmt: number;
  afterDisc: number;
  taxAmt: number;
  grand: number;
}

// ── CHANGE DETECTION SNAPSHOT ─────────────────────────────────────────────────
export interface ConfirmedSnapshot {
  clientName: string;
  quoteNo: string;
  quoteDate: string;
  discountPct: number;
  taxPct: number;
  grand: number;
  itemCount: number;
}
