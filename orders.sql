-- MELLOW V2 • Run after schema.sql. Re-running preserves existing tables and QR tokens.
begin;
create table if not exists public.cafe_tables(
 seat integer primary key check(seat between 1 and 999),
 token uuid unique not null default gen_random_uuid(), enabled boolean not null default true);
insert into public.cafe_tables(seat) select generate_series(1,10) on conflict do nothing;
create table if not exists public.cafe_orders(
 id bigint generated always as identity primary key, receipt uuid unique not null,
 seat int not null references public.cafe_tables, created timestamptz not null default now(),
 lines jsonb not null, total numeric not null, note text not null,
 status int not null default 0 check(status between 0 and 3));
create index if not exists cafe_queue on public.cafe_orders(seat,created desc);
alter table public.cafe_tables enable row level security;
alter table public.cafe_orders enable row level security;
revoke all on public.cafe_tables,public.cafe_orders from public,anon,authenticated;
grant select,insert,update(enabled,token) on public.cafe_tables to authenticated;
grant select,update(status) on public.cafe_orders to authenticated;
drop policy if exists cafe_staff on public.cafe_tables;
drop policy if exists cafe_staff on public.cafe_orders;
create policy cafe_staff on public.cafe_orders to authenticated using(exists(select from public.managers where uid=auth.uid()));
create policy cafe_staff on public.cafe_tables to authenticated using(exists(select from public.managers where uid=auth.uid()));
create or replace function public.resolve_seat(t uuid) returns int language sql security definer set search_path='' as $$
 select seat from public.cafe_tables where token=t and enabled
$$;
create or replace function public.track_order(r uuid) returns jsonb language sql security definer set search_path='' as $$
 select jsonb_build_object('id',id,'status',status,'total',total,'seat',seat) from public.cafe_orders where receipt=r
$$;
create or replace function public.place_order(t uuid,r uuid,cart jsonb,memo text,version bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
declare s int; menu jsonb; row_item jsonb; m jsonb; q int; amount numeric; result jsonb:='[]'; cost numeric:=0;
begin
 select seat into s from public.cafe_tables where token=t and enabled for update;
 if s is null then raise exception 'กรุณาสแกน QR ใหม่'; end if;
 if exists(select from public.cafe_orders where receipt=r and seat=s) then return public.track_order(r); end if;
 if cart is null or jsonb_typeof(cart)<>'array' or jsonb_array_length(cart) not between 1 and 30 or length(memo)>250 then raise exception 'ตรวจสอบตะกร้า'; end if;
 if (select count(*) from public.cafe_orders where seat=s and created>now()-interval '1 minute')>=6 then raise exception 'โปรดรอสักครู่ก่อนสั่งอีกครั้ง'; end if;
 select body->'items' into menu from public.catalog where id=1 and rev=version for share;
 if menu is null then raise exception 'เมนูเปลี่ยนแล้ว กรุณาโหลดหน้าใหม่'; end if;
 for row_item in select * from jsonb_array_elements(cart) loop
  q:=(row_item->>'qty')::int;
  select value into m from jsonb_array_elements(menu) where value->>'id'=row_item->>'id';
  if q is null or q not between 1 and 20 or m is null or (m->>'sold')::boolean or (m->>'deleted')::boolean then raise exception 'รายการไม่พร้อมขาย'; end if;
  amount:=round((m->>'price')::numeric*(100-coalesce((m->>'discount')::numeric,0))/100);
  if amount is null or amount<0 then raise exception 'ราคาไม่ถูกต้อง'; end if;
  cost:=cost+q*amount;
  result:=result||jsonb_build_object('name',m->>'name','qty',q,'price',amount);
 end loop;
 insert into public.cafe_orders(receipt,seat,lines,total,note) values(r,s,result,cost,coalesce(memo,''));
 return public.track_order(r);
end $$;
revoke all on function public.place_order(uuid,uuid,jsonb,text,bigint),public.resolve_seat(uuid),public.track_order(uuid) from public;
grant execute on function public.place_order(uuid,uuid,jsonb,text,bigint),public.resolve_seat(uuid),public.track_order(uuid) to anon,authenticated;
commit;
