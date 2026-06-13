import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { CoreValue } from "@/components/landing/CoreValue";
import { InteractiveDemo } from "@/components/landing/InteractiveDemo";
import { SocialProof } from "@/components/landing/SocialProof";
import { Pricing } from "@/components/landing/Pricing";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quotix — Bikin penawaran profesional dalam 3 menit" },
      {
        name: "description",
        content:
          "Quotix bantu freelancer & UKM Indonesia bikin penawaran profesional dalam 3 menit—tanpa hitung-hitungan manual, tanpa stress desain. Gratis 5 penawaran/bulan.",
      },
      { property: "og:title", content: "Quotix — Penawaran profesional dalam 3 menit" },
      {
        property: "og:description",
        content:
          "Canva untuk penawaran. Cepat, akurat, rapi. Dibuat untuk freelancer & UKM Indonesia.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <CoreValue />
        <InteractiveDemo />
        <SocialProof />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
