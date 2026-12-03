-- Add an extensible, ordered list of custom links to each NFC landing page.
alter table public.nfc_card_pages
  add column if not exists custom_links jsonb not null default '[]'::jsonb;

-- Preserve existing WhatsApp, Instagram and Website links during migration.
update public.nfc_card_pages
set custom_links = (
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', gen_random_uuid()::text,
    'title', legacy.title,
    'url', legacy.url
  ) order by legacy.position), '[]'::jsonb)
  from (values
    (1, 'WhatsApp', whatsapp_url),
    (2, 'Instagram', instagram_url),
    (3, 'Website', website_url)
  ) as legacy(position, title, url)
  where nullif(trim(legacy.url), '') is not null
)
where custom_links = '[]'::jsonb
  and (nullif(trim(whatsapp_url), '') is not null
    or nullif(trim(instagram_url), '') is not null
    or nullif(trim(website_url), '') is not null);

alter table public.nfc_card_pages
  add constraint nfc_card_pages_custom_links_array_check
  check (jsonb_typeof(custom_links) = 'array');
