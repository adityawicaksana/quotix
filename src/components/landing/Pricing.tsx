import { Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "Gratis",
    period: "selamanya",
    quotas: "5 penawaran / bulan",
    features: [
      "Template penawaran profesional",
      "Perhitungan & pajak otomatis",
      "Email support",
      "Tanpa kartu kredit",
    ],
    cta: "Mulai Gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "Rp 49.000",
    period: "/ bulan",
    quotas: "35 penawaran / bulan",
    features: [
      "Semua fitur Free, plus:",
      "Custom header & footer (logo, brand)",
      "Batch download PDF",
      "Riwayat & duplicate cepat",
      "Priority support",
    ],
    cta: "Coba 14 Hari Gratis",
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Harga
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Sederhana. Tanpa biaya tersembunyi.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Mulai dari nol rupiah. Upgrade kapan pun saat butuh lebih.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl border p-8 transition-all ${
                t.highlighted
                  ? "border-primary/30 bg-primary-soft/40 shadow-elevated"
                  : "border-border bg-card shadow-soft hover:shadow-card"
              }`}
            >
              {t.highlighted && (
                <span className="absolute -top-3 left-8 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-soft">
                  <Sparkles className="h-3 w-3" />
                  Populer
                </span>
              )}
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {t.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-foreground">
                  {t.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {t.period}
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-foreground">
                {t.quotas}
              </p>

              <ul className="mt-6 space-y-3">
                {t.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-all ${
                  t.highlighted
                    ? "bg-primary text-primary-foreground shadow-elevated hover:bg-[var(--color-primary-hover)] hover:scale-[1.02]"
                    : "border border-border bg-background text-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
