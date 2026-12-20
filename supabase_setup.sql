begin;
create table public.makeover_looks (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default clock_timestamp(),
 designer text not null check (char_length(btrim(designer)) between 1 and 24 and designer=btrim(designer) and designer !~ '[[:cntrl:]]'),
 face smallint not null check(face between 0 and 4),
 hair smallint not null check(hair between 0 and 23),
 hair_color smallint not null check(hair_color between 0 and 9),
 shadow smallint not null check(shadow between -1 and 9),
 lipstick smallint not null check(lipstick between -1 and 9),
 earrings smallint not null check(earrings between -1 and 23),
 glitter smallint not null check(glitter between -1 and 9),
 accessory smallint not null check(accessory between -1 and 23),
 necklace smallint not null check(necklace between -1 and 23)
);
create index makeover_looks_recent_idx on public.makeover_looks(created_at desc,id desc);
alter table public.makeover_looks enable row level security;
revoke all on table public.makeover_looks from public,anon,authenticated;
grant select on table public.makeover_looks to anon,authenticated;
grant insert (designer,face,hair,hair_color,shadow,lipstick,earrings,glitter,accessory,necklace)
 on public.makeover_looks to anon,authenticated;
create policy "Anyone can view the shared lookbook" on public.makeover_looks for select to anon,authenticated using (true);
create policy "Anyone can add a nickname look" on public.makeover_looks for insert to anon,authenticated with check (true);
-- Internal trigger only, not an exposed RPC. The public cannot delete or update
-- rows directly. Serialize inserts so the newest 16 are retained.
create schema makeover_private;
revoke all on schema makeover_private from public,anon,authenticated;
create function makeover_private.keep_latest_looks() returns trigger
language plpgsql security definer set search_path=pg_catalog as $$
begin
 if tg_op <> 'INSERT' or tg_table_schema <> 'public' or tg_table_name <> 'makeover_looks' then
   raise exception 'Invalid trigger invocation';
 end if;
 -- This public gallery intentionally accepts anonymous saves; for an
 -- authenticated API request a valid user id is required.
 if (coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb->>'role') = 'authenticated'
    and auth.uid() is null then
   raise exception 'Missing authenticated user';
 end if;
 perform pg_advisory_xact_lock(768034419,16);
 new.created_at := clock_timestamp();
 delete from public.makeover_looks
  where id in (select id from public.makeover_looks order by created_at desc,id desc offset 15);
 return new;
end $$;
revoke all on function makeover_private.keep_latest_looks() from public,anon,authenticated;
create trigger makeover_limit_16 before insert on public.makeover_looks
for each row execute function makeover_private.keep_latest_looks();
commit;
