# SunHarbor Database Schema

## Overview
This document outlines the database schema for the SunHarbor renewable energy intelligence platform built on Supabase/PostgreSQL.

## Tables

### 1. Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  company VARCHAR(255),
  role VARCHAR(50) DEFAULT 'user', -- 'user', 'installer', 'admin', 'investor'
  verified BOOLEAN DEFAULT FALSE,
  profile_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. Installers Table
```sql
CREATE TABLE installers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  company_name VARCHAR(255) NOT NULL,
  license_number VARCHAR(100),
  certifications JSONB, -- Array of certifications
  service_areas JSONB, -- Array of service areas
  specialties JSONB, -- Array of specialties ['residential', 'commercial', 'industrial', 'utility']
  years_experience INTEGER,
  rating DECIMAL(3,2) DEFAULT 0,
  projects_completed INTEGER DEFAULT 0,
  description TEXT,
  website VARCHAR(255),
  logo_url TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Leads Table
```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  location VARCHAR(255),
  property_type VARCHAR(50), -- 'residential', 'commercial', 'industrial'
  roof_type VARCHAR(50), -- 'gable', 'hip', 'flat', 'shed'
  roof_age INTEGER, -- in years
  monthly_bill DECIMAL(10,2),
  interest_level VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high'
  source VARCHAR(100), -- 'website-calculator', 'referral', 'social-media', etc.
  status VARCHAR(20) DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'pending', 'converted', 'lost'
  assigned_installer_id UUID REFERENCES installers(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. Products Table
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'panels', 'inverters', 'batteries', 'accessories'
  sku VARCHAR(100) UNIQUE,
  specs JSONB, -- Detailed specifications as JSON
  price DECIMAL(10,2),
  price_unit VARCHAR(20), -- 'W', 'unit', 'kWh', 'set', etc.
  stock_quantity INTEGER DEFAULT 0,
  description TEXT,
  compatibility JSONB, -- Compatible products/components
  manuals JSONB, -- URLs to manuals
  error_codes JSONB, -- Common error codes for the product
  image_urls JSONB, -- Array of image URLs
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Categories Table
```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE,
  description TEXT,
  parent_category_id UUID REFERENCES categories(id),
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 6. Regions Table
```sql
CREATE TABLE regions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) UNIQUE, -- ISO code
  country VARCHAR(100),
  timezone VARCHAR(50),
  solar_irradiance DECIMAL(5,2), -- Average solar irradiance (kWh/m²/day)
  incentive_programs JSONB, -- Details about local incentives
  net_metering_policy TEXT,
  utility_companies JSONB, -- List of utility companies
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 7. Solar Calculations Table
```sql
CREATE TABLE solar_calculations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  calculation_mode VARCHAR(50) NOT NULL, -- 'quick', 'appliance', 'installer', 'investor'
  inputs JSONB, -- Input parameters for the calculation
  results JSONB, -- Calculation results
  location VARCHAR(255),
  roof_area DECIMAL(10,2),
  energy_consumption DECIMAL(10,2),
  system_size_kw DECIMAL(10,2),
  estimated_cost DECIMAL(12,2),
  roi_years DECIMAL(5,2),
  co2_savings_tons DECIMAL(10,2),
  annual_production_kwh DECIMAL(12,2),
  monthly_production_kwh DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 8. News Articles Table
```sql
CREATE TABLE news_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  author VARCHAR(255),
  category VARCHAR(100),
  tags JSONB, -- Array of tags
  image_url TEXT,
  read_time INTEGER, -- Estimated reading time in minutes
  is_featured BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 9. Guides Table
```sql
CREATE TABLE guides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE,
  category VARCHAR(100),
  excerpt TEXT,
  content TEXT NOT NULL,
  author VARCHAR(255),
  tags JSONB, -- Array of tags
  difficulty VARCHAR(20), -- 'beginner', 'intermediate', 'advanced'
  estimated_time VARCHAR(100), -- Time needed to follow guide
  checklist JSONB, -- Step-by-step checklist
  image_url TEXT,
  read_time INTEGER, -- Estimated reading time in minutes
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 10. Error Codes Table
```sql
CREATE TABLE error_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(50) NOT NULL,
  device_brand VARCHAR(100),
  device_model VARCHAR(255),
  description TEXT,
  causes JSONB, -- Possible causes
  solutions JSONB, -- Step-by-step solutions
  severity VARCHAR(20), -- 'low', 'medium', 'high', 'critical'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 11. Ad Placements Table
```sql
CREATE TABLE ad_placements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  placement_location VARCHAR(100), -- 'header', 'sidebar', 'content', 'footer'
  ad_type VARCHAR(50), -- 'google_adsense', 'affiliate', 'promoted'
  ad_code TEXT, -- HTML/JS code for the ad
  is_active BOOLEAN DEFAULT TRUE,
  priority INTEGER DEFAULT 0,
  impressions_count INTEGER DEFAULT 0,
  clicks_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 12. Affiliate Links Table
```sql
CREATE TABLE affiliate_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  retailer VARCHAR(100) NOT NULL,
  affiliate_url TEXT NOT NULL,
  commission_rate DECIMAL(5,2),
  is_active BOOLEAN DEFAULT TRUE,
  clicks_count INTEGER DEFAULT 0,
  conversions_count INTEGER DEFAULT 0,
  revenue_generated DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 13. Backlinks Table
```sql
CREATE TABLE backlinks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url TEXT NOT NULL,
  target_url TEXT NOT NULL,
  anchor_text VARCHAR(500),
  domain_authority INTEGER,
  page_authority INTEGER,
  link_status VARCHAR(20) DEFAULT 'active', -- 'active', 'broken', 'removed'
  quality_score DECIMAL(5,2), -- 0-100 score
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Relationships
- Users can have many leads (one-to-many)
- Installers are users with special properties (one-to-one with users)
- Leads can be assigned to installers (many-to-one)
- Products belong to categories (many-to-one)
- News articles and guides have categories and tags
- Solar calculations are associated with users (many-to-one)
- Affiliate links connect to products (many-to-one)

## Indexes
```sql
-- Performance indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_installers_service_areas ON installers USING GIN(service_areas);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_location ON leads(location);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_news_published_at ON news_articles(published_at DESC);
CREATE INDEX idx_guides_category ON guides(category);
CREATE INDEX idx_solar_calculations_user ON solar_calculations(user_id);
```

## Row Level Security (RLS)
Enable RLS on sensitive tables to ensure users can only access their own data:
- Users can only see/edit their own profile
- Installers can only see their own leads
- Admins can see all records