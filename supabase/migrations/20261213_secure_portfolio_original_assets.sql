-- Keep original portfolio uploads private; publish only watermarked derivatives.
alter table public.portfolio
  add column if not exists source_images text[] not null default '{}'::text[];

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('katana-originals','katana-originals',false,26214400,array['image/jpeg','image/png','image/webp']::text[])
on conflict (id) do update
set public=false,file_size_limit=26214400,allowed_mime_types=array['image/jpeg','image/png','image/webp']::text[];

drop policy if exists "katana_originals_admin_select" on storage.objects;
drop policy if exists "katana_originals_admin_insert" on storage.objects;
drop policy if exists "katana_originals_admin_update" on storage.objects;
drop policy if exists "katana_originals_admin_delete" on storage.objects;

create policy "katana_originals_admin_select"
on storage.objects for select to authenticated
using (bucket_id='katana-originals' and (select private.is_admin()));
create policy "katana_originals_admin_insert"
on storage.objects for insert to authenticated
with check (bucket_id='katana-originals' and (select private.is_admin()));
create policy "katana_originals_admin_update"
on storage.objects for update to authenticated
using (bucket_id='katana-originals' and (select private.is_admin()))
with check (bucket_id='katana-originals' and (select private.is_admin()));
create policy "katana_originals_admin_delete"
on storage.objects for delete to authenticated
using (bucket_id='katana-originals' and (select private.is_admin()));
