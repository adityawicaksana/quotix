import { useState, useEffect, useCallback } from 'react';
import type { QuotationForm, LineItem, Currency } from '@/types/quotation';
import { generateQuoteNo, toDateInput } from '@/lib/quotation-utils';

const STORAGE_KEY = 'quotix_draft';

// ── DEFAULT FORM ──────────────────────────────────────────────────────────────
function getDefaultForm(): QuotationForm {
  const today = new Date();
  const validUntil = new Date();
  validUntil.setDate(today.getDate() + 30);

  return {
    companyName: '',
    companyAddress: '',
    quoteNo: generateQuoteNo(),
    quoteDate: toDateInput(today),
    quoteValid: toDateInput(validUntil),
    clientName: '',
    clientContact: '',
    clientAddress: '',
    currency: 'IDR',
    discountPct: 0,
    taxPct: 11,
    items: [{ id: crypto.randomUUID(), name: '', desc: '', qty: 1, price: 0 }],
    terms: '',
    notes: '',
  };
}

// ── STORAGE HELPERS ───────────────────────────────────────────────────────────
function loadFromStorage(): QuotationForm | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as QuotationForm;
  } catch {
    return null;
  }
}

function saveToStorage(form: QuotationForm): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  } catch {
    // Storage unavailable or quota exceeded — fail silently
  }
}

// ── HOOK ──────────────────────────────────────────────────────────────────────
export function useQuotationStore() {
  const [form, setForm] = useState<QuotationForm>(() => loadFromStorage() ?? getDefaultForm());
  // Logo is NOT persisted to localStorage (base64 can be 500KB+)
  const [logoDataURL, setLogoDataURL] = useState<string | null>(null);

  // Auto-save on every form change
  useEffect(() => {
    saveToStorage(form);
  }, [form]);

  // ── Field updater
  const updateField = useCallback(
    <K extends keyof QuotationForm>(key: K, value: QuotationForm[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  // ── Currency shortcut (common operation)
  const updateCurrency = useCallback((currency: Currency) => {
    setForm((prev) => ({ ...prev, currency }));
  }, []);

  // ── Line item operations
  const addItem = useCallback(() => {
    const newItem: LineItem = {
      id: crypto.randomUUID(),
      name: '',
      desc: '',
      qty: 1,
      price: 0,
    };
    setForm((prev) => ({ ...prev, items: [...prev.items, newItem] }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setForm((prev) => ({ ...prev, items: prev.items.filter((item) => item.id !== id) }));
  }, []);

  const updateItem = useCallback((id: string, patch: Partial<Omit<LineItem, 'id'>>) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  // ── Reset
  const resetForm = useCallback(() => {
    const fresh = getDefaultForm();
    setForm(fresh);
    setLogoDataURL(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return {
    form,
    logoDataURL,
    setLogoDataURL,
    updateField,
    updateCurrency,
    addItem,
    removeItem,
    updateItem,
    resetForm,
  };
}

export type QuotationStore = ReturnType<typeof useQuotationStore>;
