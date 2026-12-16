CREATE TABLE public.waitlist_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  product_slug text NOT NULL CHECK (char_length(product_slug) BETWEEN 1 AND 80),
  consent boolean NOT NULL CHECK (consent = true),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (email, product_slug)
);
GRANT INSERT ON public.waitlist_signups TO anon, authenticated;
GRANT ALL ON public.waitlist_signups TO service_role;
ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can join a waitlist" ON public.waitlist_signups FOR INSERT TO anon, authenticated WITH CHECK (consent = true);

CREATE TABLE public.suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message text NOT NULL CHECK (char_length(message) BETWEEN 5 AND 1000),
  email text CHECK (email IS NULL OR (char_length(email) <= 254 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  consent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (email IS NULL OR consent = true)
);
GRANT INSERT ON public.suggestions TO anon, authenticated;
GRANT ALL ON public.suggestions TO service_role;
ALTER TABLE public.suggestions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a suggestion" ON public.suggestions FOR INSERT TO anon, authenticated WITH CHECK (email IS NULL OR consent = true);

CREATE TABLE public.click_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL CHECK (char_length(event_name) BETWEEN 1 AND 60),
  target text CHECK (target IS NULL OR char_length(target) <= 120),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.click_events TO anon, authenticated;
GRANT ALL ON public.click_events TO service_role;
ALTER TABLE public.click_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can log a click" ON public.click_events FOR INSERT TO anon, authenticated WITH CHECK (true);