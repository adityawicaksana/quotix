import { createContext, useContext } from 'react';
import type { QuotationStore } from '@/hooks/useQuotationStore';

// ── CONTEXT ───────────────────────────────────────────────────────────────────
export const QuotationContext = createContext<QuotationStore | null>(null);

// ── HOOK ──────────────────────────────────────────────────────────────────────
export function useQuotation(): QuotationStore {
  const ctx = useContext(QuotationContext);
  if (!ctx) {
    throw new Error('useQuotation must be used within a QuotationContext.Provider');
  }
  return ctx;
}
