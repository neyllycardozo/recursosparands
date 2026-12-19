import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { sendSuggestionToAppsScript } from "@/lib/apps-script";
import { sendSuggestion, suggestionSchema, track } from "@/lib/leads";

export function SuggestionDialog({ trigger }: { trigger: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function reset(o: boolean) {
    setOpen(o);
    if (o) track("open_suggestion");
    if (!o && state === "success") {
      setMessage(""); setEmail(""); setConsent(false); setState("idle");
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    const parsed = suggestionSchema.safeParse({ message, email, consent });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Revisa los datos");
    setError(null);
    setState("loading");
    try {
      // Google Sheets is the primary destination. Keep Supabase as a
      // best-effort secondary copy so its availability cannot mask a saved idea.
      await Promise.all([
        sendSuggestionToAppsScript(parsed.data.message, parsed.data.email ?? ""),
        sendSuggestion(parsed.data).catch(() => undefined),
      ]);
      setMessage(""); setEmail(""); setConsent(false);
      setState("success");
      setTimeout(() => { setOpen(false); setState("idle"); }, 2500);
    } catch {
      setState("error");
      setError("No pudimos enviar tu idea a la hoja de cálculo. Intenta de nuevo.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={reset}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="rounded-3xl bg-card sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl">Sugiere una idea</DialogTitle>
          <DialogDescription>¿Qué situación cotidiana te gustaría que fuera más fácil?</DialogDescription>
        </DialogHeader>
        {state === "success" ? (
          <div role="status" className="rounded-2xl bg-accent p-5">
            <CheckCircle2 className="mb-2 size-7 text-cool-highlight" aria-hidden />
            <p className="font-semibold">¡Gracias! Recibimos tu idea.</p>
            <p className="mt-1 text-sm">La leemos con calma y nos ayuda a decidir qué crear.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-3">
            <label htmlFor="sug-msg" className="block text-sm font-semibold">Tu idea</label>
            <textarea id="sug-msg" rows={4} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="Ej.: algo para organizar trámites que me dan ansiedad…"
              className="w-full rounded-xl border-2 border-input bg-background p-3 text-base outline-none focus:border-ring" />
            <p className="text-xs text-muted-foreground">Por favor no incluyas datos de salud ni información personal sensible.</p>
            <label htmlFor="sug-email" className="block text-sm font-semibold">Correo (opcional)</label>
            <input id="sug-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-input bg-background px-4 text-base outline-none focus:border-ring" />
            {email && (
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 accent-primary" />
                <span>Acepto que me escriban sobre esta sugerencia.</span>
              </label>
            )}
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
            <Button type="submit" variant="brand" size="xl" className="w-full" disabled={state === "loading"}>
              {state === "loading" ? <><Loader2 className="animate-spin" aria-hidden /> Enviando…</> : "Enviar idea"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
