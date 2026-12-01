create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references auth.users(id) on delete restrict,
  order_type text not null check (order_type in ('product', 'service')),
  professional_id text,
  amount_agorot bigint not null check (amount_agorot > 0),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'refunded', 'failed')),
  service_status text
    check (service_status is null or service_status in ('quoted', 'accepted', 'in_progress', 'completed')),
  payplus_transaction_uid text unique,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  constraint service_order_requires_professional
    check (order_type <> 'service' or professional_id is not null)
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  product_id text not null,
  product_name text not null,
  unit_amount_agorot bigint not null check (unit_amount_agorot > 0),
  quantity integer not null check (quantity > 0),
  unique (order_id, product_id)
);

create table if not exists public.payment_appeals (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  customer_id uuid not null references auth.users(id) on delete restrict,
  reason text not null check (char_length(reason) between 10 and 2000),
  status text not null default 'open'
    check (status in ('open', 'resolved_refund', 'resolved_no_refund')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create unique index if not exists one_open_appeal_per_order
  on public.payment_appeals (order_id)
  where status = 'open';

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  reviewer_id uuid not null references auth.users(id) on delete restrict,
  target_type text not null check (target_type in ('product', 'professional')),
  target_id text not null,
  rating smallint not null check (rating between 0 and 5),
  created_at timestamptz not null default now(),
  unique (order_id, target_type, target_id)
);

create table if not exists public.site_visits (
  session_id uuid primary key,
  load_duration_ms integer not null check (load_duration_ms between 0 and 120000),
  created_at timestamptz not null default now()
);

create index if not exists site_visits_created_at_idx
  on public.site_visits (created_at);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete restrict,
  title text not null check (char_length(title) between 1 and 70),
  type text not null check (type in ('cables', 'batteries', 'remotes', 'chargers', 'other')),
  category text not null default 'electronics' check (category = 'electronics'),
  price numeric(10, 2) not null check (price > 0 and price <= 10000000),
  phone text not null check (phone ~ '^0([23489][0-9]{7}|[57][0-9]{8})$'),
  description text not null check (char_length(description) between 1 and 300),
  photo_data_url text not null check (char_length(photo_data_url) <= 500000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.professional_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  category text not null check (category in ('plumbing', 'electrical', 'painting', 'handyman', 'carpentry', 'cleaning', 'air-conditioning')),
  city text not null check (char_length(city) between 1 and 50),
  phone text not null check (phone ~ '^0([23489][0-9]{7}|[57][0-9]{8})$'),
  description text not null check (char_length(description) between 1 and 240),
  services text[] not null default '{}',
  photo_data_url text not null check (char_length(photo_data_url) <= 500000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists marketplace_items_created_at_idx
  on public.marketplace_items (created_at desc);
create index if not exists professional_profiles_category_city_idx
  on public.professional_profiles (category, city);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_appeals enable row level security;
alter table public.reviews enable row level security;
alter table public.site_visits enable row level security;
alter table public.admin_users enable row level security;
alter table public.marketplace_items enable row level security;
alter table public.professional_profiles enable row level security;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

drop policy if exists "Customers can read their own orders" on public.orders;
create policy "Customers can read their own orders"
  on public.orders for select to authenticated
  using (buyer_id = (select auth.uid()));

drop policy if exists "Customers can read items from their own orders" on public.order_items;
create policy "Customers can read items from their own orders"
  on public.order_items for select to authenticated
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and orders.buyer_id = (select auth.uid())
    )
  );

drop policy if exists "Customers can read their own appeals" on public.payment_appeals;
create policy "Customers can read their own appeals"
  on public.payment_appeals for select to authenticated
  using (customer_id = (select auth.uid()));

drop policy if exists "Customers can request an appeal for their own paid service order" on public.payment_appeals;
create policy "Customers can request an appeal for their own paid service order"
  on public.payment_appeals for insert to authenticated
  with check (
    customer_id = (select auth.uid())
    and exists (
      select 1 from public.orders
      where orders.id = payment_appeals.order_id
        and orders.buyer_id = (select auth.uid())
        and orders.order_type = 'service'
        and orders.payment_status = 'paid'
        and orders.service_status in ('accepted', 'in_progress', 'completed')
    )
  );

drop policy if exists "Reviewers can read their own reviews" on public.reviews;
create policy "Reviewers can read their own reviews"
  on public.reviews for select to authenticated
  using (reviewer_id = (select auth.uid()));

create or replace view public.review_summaries
as
  select
    target_type,
    target_id,
    count(*)::integer as review_count,
    round(avg(rating)::numeric, 1) as average_rating
  from public.reviews
  group by target_type, target_id;

grant select on public.review_summaries to anon, authenticated;

drop policy if exists "Verified customers can submit one review per order target" on public.reviews;
create policy "Verified customers can submit one review per order target"
  on public.reviews for insert to authenticated
  with check (
    reviewer_id = (select auth.uid())
    and exists (
      select 1
      from public.orders as o
      where o.id = reviews.order_id
        and o.buyer_id = (select auth.uid())
        and o.payment_status = 'paid'
        and not exists (
          select 1 from public.payment_appeals as a
          where a.order_id = o.id and a.status = 'open'
        )
        and (
          (
            reviews.target_type = 'product'
            and o.order_type = 'product'
            and exists (
              select 1 from public.order_items as i
              where i.order_id = o.id and i.product_id = reviews.target_id
            )
          )
          or (
            reviews.target_type = 'professional'
            and o.order_type = 'service'
            and o.service_status = 'completed'
            and o.professional_id = reviews.target_id
          )
        )
    )
  );

drop policy if exists "Anyone can browse marketplace items" on public.marketplace_items;
create policy "Anyone can browse marketplace items"
  on public.marketplace_items for select to anon, authenticated
  using (true);

drop policy if exists "Only admins can add marketplace items" on public.marketplace_items;
create policy "Only admins can add marketplace items"
  on public.marketplace_items for insert to authenticated
  with check (owner_id = (select auth.uid()) and public.is_site_admin());

drop policy if exists "Only admins can update marketplace items" on public.marketplace_items;
create policy "Only admins can update marketplace items"
  on public.marketplace_items for update to authenticated
  using (public.is_site_admin())
  with check (public.is_site_admin());

drop policy if exists "Only admins can remove marketplace items" on public.marketplace_items;
create policy "Only admins can remove marketplace items"
  on public.marketplace_items for delete to authenticated
  using (public.is_site_admin());

drop policy if exists "Anyone can browse professional profiles" on public.professional_profiles;
create policy "Anyone can browse professional profiles"
  on public.professional_profiles for select to anon, authenticated
  using (true);

drop policy if exists "Professionals can create their own profile" on public.professional_profiles;
create policy "Professionals can create their own profile"
  on public.professional_profiles for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and ((select auth.jwt()) -> 'user_metadata' ->> 'account_type') = 'professional'
  );

