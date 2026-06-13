import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm sm:flex-row">
        <div className="flex items-center gap-2 text-background">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="font-semibold">Quotix</span>
          <span className="ml-2 text-background/60">
            © {new Date().getFullYear()} Quotix. All rights reserved.
          </span>
        </div>
        <nav className="flex items-center gap-6 text-background/60">
          <a href="#" className="transition hover:text-background">
            Privacy
          </a>
          <a href="#" className="transition hover:text-background">
            Terms
          </a>
          <a href="#" className="transition hover:text-background">
            Kontak
          </a>
        </nav>
      </div>
    </footer>
  );
}
