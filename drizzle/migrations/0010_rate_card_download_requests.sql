CREATE TABLE public.rate_card_download_counter (id boolean PRIMARY KEY DEFAULT true CHECK(id), total bigint NOT NULL DEFAULT 0);
GRANT ALL ON public.rate_card_download_counter TO service_role;
ALTER TABLE public.rate_card_download_counter ENABLE ROW LEVEL SECURITY;
INSERT INTO public.rate_card_download_counter(id,total) VALUES(true,0);
CREATE TABLE public.rate_card_downloads (
 id uuid PRIMARY KEY,
 download_number bigint NOT NULL UNIQUE,
 created_at timestamptz NOT NULL DEFAULT now(),
 button text NOT NULL CHECK(button IN ('top','card')),
 metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
 email_status text NOT NULL CHECK(email_status IN ('pending','sent','failed','skipped')),
 email_error text
);
GRANT SELECT ON public.rate_card_downloads TO authenticated;
GRANT ALL ON public.rate_card_downloads TO service_role;
ALTER TABLE public.rate_card_downloads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrators can view rate card requests" ON public.rate_card_downloads FOR SELECT TO authenticated USING(public.has_role(auth.uid(),'admin'));
CREATE INDEX rate_card_downloads_time_idx ON public.rate_card_downloads(created_at DESC,id);
CREATE FUNCTION public.record_rate_card_download(p_id uuid,p_button text,p_metadata jsonb)
RETURNS SETOF public.rate_card_downloads LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE n bigint;
BEGIN
 PERFORM 1 FROM public.rate_card_download_counter WHERE id=true FOR UPDATE;
 IF EXISTS(SELECT 1 FROM public.rate_card_downloads WHERE id=p_id) THEN RETURN; END IF;
 UPDATE public.rate_card_download_counter SET total=total+1 WHERE id=true RETURNING total INTO n;
 RETURN QUERY INSERT INTO public.rate_card_downloads(id,download_number,button,metadata,email_status) VALUES(p_id,n,p_button,p_metadata,CASE WHEN n<=20 THEN 'pending' ELSE 'skipped' END) RETURNING *;
END $$;
REVOKE ALL ON FUNCTION public.record_rate_card_download(uuid,text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.record_rate_card_download(uuid,text,jsonb) TO service_role;