# supabase/functions rules

- Online checkout and booking emails accept a stored fare only between the tariff floor and ceiling in supabase/functions/_shared/fareFloor.ts; the ceiling must stay at or above every engine and owner-pinned fare (fareTamper.test.ts) — why: the browser supplies the fare, and a ceiling below a genuine fare would block real payments.
