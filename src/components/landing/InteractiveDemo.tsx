import { useMemo, useState } from "react";
import { Download, Share2, FileText, Sparkles } from "lucide-react";

const formatIDR = (n: number) => "Rp " + (n || 0).toLocaleString("id-ID");

export function InteractiveDemo() {
  const [clientName, setClientName] = useState("PT Maju Jaya");
  const [serviceType, setServiceType] = useState("Web Development");
  const [hours, setHours] = useState(40);
  const [rate, setRate] = useState(150_000);
  const [taxOn, setTaxOn] = useState(true);

  const { subtotal, tax, total } = useMemo(() => {
    const sub = hours * rate;
    const t = taxOn ? Math.round(sub * 0.1) : 0;
    return { subtotal: sub, tax: t, total: sub + t };
  }, [hours, rate, taxOn]);

  return (
    <section id="demo" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Demo Interaktif
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Lihat Quotix bekerja—langsung di sini.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ubah angka di kiri, lihat penawaran update di kanan secara real-time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 overflow-hidden rounded-2xl border border-border bg-card shadow-card lg:grid-cols-[440px_1fr]">
          {/* Form */}
          <div className="border-b border-border bg-surface-muted p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              Detail penawaran
            </div>

            <div className="mt-6 space-y-4">
              <Field label="Nama klien">
                <input
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </Field>

              <Field label="Jenis layanan">
                <input
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Jam kerja">
                  <input
                    type="number"
                    min={0}
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm tabular-nums text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>
                <Field label="Rate / jam">
                  <input
                    type="number"
                    min={0}
                    step={10_000}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm tabular-nums text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 text-sm">
                <span className="text-foreground">Termasuk PPN 10%</span>
                <input
                  type="checkbox"
                  checked={taxOn}
                  onChange={(e) => setTaxOn(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-primary)]"
                />
              </label>
            </div>
          </div>

          {/* Output */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <FileText className="h-3.5 w-3.5" />
                Preview penawaran
              </div>
              <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-[color:var(--color-success)]">
                Live preview
              </span>
            </div>

            <div className="py-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Kepada
              </p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {clientName || "—"}
              </p>
            </div>

            <div className="space-y-3 border-y border-border py-4 text-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-foreground">
                    {serviceType || "—"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {hours} jam × {formatIDR(rate)}
                  </p>
                </div>
                <p className="font-medium tabular-nums text-foreground">
                  {formatIDR(subtotal)}
                </p>
              </div>
            </div>

            <div className="space-y-2 py-4 text-sm">
              <Row label="Subtotal" value={formatIDR(subtotal)} muted />
              <Row
                label="PPN 10%"
                value={taxOn ? formatIDR(tax) : "—"}
                muted
              />
              <div className="mt-2 flex items-center justify-between border-t border-border pt-3 text-base">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-xl font-bold tabular-nums text-primary">
                  {formatIDR(total)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <DemoBtn icon={Download}>Download PDF</DemoBtn>
              <DemoBtn icon={Share2}>Bagikan</DemoBtn>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Daftar gratis untuk mengaktifkan download & share.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div
      className={`flex justify-between ${
        muted ? "text-muted-foreground" : "text-foreground"
      }`}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}

function DemoBtn({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title="Aktifkan dengan mendaftar"
      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  );
}
