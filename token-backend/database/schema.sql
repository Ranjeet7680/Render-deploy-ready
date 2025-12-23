CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT CHECK (role IN ('admin','counter')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE counters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number INT,
  date DATE,
  status TEXT,
  counter_id UUID,
  created_at TIMESTAMP DEFAULT NOW()
);
