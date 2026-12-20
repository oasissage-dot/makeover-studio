begin;
alter table public.makeover_looks
  drop constraint makeover_looks_face_check,
  add constraint makeover_looks_face_check check (face between 0 and 29),
  drop constraint makeover_looks_hair_check,
  add constraint makeover_looks_hair_check check (hair between 0 and 29),
  drop constraint makeover_looks_hair_color_check,
  add constraint makeover_looks_hair_color_check check (hair_color between 0 and 29),
  drop constraint makeover_looks_shadow_check,
  add constraint makeover_looks_shadow_check check (shadow between -1 and 29),
  drop constraint makeover_looks_lipstick_check,
  add constraint makeover_looks_lipstick_check check (lipstick between -1 and 29),
  drop constraint makeover_looks_earrings_check,
  add constraint makeover_looks_earrings_check check (earrings between -1 and 29),
  drop constraint makeover_looks_glitter_check,
  add constraint makeover_looks_glitter_check check (glitter between -1 and 29),
  drop constraint makeover_looks_accessory_check,
  add constraint makeover_looks_accessory_check check (accessory between -1 and 29),
  drop constraint makeover_looks_necklace_check,
  add constraint makeover_looks_necklace_check check (necklace between -1 and 29);

-- This is intentionally a public, no-login gallery. Its user-approved
-- removal action accepts exactly one UUID, never an arbitrary filter or SQL.
-- Keep the privileged implementation private and direct table DELETE revoked.
create function makeover_private.remove_look_by_id(look_id uuid)
returns boolean language plpgsql security definer
set search_path = pg_catalog
as $$
declare
  request_role text := coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb->>'role';
  removed_count integer;
begin
  if request_role is null or request_role not in ('anon','authenticated') then
    raise exception 'Invalid gallery request';
  end if;
  if request_role='authenticated' and auth.uid() is null then
    raise exception 'Missing authenticated user';
  end if;
  if look_id is null then return false; end if;
  perform pg_advisory_xact_lock(768034419,16);
  delete from public.makeover_looks where id=look_id;
  get diagnostics removed_count = row_count;
  return removed_count = 1;
end;
$$;
revoke all on function makeover_private.remove_look_by_id(uuid) from public,anon,authenticated;
grant usage on schema makeover_private to anon,authenticated;
grant execute on function makeover_private.remove_look_by_id(uuid) to anon,authenticated;

-- Exposed RPC is a SECURITY INVOKER wrapper.
create function public.remove_makeover_look(look_id uuid)
returns boolean language sql security invoker set search_path = pg_catalog
as $$ select makeover_private.remove_look_by_id(look_id); $$;
revoke all on function public.remove_makeover_look(uuid) from public,anon,authenticated;
grant execute on function public.remove_makeover_look(uuid) to anon,authenticated;
notify pgrst,'reload schema';
commit;
