import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";
import recursosSymbol from "@/assets/recursos-symbol.asset.json";
import recursosWordmark from "@/assets/recursos-wordmark.png";

const links = [
  { hash: "recursos", label: "Recursos" },
  { hash: "como-funciona", label: "Cómo funciona" },
  { hash: "sobre", label: "Sobre el proyecto" },
];

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Recursos para NDs, inicio">
      <img src={recursosSymbol.url} alt="" width={256} height={256} className="size-9 shrink-0 sm:size-10" />
      <img src={recursosWordmark} alt="Recursos para NDs" width={294} height={37} className="h-4 w-auto sm:h-[18px]" />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.hash} to="/" hash={l.hash} className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
          <Link to="/" hash="recursos" onClick={() => track("nav_explore")} className={buttonVariants({ variant: "ivory", size: "default" })}>
            Explorar recursos
          </Link>
        </nav>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          className="size-11 rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </Button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Móvil" className="border-t border-border bg-background px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.hash}>
                <Link to="/" hash={l.hash} onClick={() => setOpen(false)} className="block py-2 text-lg font-semibold text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/" hash="recursos" onClick={() => { setOpen(false); track("nav_explore"); }} className={cn(buttonVariants({ variant: "ivory", size: "xl" }), "w-full")}>
                Explorar recursos
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
