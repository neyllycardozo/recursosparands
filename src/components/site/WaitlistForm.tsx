import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { joinWaitlist, waitlistSchema } from "@/lib/leads";
import { trackWaitlistLead } from "@/lib/pixel";
import { sendToAppsScript } from "@/lib/apps-script";

type Props = { productSlug: string; productName: string };

export function WaitlistForm({ productSlug, productName }: Props) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [already, setAlready] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    const parsed = waitlistSchema.safeParse({ email, productSlug, consent });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    setError(null);
    setState("loading");
    try {
      // Google Sheets is the primary destination for this form. Supabase is
      // a secondary copy and must not turn a successful sheet submission into
      // a visible failure.
      const [dbResult] = await Promise.all([
        joinWaitlist(parsed.data).catch(() => null),
        sendToAppsScript(productName, parsed.data.email),
      ]);
      setAlready(dbResult?.alreadyJoined ?? false);
      setEmail("");
      setState("success");
      void trackWaitlistLead(productSlug);
    } catch {
      setState("error");
      setError("No pudimos enviar tu registro a la hoja de cálculo. Intenta de nuevo en un momento.");
    }
  }

  if (state === "success") {
    return (
      <div role="status" className="rounded-2xl bg-accent p-5 text-accent-foreground">
        <CheckCircle2 className="mb-2 size-7 text-cool-highlight" aria-hidden />
        <p className="font-semibold">
          {already ? "Ya estabas en la lista." : "¡Listo! Quedaste registrado en la lista de acceso anticipado."}
        </p>
        <p className="mt-1 text-sm">
          Te escribiremos solo para contarte novedades de <strong>{productName}</strong>. Puedes pedir que borremos tu correo cuando quieras.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <label htmlFor={`email-${productSlug}`} className="block text-sm font-semibold">
        Tu correo
      </label>
      <input
        id={`email-${productSlug}`}
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="nombre@correo.com"
        className="h-12 w-full rounded-xl border-2 border-input bg-card px-4 text-base outline-none focus:border-ring"
        aria-invalid={!!error}
        aria-describedby={error ? `err-${productSlug}` : undefined}
      />
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 size-5 accent-primary"
        />
        <span>Acepto recibir correos sobre este recurso. No compartimos tu correo y no pedimos datos de salud.</span>
      </label>
      {error && (
        <p id={`err-${productSlug}`} role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" variant="brand" size="xl" className="w-full" disabled={state === "loading"}>
        {state === "loading" ? <><Loader2 className="animate-spin" aria-hidden /> Guardando…</> : "Quiero acceso anticipado"}
      </Button>
    </form>
  );
}
