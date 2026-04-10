-- 1. Create Hospitals Table
CREATE TABLE IF NOT EXISTS hospitals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT,
  distance_from_user REAL, -- Mock distance for now
  phone TEXT,
  emergency_phone TEXT,
  readiness_score INTEGER DEFAULT 0,
  is_accepting_critical BOOLEAN DEFAULT TRUE,
  verified_at TIMESTAMPTZ DEFAULT NOW(),
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Hospital Resources Table
CREATE TABLE IF NOT EXISTS hospital_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hospital_id UUID REFERENCES hospitals(id) ON DELETE CASCADE,
  resource_type TEXT NOT NULL, -- 'beds', 'icu', 'ventilators', 'oxygen'
  total INTEGER DEFAULT 0,
  available INTEGER DEFAULT 0,
  predicted_6h INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Blood Inventory Table
CREATE TABLE IF NOT EXISTS blood_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hospital_id UUID REFERENCES hospitals(id) ON DELETE CASCADE,
  blood_type TEXT NOT NULL, -- 'A+', 'O-', etc.
  units INTEGER DEFAULT 0,
  status TEXT DEFAULT 'success', -- 'success', 'warning', 'destructive'
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Treatment Costs Table
CREATE TABLE IF NOT EXISTS treatment_costs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  treatment_name TEXT NOT NULL,
  city TEXT NOT NULL,
  min_cost INTEGER,
  max_cost INTEGER,
  confidence_score INTEGER DEFAULT 80,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospital_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE treatment_costs ENABLE ROW LEVEL SECURITY;

-- Allow Public Read Access (for demonstration)
CREATE POLICY "Public Read Access" ON hospitals FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON hospital_resources FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON blood_inventory FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON treatment_costs FOR SELECT USING (true);
