REVOKE ALL ON public.rate_card_download_counter FROM PUBLIC,anon,authenticated;
REVOKE ALL ON public.rate_card_downloads FROM PUBLIC,anon,authenticated;
GRANT SELECT ON public.rate_card_downloads TO authenticated;
GRANT ALL ON public.rate_card_download_counter,public.rate_card_downloads TO service_role;