begin;
alter table public.makeover_looks
  add column dress smallint not null default 0 check (dress between 0 and 29),
  add column background smallint not null default 0 check (background between 0 and 29);
grant insert (dress,background) on public.makeover_looks to anon,authenticated;
notify pgrst, 'reload schema';
commit;
