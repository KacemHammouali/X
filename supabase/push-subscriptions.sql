-- 151.2 — إعداد جدول اشتراكات Web Push (يُنفَّذ في Supabase SQL Editor)
-- الاشتراكات تخص المستخدم نفسه فقط: يستطيع إنشاء/تحديث/حذف صفه، ولا يرى غيره.

create table if not exists public.push_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  sub jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.push_subscriptions enable row level security;

drop policy if exists "push_sub_select_own" on public.push_subscriptions;
drop policy if exists "push_sub_insert_own" on public.push_subscriptions;
drop policy if exists "push_sub_update_own" on public.push_subscriptions;
drop policy if exists "push_sub_delete_own" on public.push_subscriptions;

create policy "push_sub_select_own" on public.push_subscriptions
  for select using (auth.uid() = user_id);

create policy "push_sub_insert_own" on public.push_subscriptions
  for insert with check (auth.uid() = user_id);

create policy "push_sub_update_own" on public.push_subscriptions
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "push_sub_delete_own" on public.push_subscriptions
  for delete using (auth.uid() = user_id);
