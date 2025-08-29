-- Custom Types (Enums) for data consistency
CREATE TYPE user_role AS ENUM ('sales_rep', 'manager', 'admin');
CREATE TYPE egyptian_governorate AS ENUM (
    'Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Red Sea', 'Beheira', 'Faiyum',
    'Gharbia', 'Ismailia', 'Menofia', 'Minya', 'Qaliubiya', 'New Valley',
    'Suez', 'Aswan', 'Assiut', 'Beni Suef', 'Port Said', 'Damietta', 'Sharkia',
    'Sohag', 'Kafr El Sheikh', 'Matrouh', 'Luxor', 'Qena', 'North Sinai', 'South Sinai'
);
CREATE TYPE client_status AS ENUM ('active', 'inactive', 'prospect');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'in_transit', 'delivered', 'cancelled');
CREATE TYPE payment_method AS ENUM ('cash', 'bank_transfer', 'cheque');
CREATE TYPE visit_status AS ENUM ('planned', 'completed', 'cancelled');

-- #################################################################
-- Table: profiles
-- Stores public-facing user data. Linked to auth.users.
-- #################################################################
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT UNIQUE NOT NULL,
    role user_role DEFAULT 'sales_rep' NOT NULL,
    avatar_url TEXT
);

-- #################################################################
-- Table: clients
-- Represents a single business client (e.g., a hotel).
-- #################################################################
CREATE TABLE clients (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    governorate egyptian_governorate NOT NULL,
    gps_lat NUMERIC(10, 7),
    gps_lon NUMERIC(10, 7),
    status client_status DEFAULT 'active' NOT NULL,
    sales_rep_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    CONSTRAINT clients_name_sales_rep_id_key UNIQUE (name, sales_rep_id)
);
CREATE INDEX ON clients (sales_rep_id);
CREATE INDEX ON clients (status);
CREATE INDEX ON clients (governorate);

-- #################################################################
-- Table: contacts
-- Represents a contact person at a client.
-- #################################################################
CREATE TABLE contacts (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    client_id BIGINT NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    job_title TEXT,
    phone TEXT,
    email TEXT,
    is_primary BOOLEAN DEFAULT false NOT NULL
);
CREATE INDEX ON contacts (client_id);


-- #################################################################
-- RLS (Row-Level Security) Policies
-- #################################################################

-- Enable RLS for all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view and update their own profile.
CREATE POLICY "Users can manage their own profile"
ON profiles
FOR ALL
USING (auth.uid() = id);

-- Policy: Sales reps can only manage clients assigned to them.
CREATE POLICY "Sales reps can manage their own clients"
ON clients
FOR ALL
USING (auth.uid() = sales_rep_id);

-- Policy: Managers/Admins can manage all clients.
CREATE POLICY "Admins and managers can manage all clients"
ON clients
FOR ALL
USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) IN ('manager', 'admin')
);

-- Policy: Sales reps can manage contacts for their assigned clients.
CREATE POLICY "Sales reps can manage contacts for their clients"
ON contacts
FOR ALL
USING (
    (SELECT auth.uid()) IN (SELECT sales_rep_id FROM clients WHERE id = contacts.client_id)
);

-- Policy: Managers/Admins can manage all contacts.
CREATE POLICY "Admins and managers can manage all contacts"
ON contacts
FOR ALL
USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) IN ('manager', 'admin')
);

-- Function to automatically create a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.phone);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function when a new user is created in auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
