import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { waitlistSchema } from "@/lib/leads";
import { trackWaitlistLead } from "@/lib/pixel";
import { PRIVACY_NOTICE_VERSION, sendToAppsScript } from "@/lib/apps-script";

type Props = { productSlug: string; productName: string };

export function WaitlistForm({ productSlug, productName }: Props) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading") return;

    // Honeypot: si un bot completa este campo invisible, no enviamos el registro.
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    if (website.trim()) return;

    const parsed = waitlistSchema.safeParse({ email, productSlug, consent });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    setError(null);
    setState("loading");
    try {
      // Google Sheets is the only storage destination for waitlist registrations.
      const result = await sendToAppsScript(
        productName,
        parsed.data.email,
        PRIVACY_NOTICE_VERSION,
        website,
      );

      if (result.status === "duplicate") {
        setState("duplicate");
        return;
      }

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
        <p className="font-semibold">¡Listo! Quedaste registrado en la lista de acceso anticipado.</p>
        <p className="mt-1 text-sm">
          Te escribiremos solo para contarte novedades de <strong>{productName}</strong>. Puedes pedir que borremos tu correo cuando quieras.
        </p>
      </div>
    );
  }

  if (state === "duplicate") {
    return (
      <div role="status" className="rounded-2xl bg-accent p-5 text-accent-foreground">
        <CheckCircle2 className="mb-2 size-7 text-cool-highlight" aria-hidden />
        <p className="font-semibold">¡Ya solicitaste este recurso!</p>
        <p className="mt-1 text-sm">
          Ya tenemos registrada tu solicitud de acceso anticipado para este producto. No necesitas volver a enviarla. Puedes seguir explorando los demás recursos.
        </p>
        <Button
          type="button"
          variant="brand"
          size="lg"
          className="mt-4"
          onClick={() => setState("idle")}
        >
          Entendido
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      {/* Campo trampa: queda fuera de la pantalla y fuera del recorrido del teclado. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor={`website-${productSlug}`}>Deja este campo vacío</label>
        <input
          id={`website-${productSlug}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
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
        <span>Acepto recibir novedades por correo sobre este recurso. Mi correo y el recurso elegido se guardarán mediante Google Sheets. Consulta la <Link to="/privacidad" className="font-semibold underline underline-offset-2">política de privacidad</Link>.</span>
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
