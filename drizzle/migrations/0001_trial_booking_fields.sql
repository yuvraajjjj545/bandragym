ALTER TABLE public.contact_messages
  ADD COLUMN phone text NOT NULL DEFAULT '',
  ADD COLUMN fitness_goal text NOT NULL DEFAULT '',
  ADD COLUMN visit_date date,
  ADD COLUMN visit_time text NOT NULL DEFAULT '',
  ADD COLUMN member_status text NOT NULL DEFAULT 'pending',
  ADD COLUMN owner_notes text NOT NULL DEFAULT '';
ALTER TABLE public.contact_messages ALTER COLUMN email SET DEFAULT '';
ALTER TABLE public.contact_messages ADD CONSTRAINT contact_messages_member_status_check
  CHECK (member_status IN ('pending','contacted','joined','not_joined'));

DROP POLICY "contact_messages insert anon" ON public.contact_messages;
DROP POLICY "contact_messages insert auth" ON public.contact_messages;

CREATE POLICY "contact_messages insert anon" ON public.contact_messages FOR INSERT TO anon
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 200
  AND (email = '' OR (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' AND length(email) <= 320))
  AND length(btrim(subject)) BETWEEN 1 AND 300
  AND length(btrim(message)) BETWEEN 1 AND 10000
  AND length(btrim(inquiry_type)) BETWEEN 1 AND 100
  AND length(phone) <= 30 AND length(fitness_goal) <= 300 AND length(visit_time) <= 50
  AND member_status = 'pending' AND owner_notes = ''
);
CREATE POLICY "contact_messages insert auth" ON public.contact_messages FOR INSERT TO authenticated
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 200
  AND (email = '' OR (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' AND length(email) <= 320))
  AND length(btrim(subject)) BETWEEN 1 AND 300
  AND length(btrim(message)) BETWEEN 1 AND 10000
  AND length(btrim(inquiry_type)) BETWEEN 1 AND 100
  AND length(phone) <= 30 AND length(fitness_goal) <= 300 AND length(visit_time) <= 50
  AND member_status = 'pending' AND owner_notes = ''
);

ALTER PUBLICATION supabase_realtime ADD TABLE public.contact_messages;