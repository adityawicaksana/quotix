import { ArrowRight, CheckCircle2 } from "lucide-react";
import { QuotationPreview } from "./QuotationPreview";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,var(--color-primary-soft),transparent_60%)]"
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Baru: AI-assisted item description
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground text-balance sm:text-5xl lg:text-[56px]">
            Bikin penawaran tanpa buang-buang waktu.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Quotix membuat penawaran profesional dalam 3 menit—tanpa
            hitung-hitungan manual, tanpa stress desain. Dibangun untuk
            freelancer dan pemilik UKM yang butuh kecepatan.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a
              href="#cta"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-elevated transition-all hover:bg-[var(--color-primary-hover)] hover:scale-[1.02]"
            >
              Buat Penawaran Pertama Anda
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Gratis 5 penawaran/bulan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Tanpa kartu kredit
            </span>
          </div>
        </div>

        <div
          className="animate-fade-up lg:justify-self-end"
          style={{ animationDelay: "120ms" }}
        >
          <QuotationPreview />
        </div>
      </div>
    </section>
  );
}
