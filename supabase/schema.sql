-- Contact form storage. Run once in Supabase: SQL Editor > New query > Run.

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  email text not null check (
    char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  message text not null check (char_length(btrim(message)) between 1 and 5000)
);

create index contact_messages_created_at_idx on public.contact_messages (created_at desc);

-- Website visitors may add a message. They can never read, edit or delete one,
-- and cannot set id or created_at. You read messages in the Table Editor.
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant insert (name, email, message) on public.contact_messages to anon;

create policy "Visitors can send a message"
  on public.contact_messages for insert to anon with check (true);

-- Spam protection for the free database: at most 5 messages an hour from one
-- email address and 30 an hour in total. PT429 becomes an HTTP 429 response.
create function public.limit_contact_messages()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.contact_messages
      where created_at > now() - interval '1 hour') >= 30
  or (select count(*) from public.contact_messages
      where created_at > now() - interval '1 hour'
        and lower(email) = lower(new.email)) >= 5
  then
    raise sqlstate 'PT429' using message = 'Too many messages. Try again later.';
  end if;
  return new;
end;
$$;

revoke execute on function public.limit_contact_messages() from public, anon, authenticated;

create trigger limit_contact_messages
  before insert on public.contact_messages
  for each row execute function public.limit_contact_messages();
