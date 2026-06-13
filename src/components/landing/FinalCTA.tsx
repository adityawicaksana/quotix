import { ArrowRight, CheckCircle2 } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="cta" className="px-6 py-20 sm:py-28">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-gradient-cta px-6 py-16 text-center shadow-card sm:px-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-32 -z-0 h-64 bg-[radial-gradient(ellipse_at_top,var(--color-primary-soft),transparent_70%)]"
        />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Siap bikin penawaran 3× lebih cepat?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Mulai gratis hari ini—5 penawaran per bulan, tanpa kartu kredit,
            tanpa ribet.
          </p>

          <a
            href="#"
            className="group mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-elevated transition-all hover:bg-[var(--color-primary-hover)] hover:scale-[1.02]"
          >
            Buat Penawaran Pertama Anda
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Setup &lt; 1 menit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Batal kapan saja
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
