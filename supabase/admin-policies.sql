-- BLACK NOVA 관리자 권한 보강용 정책 SQL
-- 이전 버전에서 누구나 Storage에 업로드할 수 있도록 설정한 정책을 제거합니다.
-- Supabase SQL Editor에서 한 번 실행하세요.

-- 사이트 콘텐츠: 누구나 읽기, 관리자만 쓰기
create table if not exists public.site_content (
  key text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
drop policy if exists "Public can read site content" on public.site_content;
drop policy if exists "Anyone can read site content" on public.site_content;
drop policy if exists "Admins can manage site content" on public.site_content;
create policy "Anyone can read site content" on public.site_content for select to anon, authenticated using (true);
create policy "Admins can manage site content" on public.site_content for all to authenticated
using ((auth.jwt()->'app_metadata'->>'role') = 'admin')
with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');

-- Storage: 공개 재생은 허용하지만 업로드/수정/삭제는 관리자만 허용
 drop policy if exists "Anyone can upload BLACK NOVA videos" on storage.objects;
 drop policy if exists "Admins can upload BLACK NOVA videos" on storage.objects;
 drop policy if exists "Admins can update BLACK NOVA videos" on storage.objects;
 drop policy if exists "Admins can delete BLACK NOVA videos" on storage.objects;
create policy "Admins can upload BLACK NOVA videos" on storage.objects for insert to authenticated
with check (bucket_id = 'black-nova-videos' and (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins can update BLACK NOVA videos" on storage.objects for update to authenticated
using (bucket_id = 'black-nova-videos' and (auth.jwt()->'app_metadata'->>'role') = 'admin')
with check (bucket_id = 'black-nova-videos' and (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins can delete BLACK NOVA videos" on storage.objects for delete to authenticated
using (bucket_id = 'black-nova-videos' and (auth.jwt()->'app_metadata'->>'role') = 'admin');
