begin;
set local lock_timeout='3s';
create function journal_private.guard_receipt14() returns trigger
language plpgsql security definer set search_path='' as $$
declare k text;
begin
 if tg_table_schema='journal_private' then
  if new.plan='trial' then return new; end if;
  k:=lower(trim(new.ref));
 else
  k:=lower(trim(new.reference));
 end if;
 if nullif(k,'') is null then return new; end if;
 if current_setting('transaction_isolation') not in ('read committed','read uncommitted') then raise exception 'Use read committed for checkout'; end if;
 perform pg_advisory_xact_lock(hashtextextended(k,1401));
 if tg_table_schema='journal_private' then
  if exists(select from journal_g1.packs where reference=k) then raise exception 'Duplicate reference'; end if;
 else
  if exists(select from journal_private.orders where lower(trim(ref))=k) then raise exception 'Duplicate reference'; end if;
 end if;
 return new;
end $$;
revoke all on function journal_private.guard_receipt14() from public,anon,authenticated;
create trigger guard_receipt14 before insert or update of ref,plan on journal_private.orders for each row execute function journal_private.guard_receipt14();
create trigger guard_receipt14 before insert or update of reference on journal_g1.packs for each row execute function journal_private.guard_receipt14();
do $$begin
 if exists(select from journal_private.orders o join journal_g1.packs p on lower(trim(o.ref))=p.reference) then raise exception 'Review existing receipts'; end if;
end$$;
commit;
