-- NOT APPLIED. Proposal for Supabase project anfdhkfamxqdljcyfkxc (plan 6.2).
-- Adds read-only views over the EXISTING stats.clicks table; it does not change the table or track_click().
-- Clicks from this site arrive with p_site = 'forever-almanac' and p_target like
--   'rxp:<slot>[:<creative>]'  or  'addon:<slug>:<slot>'.
-- Columns of stats.clicks checked on 2026-12-07: id, clicked_at, site, page, target.

create or replace view stats.almanac_clicks_by_slot as
select
  date_trunc('week', clicked_at)::date            as week,
  split_part(target, ':', 1)                       as kind,      -- rxp | addon
  case when target like 'rxp:%' then split_part(target, ':', 2)
       else split_part(target, ':', 3) end         as slot,
  case when target like 'addon:%' then split_part(target, ':', 2) end as addon,
  count(*)                                         as clicks
from stats.clicks
where site = 'forever-almanac'
group by 1, 2, 3, 4;

create or replace view stats.almanac_clicks_by_page as
select page, split_part(target, ':', 1) as kind, count(*) as clicks, max(clicked_at) as last_click
from stats.clicks
where site = 'forever-almanac'
group by 1, 2;

-- Monthly RestedXP sales, typed in by hand from the affiliate dashboard (no personal data).
create table if not exists stats.affiliate_sales (
  month        date primary key,          -- first day of the month
  partner      text not null default 'restedxp',
  sales        integer not null default 0,
  commission   numeric(10,2) not null default 0,
  note         text
);
alter table stats.affiliate_sales enable row level security; -- no public policies: dashboard/service role only
