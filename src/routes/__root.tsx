import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CookieBanner } from "@/components/site/CookieBanner";
import { initPixel } from "@/lib/pixel";
import { getInitialLocale, I18nProvider, useI18n, type Locale } from "@/lib/i18n";
import { getRequestHeader } from "@tanstack/react-start/server";

function NotFoundComponent() {
  return <I18nProvider><NotFoundContent /></I18nProvider>;
}

function NotFoundContent() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t("error.notFound")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("error.notFoundDetail")}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("error.home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent(props: ErrorComponentProps) {
  return <I18nProvider><ErrorContent {...props} /></I18nProvider>;
}

function ErrorContent({ error, reset }: ErrorComponentProps) {
  const { t } = useI18n();
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t("error.load")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("error.loadDetail")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("error.retry")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t("error.home")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient; initialLocale?: Locale }>()({
  beforeLoad: ({ location }) => {
    const cookieHeader =
      typeof window === "undefined" ? getRequestHeader("cookie") : document.cookie;
    return {
      initialLocale: getInitialLocale(
        location.search as Record<string, unknown>,
        cookieHeader,
      ),
    };
  },
  // The rendered HTML depends on the visitor's language cookie; never serve a cached
  // document rendered for a different language.
  headers: () => ({
    "Cache-Control": "private, no-store",
    Vary: "Cookie",
  }),
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Recursos para NDs" },
      { name: "description", content: "Recursos digitales prácticos para la vida cotidiana neurodivergente." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { initialLocale } = Route.useRouteContext();
  return <I18nProvider initialLocale={initialLocale}><RootContent /></I18nProvider>;
}

function RootContent() {
  const { queryClient } = Route.useRouteContext();
  const { t, ready } = useI18n();

  useEffect(() => {
    void initPixel();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {ready ? (
        <>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
            {t("cookie.skip")}
          </a>
          <main id="main">
            <Outlet />
          </main>
          <CookieBanner />
        </>
      ) : (
        <LoadingSkeleton />
      )}
    </QueryClientProvider>
  );
}

function LoadingSkeleton() {
  const block = "animate-pulse rounded-md bg-muted/80";

  return (
    <div aria-hidden="true" className="min-h-screen overflow-hidden bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-5 px-5 py-2">
          <div className={`${block} h-11 w-28`} />
          <div className="hidden items-center gap-6 md:flex">
            <div className={`${block} h-3 w-16`} />
            <div className={`${block} h-3 w-24`} />
            <div className={`${block} h-3 w-20`} />
          </div>
          <div className="flex items-center gap-2">
            <div className={`${block} h-9 w-20`} />
            <div className={`${block} h-10 w-10 rounded-full`} />
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)] md:gap-12 md:py-16">
            <div className="space-y-5">
              <div className={`${block} h-3 w-36`} />
              <div className="space-y-3">
                <div className={`${block} h-11 w-full max-w-[34rem]`} />
                <div className={`${block} h-11 w-4/5 max-w-[28rem]`} />
                <div className={`${block} h-11 w-3/5 max-w-[20rem]`} />
              </div>
              <div className="space-y-2 pt-1">
                <div className={`${block} h-4 w-full max-w-[31rem]`} />
                <div className={`${block} h-4 w-11/12 max-w-[29rem]`} />
                <div className={`${block} h-4 w-2/3 max-w-[21rem]`} />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className={`${block} h-12 w-44 rounded-full`} />
                <div className={`${block} h-12 w-48 rounded-full`} />
              </div>
            </div>
            <div className={`${block} mx-auto h-[300px] w-full max-w-[470px] rounded-3xl sm:h-[340px]`} />
          </div>
        </section>

        <section className="border-b border-border py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-3">
                <div className={`${block} h-3 w-40`} />
                <div className={`${block} h-9 w-full max-w-md`} />
                <div className={`${block} h-9 w-4/5 max-w-sm`} />
              </div>
              <div className="space-y-2 md:justify-self-end md:w-full md:max-w-lg">
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-11/12`} />
                <div className={`${block} h-4 w-3/5`} />
              </div>
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className={`${block} h-36 rounded-xl`} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className={`${block} h-3 w-36`} />
            <div className={`${block} mt-4 h-10 w-3/4 max-w-lg`} />
            <div className={`${block} mt-4 h-4 w-full max-w-xl`} />
            <div className={`${block} mt-3 h-7 w-64 rounded-full`} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className={`${block} h-72 rounded-2xl`} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
