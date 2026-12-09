-- 040_schema_migrations_rls.sql
-- 2026-12-08：Supabase Security Advisor 报 public.schema_migrations
-- RLS Disabled in Public（anon 可经 PostgREST 读写迁移账本）。
-- 开 RLS 且不建任何 anon/authenticated 策略 = 公开访问全拒；
-- 迁移器走 SUPABASE_DB_URL 直连（表主/service 角色绕过 RLS），不受影响。
alter table public.schema_migrations enable row level security;
