-- Run this if you already ran 001 before this fix: rejects negative/oversized credit amounts.
create or replace function public.pdna_consume_credits(n int) returns int language plpgsql security definer set search_path = public as $$
declare lim int; used int; pl text; st text;
begin
  if n is null or n < 1 or n > 25 then raise exception 'invalid credit amount'; end if;
  select plan, plan_status, credits_used into pl, st, used from pdna_profiles where id = auth.uid();
  lim := case when st = 'active' then case pl when 'starter' then 500 when 'growth' then 2500 when 'scale' then 10000 else 50 end else 50 end;
  if used + n > lim then return -1; end if;
  update pdna_profiles set credits_used = credits_used + n where id = auth.uid();
  return lim - (used + n);
end $$;
grant execute on function public.pdna_consume_credits(int) to authenticated;
