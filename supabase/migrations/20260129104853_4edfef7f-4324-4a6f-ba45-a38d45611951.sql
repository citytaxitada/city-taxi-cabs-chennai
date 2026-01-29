-- Phase 3: Add word count columns for content quality tracking
ALTER TABLE tn_locations ADD COLUMN IF NOT EXISTS content_word_count INTEGER DEFAULT 0;
ALTER TABLE tn_location_content ADD COLUMN IF NOT EXISTS word_count INTEGER DEFAULT 0;

-- Phase 1: Create URL audit table for tracking indexability
CREATE TABLE IF NOT EXISTS url_audit (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT UNIQUE NOT NULL,
  classification TEXT CHECK (classification IN ('index', 'noindex', 'redirect')) DEFAULT 'index',
  redirect_target TEXT,
  canonical_url TEXT,
  has_canonical_conflict BOOLEAN DEFAULT false,
  word_count INTEGER DEFAULT 0,
  last_audited TIMESTAMPTZ DEFAULT now(),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Phase 4: Create redirects table for 301 redirect management
CREATE TABLE IF NOT EXISTS redirects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_path TEXT UNIQUE NOT NULL,
  to_path TEXT NOT NULL,
  status_code INTEGER DEFAULT 301 CHECK (status_code IN (301, 302, 307, 308)),
  is_active BOOLEAN DEFAULT true,
  hit_count INTEGER DEFAULT 0,
  last_hit_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on new tables
ALTER TABLE url_audit ENABLE ROW LEVEL SECURITY;
ALTER TABLE redirects ENABLE ROW LEVEL SECURITY;

-- RLS policies for url_audit (admin only)
CREATE POLICY "Admins can manage url_audit" ON url_audit
  FOR ALL USING (
    EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin')
  );

-- RLS policies for redirects (admin only)
CREATE POLICY "Admins can manage redirects" ON redirects
  FOR ALL USING (
    EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin')
  );

-- Public read access for redirects (needed for redirect lookup)
CREATE POLICY "Public can read active redirects" ON redirects
  FOR SELECT USING (is_active = true);

-- Create index for redirect lookups
CREATE INDEX IF NOT EXISTS idx_redirects_from_path ON redirects(from_path) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_url_audit_classification ON url_audit(classification);

-- Trigger to update updated_at on redirects
CREATE TRIGGER update_redirects_updated_at
  BEFORE UPDATE ON redirects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();