import { Star } from "lucide-react";

const stats = [
  { value: "3 menit", label: "Rata-rata waktu buat penawaran" },
  { value: "1.200+", label: "Freelancer & UKM aktif" },
  { value: "4.8/5", label: "Rating dari pengguna" },
];

export function SocialProof() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Dipercaya
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
          Dipercaya oleh freelancer & UKM Indonesia.
        </h2>

        <figure className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-card">
          <div className="flex justify-center gap-0.5 text-[color:var(--color-warning)]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-4 text-lg leading-relaxed text-foreground text-balance">
            “Quotix menghemat 3 jam per minggu saya dalam membuat penawaran.
            Sekarang saya bisa fokus close deals, bukan main-main di Excel.”
          </blockquote>
          <figcaption className="mt-5 flex items-center justify-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              BS
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">
                Budi Santoso
              </p>
              <p className="text-xs text-muted-foreground">
                Freelancer Web Design
              </p>
            </div>
          </figcaption>
        </figure>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card p-6 shadow-soft"
            >
              <dt className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                {s.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
