import { Zap, Calculator, Sparkles, Check, X } from "lucide-react";

const comparisons = [
  {
    label: "Waktu",
    bad: "45 menit per penawaran",
    good: "3 menit per penawaran",
  },
  {
    label: "Akurasi",
    bad: "“Duh, hitung berapa sih?”",
    good: "Subtotal & pajak otomatis",
  },
  {
    label: "Desain",
    bad: "Buka Word, atur ulang format",
    good: "Template profesional siap pakai",
  },
];

const pillars = [
  {
    icon: Zap,
    title: "Cepat",
    desc: "3 menit dari kosong ke siap kirim.",
  },
  {
    icon: Calculator,
    title: "Akurat",
    desc: "Hitungan, pajak, dan diskon otomatis.",
  },
  {
    icon: Sparkles,
    title: "Rapi",
    desc: "Template profesional yang terlihat mahal.",
  },
];

export function CoreValue() {
  return (
    <section id="features" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Kenapa Quotix
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Penawaran yang rapi, tanpa drama.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Quotix menghilangkan chaos penawaran dengan automasi perhitungan
            dan template profesional. Hasilnya: lebih banyak deal, lebih
            sedikit stress.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="grid grid-cols-[1fr_1fr] border-b border-border bg-surface-muted text-sm font-semibold sm:grid-cols-[140px_1fr_1fr]">
            <div className="hidden p-4 text-muted-foreground sm:block" />
            <div className="p-4 text-muted-foreground">Tanpa Quotix</div>
            <div className="p-4 text-primary">Dengan Quotix</div>
          </div>
          {comparisons.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1fr_1fr] items-center text-sm sm:grid-cols-[140px_1fr_1fr] ${
                i !== comparisons.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="hidden p-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:block">
                {row.label}
              </div>
              <div className="flex items-start gap-2 p-4 text-muted-foreground">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                <span>{row.bad}</span>
              </div>
              <div className="flex items-start gap-2 bg-primary-soft/40 p-4 text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span className="font-medium">{row.good}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-card"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