drop policy if exists "Professionals can update their own profile" on public.professional_profiles;
create policy "Professionals can update their own profile"
  on public.professional_profiles for update to authenticated
  using (
    (
      owner_id = (select auth.uid())
      and ((select auth.jwt()) -> 'user_metadata' ->> 'account_type') = 'professional'
    )
    or public.is_site_admin()
  )
  with check (
    (
      owner_id = (select auth.uid())
      and ((select auth.jwt()) -> 'user_metadata' ->> 'account_type') = 'professional'
    )
    or public.is_site_admin()
  );

drop policy if exists "Professionals can delete their own profile" on public.professional_profiles;
create policy "Professionals can delete their own profile"
  on public.professional_profiles for delete to authenticated
  using (
    (
      owner_id = (select auth.uid())
      and ((select auth.jwt()) -> 'user_metadata' ->> 'account_type') = 'professional'
    )
    or public.is_site_admin()
  );

create or replace function public.admin_visit_metrics(days_back integer default 14)
returns table (visit_day date, visit_count bigint, average_load_ms numeric)
language sql
stable
security definer
set search_path = ''
as $$
  with days as (
    select generate_series(
      current_date - greatest(1, least(coalesce(days_back, 14), 90)) + 1,
      current_date,
      interval '1 day'
    )::date as day
  )
  select
    days.day,
    count(visits.session_id),
    coalesce(round(avg(visits.load_duration_ms)::numeric, 1), 0)
  from days
  left join public.site_visits as visits
    on visits.created_at >= days.day
    and visits.created_at < days.day + interval '1 day'
  group by days.day
  order by days.day;
$$;

create or replace function public.admin_registered_user_count()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select count(*) from auth.users;
$$;

revoke insert, update, delete on public.orders from anon, authenticated;
revoke insert, update, delete on public.order_items from anon, authenticated;
revoke update, delete on public.payment_appeals from anon, authenticated;
revoke update, delete on public.reviews from anon, authenticated;
revoke all on public.orders, public.order_items, public.payment_appeals, public.reviews from anon, authenticated;
revoke all on public.site_visits, public.admin_users from public, anon, authenticated;
revoke all on public.marketplace_items, public.professional_profiles from public, anon, authenticated;
revoke all on function public.admin_visit_metrics(integer) from public, anon, authenticated;
revoke all on function public.admin_registered_user_count() from public, anon, authenticated;
revoke all on function public.is_site_admin() from public, anon, authenticated;
grant select on public.orders, public.order_items, public.payment_appeals, public.reviews to authenticated;
grant insert on public.payment_appeals, public.reviews to authenticated;
grant all on public.orders, public.order_items, public.payment_appeals, public.reviews to service_role;
grant all on public.site_visits, public.admin_users to service_role;
grant select on public.marketplace_items, public.professional_profiles to anon, authenticated;
grant insert, update, delete on public.marketplace_items, public.professional_profiles to authenticated;
grant all on public.marketplace_items, public.professional_profiles to service_role;
grant execute on function public.admin_visit_metrics(integer) to service_role;
grant execute on function public.admin_registered_user_count() to service_role;
grant execute on function public.is_site_admin() to authenticated;
