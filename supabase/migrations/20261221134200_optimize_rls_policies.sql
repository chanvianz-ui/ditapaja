-- Optimize RLS policies flagged by the Supabase performance advisor
-- (auth_rls_initplan and multiple_permissive_policies).
--
-- Access semantics are unchanged:
-- - nfc_card_pages: owners manage their own landing pages, now scoped to
--   the authenticated role with (select auth.uid()) so the value is
--   evaluated once per query instead of once per row.
-- - ditapaja_orders: owners keep full access to their orders and
--   customers keep read access to orders linked to their account, merged
--   into a single SELECT policy.
-- - ditapaja_order_activity: owners and linked customers keep read
--   access, merged into a single SELECT policy. No write policies are
--   added, matching the previous state.
--
-- Intentionally not changed:
-- - public.claim_my_ditapaja_orders() stays SECURITY DEFINER. It checks
--   auth.uid(), requires a verified email, and only claims unlinked
--   orders matching that email.
-- - Tables with RLS enabled and no policies (account_usernames,
--   nfc_activation_pins, private rate-limit tables) stay deny-all for
--   anon/authenticated and are accessed server-side only.

begin;

-- nfc_card_pages -------------------------------------------------------

drop policy "Owners manage their NFC landing pages"
  on public.nfc_card_pages;

create policy "Owners manage their NFC landing pages"
  on public.nfc_card_pages
  for all
  to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.nfc_cards c
      where c.id = nfc_card_pages.card_id
        and c.user_id = (select auth.uid())
    )
  );

-- ditapaja_orders ------------------------------------------------------

drop policy "Customers can read their own orders"
  on public.ditapaja_orders;

drop policy "Owners manage their orders"
  on public.ditapaja_orders;

create policy "Owners and customers can read orders"
  on public.ditapaja_orders
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or customer_user_id = (select auth.uid())
  );

create policy "Owners can insert their orders"
  on public.ditapaja_orders
  for insert
  to authenticated
  with check (user_id = (select auth.uid()));

create policy "Owners can update their orders"
  on public.ditapaja_orders
  for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Owners can delete their orders"
  on public.ditapaja_orders
  for delete
  to authenticated
  using (user_id = (select auth.uid()));

-- ditapaja_order_activity ----------------------------------------------

drop policy "Customers can read activity for their orders"
  on public.ditapaja_order_activity;

drop policy "Users can read own order activity"
  on public.ditapaja_order_activity;

create policy "Owners and customers can read order activity"
  on public.ditapaja_order_activity
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1
      from public.ditapaja_orders o
      where o.id = ditapaja_order_activity.order_id
        and o.customer_user_id = (select auth.uid())
    )
  );

commit;
