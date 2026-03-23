

# Add Today's Visitor Count to Footer

## Current State
- Single `visitors` table with one row tracking cumulative `visit_count`
- `track-visitor` edge function increments/reads via `increment_visitor_count` and `get_visitor_count` RPCs
- Footer shows total visitors in a gradient box with Eye icon

## Plan

### Step 1: Database — Add daily visitor tracking table

```sql
CREATE TABLE public.daily_visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_date date NOT NULL DEFAULT CURRENT_DATE,
  visit_count bigint NOT NULL DEFAULT 0,
  UNIQUE(visit_date)
);

ALTER TABLE public.daily_visitors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view daily visitors" ON public.daily_visitors
  FOR SELECT TO public USING (true);

CREATE POLICY "No public writes on daily visitors" ON public.daily_visitors
  FOR ALL TO public USING (false);
```

### Step 2: Database — Add/update RPCs

Create `increment_daily_visitor_count` function that upserts today's row and returns the count. Update `increment_visitor_count` to also call the daily increment.

```sql
CREATE OR REPLACE FUNCTION public.increment_daily_visitor_count()
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE new_count BIGINT;
BEGIN
  INSERT INTO public.daily_visitors (visit_date, visit_count)
  VALUES (CURRENT_DATE, 1)
  ON CONFLICT (visit_date) DO UPDATE SET visit_count = daily_visitors.visit_count + 1
  RETURNING visit_count INTO new_count;
  RETURN new_count;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_daily_visitor_count()
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE current_count BIGINT;
BEGIN
  SELECT visit_count INTO current_count FROM public.daily_visitors WHERE visit_date = CURRENT_DATE;
  RETURN COALESCE(current_count, 0);
END;
$$;
```

### Step 3: Update edge function `track-visitor`

On `increment` action: also call `increment_daily_visitor_count()` and return both `count` (total) and `todayCount` (daily).
On `get` action: also call `get_daily_visitor_count()` and return both.

### Step 4: Update `useVisitorCounter` hook

Add `todayCount` state. Parse both `count` and `todayCount` from the edge function response.

### Step 5: Update Footer — single combined box

Replace the current visitor box with one box showing both values side by side:

```text
┌──────────────────────────────────────┐
│  👁 Total Visitors    📅 Today       │
│     12,345              47           │
└──────────────────────────────────────┘
```

Same gradient style, same position. Uses Eye icon for total, Clock icon for today.

### Files Modified

| File | Change |
|------|--------|
| DB Migration | Create `daily_visitors` table + 2 RPCs |
| `supabase/functions/track-visitor/index.ts` | Return `todayCount` alongside `count` |
| `src/hooks/useVisitorCounter.tsx` | Add `todayCount` state |
| `src/components/Footer.tsx` | Combined box with total + today counts |

