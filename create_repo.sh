#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/sameed1129/sunharbor-os.git"
ROOT="sunharbor-os"

if [ -d "$ROOT" ]; then
  echo "Directory $ROOT already exists. Remove or rename it and re-run."
  exit 1
fi

mkdir -p "$ROOT"
cd "$ROOT"

echo "Creating project scaffold..."

# package.json
cat > package.json <<'EOF'
{
  "name": "sunharbor-os",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "seed": "tsx scripts/seed.ts"
  },
  "dependencies": {
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "typescript": "5.6.3",
    "tailwindcss": "3.4.5",
    "postcss": "8.4.31",
    "autoprefixer": "10.4.16",
    "framer-motion": "10.18.0",
    "zustand": "4.5.2",
    "react-hook-form": "7.50.1",
    "@supabase/supabase-js": "2.46.1",
    "maplibre-gl": "3.6.1",
    "leaflet": "1.9.4",
    "leaflet-draw": "1.0.4",
    "rss-parser": "3.12.0",
    "playwright": "1.49.0",
    "sharp": "0.33.3",
    "zod": "3.23.8"
  },
  "devDependencies": {
    "tsx": "4.19.2"
  }
}
EOF

# .gitignore
cat > .gitignore <<'EOF'
node_modules/
.next/
.env.local
.DS_Store
/playwright-report
/*.log
EOF

# tailwind.config.js
cat > tailwind.config.js <<'EOF'
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B1220",
        glass: "#142037",
        neon: "#2BD2FF",
        accent: "#0077FF",
        text: "#E4F1FF",
        textMuted: "#8FA6C9",
        ink: "#10182A"
      },
      borderRadius: { xl2: "20px" },
      boxShadow: { neon: "0 0 24px rgba(43,210,255,0.25)" }
    }
  },
  plugins: []
};
EOF

# vercel.json
cat > vercel.json <<'EOF'
{
  "version": 2,
  "framework": "nextjs"
}
EOF

# tsconfig.json
cat > tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": false,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx"
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
EOF

# README_DEPLOY.md
cat > README_DEPLOY.md <<'EOF'
SunHarbor OS v1 — deploy guide

1) Prereqs
- Vercel account (free)
- Supabase project (free)
- Node.js 18+

2) Supabase setup
- Create project.
- Storage: buckets “pdfs” and “images”.
- SQL editor: paste seeds/sql/01_schema.sql and run.
- Table editor: import CSVs from seeds/csv/.

3) Environment
- Copy .env.example to .env.local and fill values in your environment (do NOT commit secrets).
- Add SUPABASE_SERVICE_ROLE in Vercel project settings (Environment Variables).

4) Local run
- npm i
- npm run dev
- Open http://localhost:3000

5) Deploy on Vercel
- Import the repo.
- Set environment variables in Vercel.
- Deploy; attach domain; SSL auto.

6) Post-deploy
- Add AdSense client + slot IDs.
- Add affiliate IDs.
- Seed full product/error-code data via CSV imports.

EOF

# LICENSE
cat > LICENSE <<'EOF'
MIT License

Copyright (c) 2025 Sameed

Permission is hereby granted...
(Full MIT text recommended; replace as needed)
EOF

# .env.example
cat > .env.example <<'EOF'
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
# Do NOT place SUPABASE_SERVICE_ROLE here. Add it to Vercel/Secrets.
# SUPABASE_SERVICE_ROLE=

# News ingestion cache
NEWS_CACHE_TTL=3600

# PDF generation bucket
PDF_BUCKET=pdfs

# MapLibre / Nominatim (free)
MAPLIBRE_TILE_URL=https://tile.openstreetmap.org/{z}/{x}/{y}.png
NOMINATIM_URL=https://nominatim.openstreetmap.org/search

# AdSense / Affiliates (empty by default)
ADSENSE_CLIENT=
ADSENSE_SLOTS_HOME_HERO=
ADSENSE_SLOTS_HOME_NEWS=
ADSENSE_SLOTS_CALC_RESULTS=
ADSENSE_SLOTS_NEWS_FEED=

AFFILIATE_AMAZON_TAG=
AFFILIATE_ALIEXPRESS_PID=
EOF

# Create folders
mkdir -p app/calculator/steps app/quote app/roof app/products app/projects app/news app/solutions app/about app/contact
mkdir -p components lib api regions scripts seeds/sql seeds/csv public/icons styles scripts

# styles/globals.css
cat > styles/globals.css <<'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body { background: #0B1220; color: #E4F1FF; }
EOF

# lib/supabase.ts
cat > lib/supabase.ts <<'EOF'
import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || "", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "");
EOF

# Minimal app layout and homepage
mkdir -p app
cat > app/layout.tsx <<'EOF'
import "./../styles/globals.css";
import { GlassCard } from "@/components/GlassCard";
import { NeonButton } from "@/components/NeonButton";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0B1220] text-[#E4F1FF]">
        <header className="sticky top-0 z-50 bg-[#0B1220]/70 backdrop-blur-md border-b border-[#2BD2FF]/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="SunHarbor" className="h-8 w-auto" />
            </div>
            <nav className="hidden md:flex gap-6 text-[#8FA6C9]">
              <a href="/">Home</a><a href="/solutions">Solutions</a><a href="/calculator">Calculator</a>
              <a href="/products">Products</a><a href="/roof">Roof Tool</a><a href="/projects">Projects</a>
              <a href="/news">News</a><a href="/about">About</a><a href="/contact">Contact</a>
            </nav>
            <a href="/calculator"><NeonButton>Solar Calculator</NeonButton></a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-20 border-t border-[#2BD2FF]/20">
          <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
            <GlassCard className="p-6"><h4 className="font-semibold">Contact</h4><p className="text-[#8FA6C9] mt-2">Call • WhatsApp • Email</p></GlassCard>
            <GlassCard className="p-6"><h4 className="font-semibold">Trust</h4><p className="text-[#8FA6C9] mt-2">Neutral intelligence layer</p></GlassCard>
            <GlassCard className="p-6"><h4 className="font-semibold">Social</h4><p className="text-[#8FA6C9] mt-2">LinkedIn • Twitter • YouTube</p></GlassCard>
          </div>
        </footer>
      </body>
    </html>
  );
}
EOF

cat > app/page.tsx <<'EOF'
import { NeonButton } from "@/components/NeonButton";
import { GlassCard } from "@/components/GlassCard";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <GlassCard className="p-8">
        <h1 className="text-3xl md:text-5xl font-bold">Plan your solar system in minutes</h1>
        <p className="mt-3 text-[#8FA6C9]">Smart calculator, AI updates, global coverage — get a trusted quote fast.</p>
        <div className="mt-6 flex gap-3 flex-wrap">
          <a href="/calculator"><NeonButton size="lg">Solar Calculator</NeonButton></a>
          <a href="/projects"><NeonButton>Explore Our Work</NeonButton></a>
        </div>
      </GlassCard>

      <AdSlot id="home-hero-below" placement="hero-below" />

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Smart calculator","AI updates","Global coverage"].map((t) => (
          <GlassCard className="p-6" key={t}>
            <h3 className="font-semibold">{t}</h3>
            <p className="text-[#8FA6C9] mt-2">Cards, sliders, AI suggestions, region logic.</p>
          </GlassCard>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Latest solar news</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {[...Array(6)].map((_, i) => (
            <GlassCard className="p-5" key={i}>
              <div className="text-sm text-[#8FA6C9]">News summary...</div>
            </GlassCard>
          ))}
        </div>
      </section>

      <AdSlot id="home-after-news" placement="mid-content" />

      <div className="mt-12 flex">
        <a href="/calculator"><NeonButton size="lg">Get your solar plan</NeonButton></a>
      </div>
    </section>
  );
}
EOF

# components
cat > components/NeonButton.tsx <<'EOF'
export function NeonButton({ children, onClick, size = 'md', className = "" }: {
  children: React.ReactNode; onClick?: () => void; size?: 'sm'|'md'|'lg'; className?: string;
}) {
  const base = "inline-flex items-center justify-center rounded-2xl bg-[#13263F]/70 text-[#E4F1FF] shadow-[0_0_20px_rgba(43,210,255,0.3)] border border-[#2BD2FF]/30 hover:border-[#2BD2FF]/60 transition";
  const sizes = { sm: "px-3 py-2 text-sm", md: "px-5 py-3 text-base", lg: "px-7 py-4 text-lg" };
  return <button className={`${base} ${sizes[size]} hover:shadow-[0_0_28px_rgba(43,210,255,0.45)] ${className}`} onClick={onClick}>{children}</button>;
}
EOF

cat > components/GlassCard.tsx <<'EOF'
export function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-[#142037]/55 backdrop-blur-xl border border-[#2BD2FF]/20 ${className}`}>{children}</div>;
}
EOF

cat > components/ProgressBar.tsx <<'EOF'
export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full h-2 rounded-full bg-[#10182A] border border-[#2BD2FF]/20 overflow-hidden">
      <div className="h-full bg-gradient-to-r from-[#0077FF] to-[#2BD2FF]" style={{ width: \`\${Math.min(100, Math.max(0, value))}%\` }} />
    </div>
  );
}
EOF

cat > components/Tile.tsx <<'EOF'
export function Tile({ title, description, selected, onClick }: {
  title: string; description?: string; selected?: boolean; onClick?: () => void;
}) {
  return (
    <button onClick={onClick} className={`text-left p-5 rounded-2xl border transition w-full
      ${selected ? "border-[#2BD2FF]/70 bg-[#142037]/70 shadow-[0_0_20px_rgba(43,210,255,0.35)]" : "border-[#2BD2FF]/25 bg-[#142037]/55"}
      hover:border-[#2BD2FF]/60`}>
      <div className="font-semibold text-[#E4F1FF]">{title}</div>
      {description && <div className="text-sm text-[#8FA6C9] mt-1">{description}</div>}
    </button>
  );
}
EOF

cat > components/AdSlot.tsx <<'EOF'
export function AdSlot({ id, placement }: { id: string; placement: 'hero-below'|'mid-content'|'footer'|'results' }) {
  return <div data-ad-slot={id} data-placement={placement} className="w-full min-h-[120px] rounded-2xl border border-[#2BD2FF]/15 bg-[#10182A]" />;
}
EOF

cat > components/LeadForm.tsx <<'EOF'
"use client";
import { useForm } from "react-hook-form";
import { NeonButton } from "./NeonButton";

export function LeadForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const { register, handleSubmit } = useForm();
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input className="p-3 rounded-2xl bg-[#10182A] border border-[#2BD2FF]/20" placeholder="Name" {...register("name", { required: true })} />
      <input className="p-3 rounded-2xl bg-[#10182A] border border-[#2BD2FF]/20" placeholder="Phone / WhatsApp" {...register("phone")} />
      <input className="p-3 rounded-2xl bg-[#10182A] border border-[#2BD2FF]/20 md:col-span-2" placeholder="Email" {...register("email", { required: true })} />
      <input className="p-3 rounded-2xl bg-[#10182A] border border-[#2BD2FF]/20" placeholder="City" {...register("city")} />
      <input className="p-3 rounded-2xl bg-[#10182A] border border-[#2BD2FF]/20" placeholder="Country" {...register("country")} />
      <div className="md:col-span-2"><NeonButton size="lg">Unlock full quote</NeonButton></div>
    </form>
  );
}
EOF

# API stubs
mkdir -p api/regions api/pricing api/calculator api/quote api/lead api/news api/products api/projects api/contact

cat > api/regions/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ regions: ["pakistan","us","canada","uk","au","eu","me"] });
}
EOF

cat > api/pricing/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ pricing: { panels: [], inverters: [], batteries: [], structure: {}, electrical: {}, labor: {} } });
}
EOF

cat > api/calculator/recommend/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ recommended: { systemType: "on-grid", panels: [], inverter: {}, batteries: [] } });
}
EOF

cat > api/quote/create/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function POST() {
  const id = "Q-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  return NextResponse.json({ quote_id: id, preview: { size_kw: 10, savings_month: 25000 } });
}
EOF

cat > api/quote/final/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ itemized: {}, totals: {}, roi: {} });
}
EOF

cat > api/quote/pdf/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({ url: "/pdfs/example.pdf" });
}
EOF

cat > api/lead/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const data = await req.json();
  return NextResponse.json({ ok: true, lead_id: "L-" + Math.random().toString(36).slice(2,8) });
}
EOF

cat > api/news/feed/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ items: [] });
}
EOF

cat > api/products/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ products: [] });
}
EOF

cat > api/projects/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ projects: [] });
}
EOF

cat > api/contact/route.ts <<'EOF'
import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const data = await req.json();
  return NextResponse.json({ ok: true });
}
EOF

# seeds SQL (01_schema.sql) - condensed version (use full schema later)
mkdir -p seeds/sql
cat > seeds/sql/01_schema.sql <<'EOF'
-- Minimal schema (expand as needed)
create extension if not exists "uuid-ossp";

create table regions (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  currency_code text not null,
  currency_symbol text not null,
  voltage int,
  frequency int,
  phases_supported int,
  pricing_model text check (pricing_model in ('fixed','estimated')) not null,
  structure_rates jsonb not null,
  net_metering_rules jsonb,
  created_at timestamptz default now()
);

create table appliances (
  id uuid primary key default uuid_generate_v4(),
  category text not null,
  preset_wattage int not null,
  hours_min int default 0,
  hours_max int default 24,
  notes text,
  regional_variants jsonb
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  type text not null,
  brand text not null,
  model text not null,
  wattage int,
  efficiency numeric,
  capacity_kwh numeric,
  tier text,
  datasheet_url text,
  error_codes jsonb,
  install_guides jsonb,
  compatibility jsonb,
  affiliate_links jsonb,
  region_recommendations jsonb,
  created_at timestamptz default now()
);
EOF

# seeds csvs
cat > seeds/csv/regions.csv <<'EOF'
slug,name,currency_code,currency_symbol,voltage,frequency,phases_supported,pricing_model,structure_rates,net_metering_rules
pakistan,Pakistan,PKR,₨,230,50,3,fixed,"{""ground_aluminum_per_watt"":18,""elevated_ms_l3_per_watt"":23}","{""nm_allowed"":true,""preferred_phase"":""3""}"
us,United States,USD,$,120,60,3,estimated,"{""ground_aluminum_per_watt"":0.35,""elevated_ms_l3_per_watt"":0.55}","{""nm_allowed"":true}"
EOF

cat > seeds/csv/appliances.csv <<'EOF'
category,preset_wattage,hours_min,hours_max,notes
ac_1_ton_inverter,1100,1,16,Inverter AC typical
ac_1_5_ton_non_inverter,2200,1,16,Non-inverter AC
refrigerator,150,8,24,Efficient model
fan,60,1,24,Ceiling fan
light_led,12,1,24,10-15W LED
EOF

cat > seeds/csv/pricing_pk.csv <<'EOF'
component_type,brand,model,unit_cost,cost_per_watt,warranty_years,meta
panel,Longi,LR5-72HPH-610W,,34,12,"{}"
inverter,Huawei,Sun2000-10KTL,350000,,5,"{}"
battery,Pylontech,US3000C,180000,,10,"{""kwh"":3.5}"
electrical,Generic,PK-Electrical-per-kW,10000,,, "{}"
labor,Generic,PK-Labor-per-kW,7000,,, "{}"
transport,Generic,PK-Transport-flat,25000,,, "{}"
structure,Generic,Ground-Aluminum,,18,, "{}"
structure,Generic,Elevated-MS-L3,,23,, "{}"
EOF

cat > seeds/csv/products_panels.csv <<'EOF'
slug,type,brand,model,wattage,efficiency,tier,datasheet_url,error_codes,install_guides,compatibility,affiliate_links,region_recommendations
longi-lr5-610w,panel,Longi,LR5-72HPH-610W,610,21.2,Top,http://example.com/datasheet.pdf,"[]","{}", "{}", "{}", "{}"
jinko-570w,panel,Jinko,Tiger Neo 570W,570,21.0,Top,http://example.com/datasheet.pdf,"[]","{}", "{}", "{}", "{}"
EOF

cat > seeds/csv/products_inverters.csv <<'EOF'
slug,type,brand,model,efficiency,tier,datasheet_url,error_codes,install_guides,compatibility,affiliate_links,region_recommendations
huawei-sun2000-10ktl,inverter,Huawei,Sun2000-10KTL,98.5,Premium,http://example.com/manual.pdf,"[{""code"":""GridOverVoltage"",""description"":""Grid voltage too high"",""root_cause"":""Utility spike"",""resolution_steps"":[""Verify grid voltage"",""Wait until normalizes""],""severity"":""Major""}]","{""steps"":[""Mount inverter"",""Wire DC strings"",""Connect AC"",""Commission""]}", "{}", "{}", "{}"
goodwe-eh-10kw,inverter,GoodWe,EH-10kW,97.8,Premium,http://example.com/manual.pdf,"[{""code"":""PVIsolationLow"",""description"":""Low insulation resistance"",""root_cause"":""Cable damage"",""resolution_steps"":[""Inspect strings"",""Replace damaged cables"",""Re-test insulation""],""severity"":""Critical""}]","{""steps"":[""Mount"",""Wire"",""Commission""]}", "{}", "{}", "{}"
EOF

cat > seeds/csv/products_batteries.csv <<'EOF'
slug,type,brand,model,capacity_kwh,tier,datasheet_url,error_codes,install_guides,compatibility,affiliate_links,region_recommendations
pylontech-us3000c,battery,Pylontech,US3000C,3.5,Top,http://example.com/spec.pdf,"[{""code"":""BMSOverTemp"",""description"":""Battery over-temperature"",""root_cause"":""High ambient or heavy load"",""resolution_steps"":[""Improve ventilation"",""Reduce load"",""Allow cooldown""],""severity"":""Major""}]","{""steps"":[""Rack mount"",""DC connect"",""CAN link"",""Commission""]}", "{}", "{}", "{}"
EOF

# minimal app calc page + steps (stubs)
cat > app/calculator/page.tsx <<'EOF'
"use client";
import { useState } from "react";
import { ProgressBar } from "@/components/ProgressBar";
import StartMode from "./steps/StartMode";
import PropertyType from "./steps/PropertyType";
import RegionSelect from "./steps/RegionSelect";
import LoadEstimation from "./steps/LoadEstimation";
import SystemType from "./steps/SystemType";
import Equipment from "./steps/Equipment";
import StructureSelect from "./steps/StructureSelect";
import PreviewGate from "./steps/PreviewGate";

type Step = 1|2|3|4|5|6|7|8;

export default function CalculatorPage() {
  const [step, setStep] = useState<Step>(1);
  const [state, setState] = useState<any>({ mode: "quick", property: "residential", region: "pakistan" });
  const progress = [0, 12, 25, 37, 50, 62, 75, 88, 100][step];

  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <ProgressBar value={progress} />
      <div className="mt-6">
        {step === 1 && <StartMode state={state} setState={setState} next={() => setStep(2)} />}
        {step === 2 && <PropertyType state={state} setState={setState} next={() => setStep(3)} back={() => setStep(1)} />}
        {step === 3 && <RegionSelect state={state} setState={setState} next={() => setStep(4)} back={() => setStep(2)} />}
        {step === 4 && <LoadEstimation state={state} setState={setState} next={() => setStep(5)} back={() => setStep(3)} />}
        {step === 5 && <SystemType state={state} setState={setState} next={() => setStep(6)} back={() => setStep(4)} />}
        {step === 6 && <Equipment state={state} setState={setState} next={() => setStep(7)} back={() => setStep(5)} />}
        {step === 7 && <StructureSelect state={state} setState={setState} next={() => setStep(8)} back={() => setStep(6)} />}
        {step === 8 && <PreviewGate state={state} setState={setState} back={() => setStep(7)} />}
      </div>
    </section>
  );
}
EOF

# calculator step stubs (StartMode etc.)
cat > app/calculator/steps/StartMode.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { Tile } from "@/components/Tile";
import { NeonButton } from "@/components/NeonButton";

export default function StartMode({ state, setState, next }: any) {
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Choose start mode</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <Tile title="Quick estimate" description="5–7 smart questions" selected={state.mode==="quick"} onClick={() => setState({ ...state, mode: "quick" })} />
        <Tile title="Appliance-based" description="Accurate load by devices" selected={state.mode==="appliance"} onClick={() => setState({ ...state, mode: "appliance" })} />
        <Tile title="Advanced / Business" description="Peak demand, load factor" selected={state.mode==="business"} onClick={() => setState({ ...state, mode: "business" })} />
      </div>
      <div className="mt-6"><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/PropertyType.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { Tile } from "@/components/Tile";
import { NeonButton } from "@/components/NeonButton";

export default function PropertyType({ state, setState, next, back }: any) {
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Property type</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {["residential","commercial","industrial"].map(p => (
          <Tile key={p} title={p[0].toUpperCase()+p.slice(1)} selected={state.property===p} onClick={() => setState({ ...state, property: p })} />
        ))}
      </div>
      <div className="mt-6 flex gap-3"><NeonButton onClick={back}>Back</NeonButton><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/RegionSelect.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { Tile } from "@/components/Tile";
import { NeonButton } from "@/components/NeonButton";

const regions = ["pakistan","us","canada","uk","au","eu","me"];

export default function RegionSelect({ state, setState, next, back }: any) {
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Region</h2>
      <p className="text-[#8FA6C9]">Auto-detected: Pakistan (change below)</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {regions.map(slug => (
          <Tile key={slug} title={slug.toUpperCase()} selected={state.region===slug} onClick={() => setState({ ...state, region: slug })} />
        ))}
      </div>
      <div className="mt-6 flex gap-3"><NeonButton onClick={back}>Back</NeonButton><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/LoadEstimation.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { NeonButton } from "@/components/NeonButton";

export default function LoadEstimation({ state, setState, next, back }: any) {
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Load estimation</h2>
      <p className="text-[#8FA6C9]">Appliance cards / bill slider / business inputs (to implement with sliders and toggles)</p>
      <div className="mt-6 flex gap-3"><NeonButton onClick={back}>Back</NeonButton><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/SystemType.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { Tile } from "@/components/Tile";
import { NeonButton } from "@/components/NeonButton";

export default function SystemType({ state, setState, next, back }: any) {
  const types = ["on-grid","hybrid","off-grid"];
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">System type (AI-suggested)</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {types.map(t => (
          <Tile key={t} title={t.toUpperCase()} selected={state.systemType===t} onClick={() => setState({ ...state, systemType: t })} />
        ))}
      </div>
      <div className="mt-6 flex gap-3"><NeonButton onClick={back}>Back</NeonButton><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/Equipment.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { NeonButton } from "@/components/NeonButton";

export default function Equipment({ state, setState, next, back }: any) {
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Equipment selection</h2>
      <p className="text-[#8FA6C9]">Panels/Inverters/Batteries cards with “Recommended by SunHarbor” badges (to implement)</p>
      <div className="mt-6 flex gap-3"><NeonButton onClick={back}>Back</NeonButton><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/StructureSelect.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { Tile } from "@/components/Tile";
import { NeonButton } from "@/components/NeonButton";

export default function StructureSelect({ state, setState, next, back }: any) {
  const pk = state.region === "pakistan";
  const options = pk
    ? [
        { key: "ground_aluminum", label: "Ground Mounted – Aluminum", rate: "18 PKR/W" },
        { key: "elevated_ms_l3", label: "Elevated Structure – M.S (L3)", rate: "23 PKR/W" }
      ]
    : [
        { key: "ground_aluminum", label: "Ground Mounted – Aluminum", rate: "Estimated (local currency)" },
        { key: "elevated_ms_l3", label: "Elevated Structure – M.S (L3)", rate: "Estimated (local currency)" }
      ];
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Choose Solar Mounting Structure</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {options.map(o => (
          <Tile key={o.key} title={`${o.label} • ${o.rate}`} selected={state.structure===o.key} onClick={() => setState({ ...state, structure: o.key })} />
        ))}
      </div>
      <div className="mt-6 flex gap-3"><NeonButton onClick={back}>Back</NeonButton><NeonButton onClick={next}>Next</NeonButton></div>
    </GlassCard>
  );
}
EOF

cat > app/calculator/steps/PreviewGate.tsx <<'EOF'
"use client";
import { GlassCard } from "@/components/GlassCard";
import { LeadForm } from "@/components/LeadForm";

export default function PreviewGate({ state, setState, back }: any) {
  const handleSubmit = async (data: any) => {
    // TODO: POST to /api/lead then fetch /api/quote/final
    alert("Lead submitted. Full proposal will unlock.");
  };
  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-semibold">Your plan preview</h2>
      <p className="text-[#8FA6C9]">System size, estimated savings, system type</p>
      <div className="mt-6">
        <LeadForm onSubmit={handleSubmit} />
      </div>
      <div className="mt-6"><button onClick={back} className="text-[#8FA6C9] underline">Back</button></div>
    </GlassCard>
  );
}
EOF

# quote page
cat > app/quote/[id]/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { NeonButton } from "@/components/NeonButton";
import { AdSlot } from "@/components/AdSlot";

export default function QuotePage({ params }: { params: { id: string } }) {
  const quoteId = params.id;
  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <GlassCard className="p-6">
        <div className="flex justify-between">
          <h1 className="text-2xl font-semibold">SunHarbor Proposal</h1>
          <div className="text-sm text-[#8FA6C9]">Quote ID: {quoteId}</div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-5">
            <h3 className="font-semibold">System overview</h3>
            <p className="text-[#8FA6C9] mt-2">kW, annual generation, type, phase, grid interaction</p>
          </GlassCard>
          <GlassCard className="p-5">
            <h3 className="font-semibold">Solar Mounting Structure</h3>
            <p className="text-[#8FA6C9] mt-2">Type, material, cost/W, total, region note</p>
            <div className="mt-4 h-40 rounded-xl bg-[#10182A]" />
          </GlassCard>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {["Panels","Inverter","Batteries","Electrical & Labor"].map((t) => (
            <GlassCard className="p-5" key={t}><h3 className="font-semibold">{t}</h3><p className="text-[#8FA6C9]">Itemization</p></GlassCard>
          ))}
        </div>

        <GlassCard className="p-5 mt-6">
          <h3 className="font-semibold">Financial summary</h3>
          <p className="text-[#8FA6C9] mt-2">Total cost, cost/W, monthly savings, payback, ROI, lifetime savings</p>
          <div className="mt-4 flex gap-3">
            <NeonButton>Download PDF</NeonButton>
            <NeonButton>Share link</NeonButton>
            <NeonButton>Print</NeonButton>
          </div>
        </GlassCard>

        <AdSlot id="quote-below-roi" placement="results" />
      </GlassCard>
    </section>
  );
}
EOF

# roof page skeleton
cat > app/roof/page.tsx <<'EOF'
"use client";
import { useEffect, useRef } from "react";
import { GlassCard } from "@/components/GlassCard";
import { NeonButton } from "@/components/NeonButton";

export default function RoofPage() {
  const mapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // TODO: init MapLibre GL + Leaflet.Draw
  }, []);
  return (
    <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GlassCard className="p-6">
        <h2 className="text-2xl font-semibold">Roof tool</h2>
        <div ref={mapRef} className="mt-4 h-[400px] rounded-2xl bg-[#10182A]" />
      </GlassCard>
      <GlassCard className="p-6">
        <h3 className="font-semibold">Layout and settings</h3>
        <p className="text-[#8FA6C9] mt-2">Orientation cards, tilt, shading, obstructions, panel dims</p>
        <div className="mt-6"><a href="/calculator"><NeonButton size="lg">Send to Calculator</NeonButton></a></div>
      </GlassCard>
    </section>
  );
}
EOF

# simple products/news/other pages
cat > app/products/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";

export default function ProductsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {["Panels","Inverters","Batteries"].map(t => (
          <GlassCard key={t} className="p-6"><h3 className="font-semibold">{t}</h3><p className="text-[#8FA6C9] mt-2">Specs, error codes, install guides</p></GlassCard>
        ))}
      </div>
    </section>
  );
}
EOF

cat > app/products/[slug]/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";

export default function ProductDetail({ params }: { params: { slug: string } }) {
  const { slug } = params;
  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Product: {slug}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <GlassCard className="p-6"><h3 className="font-semibold">Specs</h3><p className="text-[#8FA6C9] mt-2">Wattage/Efficiency/Warranty</p></GlassCard>
        <GlassCard className="p-6"><h3 className="font-semibold">Datasheet</h3><p className="text-[#8FA6C9] mt-2">Links</p></GlassCard>
      </div>
      <GlassCard className="p-6 mt-6">
        <h3 className="font-semibold">Error codes & resolutions</h3>
        <p className="text-[#8FA6C9] mt-2">Filterable code list with causes and steps</p>
      </GlassCard>
    </section>
  );
}
EOF

cat > app/news/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";
import { AdSlot } from "@/components/AdSlot";

export default function NewsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Energy & Solar News</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {[...Array(9)].map((_, i) => (
          <GlassCard className="p-6" key={i}>
            <h3 className="font-semibold">Story title</h3>
            <p className="text-[#8FA6C9] mt-2">AI summary, sentiment, region chips</p>
          </GlassCard>
        ))}
      </div>
      <AdSlot id="news-mid-feed" placement="mid-content" />
    </section>
  );
}
EOF

cat > app/solutions/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";

export default function SolutionsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Solutions</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {["Residential","Commercial","Industrial","Net metering (PK)","Hybrid & Off-grid"].map(s => (
          <GlassCard className="p-6" key={s}><h3 className="font-semibold">{s}</h3><p className="text-[#8FA6C9] mt-2">Evergreen guides + calculator CTAs</p></GlassCard>
        ))}
      </div>
    </section>
  );
}
EOF

cat > app/projects/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";

export default function ProjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {[...Array(6)].map((_, i) => (
          <GlassCard className="p-6" key={i}>
            <h3 className="font-semibold">Case study #{i+1}</h3>
            <p className="text-[#8FA6C9] mt-2">Capacity, savings, payback, testimonial</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
EOF

cat > app/about/page.tsx <<'EOF'
import { GlassCard } from "@/components/GlassCard";

export default function AboutPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">About SunHarbor</h1>
      <GlassCard className="p-6 mt-6">
        <h3 className="font-semibold">Neutral intelligence layer</h3>
        <p className="text-[#8FA6C9] mt-2">Global-first, AI-powered guidance and trusted quotes.</p>
      </GlassCard>
    </section>
  );
}
EOF

cat > app/contact/page.tsx <<'EOF'
"use client";
import { GlassCard } from "@/components/GlassCard";
import { LeadForm } from "@/components/LeadForm";

export default function ContactPage() {
  const submit = async (data: any) => { alert("Lead submitted"); };
  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <GlassCard className="p-6 mt-6"><LeadForm onSubmit={submit} /></GlassCard>
    </section>
  );
}
EOF

# scripts/seed.ts (placeholder)
cat > scripts/seed.ts <<'EOF'
import { supabase } from "../lib/supabase";
console.log("Seed stub - import CSVs via Supabase UI or implement CSV import here.");
EOF

# public placeholders
mkdir -p public
cat > public/README_IMAGES.txt <<'EOF'
Place your logo files here:
- logo.png          (full logo, e.g., user image 3)
- logo-mark.png     (logo mark / icon, e.g., user image 4)

Add them before running the script if you want them committed by this process.
EOF

echo "Scaffold files created."

# Git init, commit, push
git init -b main
git add .
git commit -m "chore: initial SunHarbor OS v1 scaffold (stubs + seeds)"
git remote add origin "$REPO_URL"

echo "About to push to $REPO_URL on branch main. Press ENTER to continue (make sure repo exists and you have push access)."
read -r

git push -u origin main

# create branch v1-initial
git checkout -b v1-initial
git push -u origin v1-initial

echo "Push complete."
echo "Repository pushed to $REPO_URL (main) and branch v1-initial created."
echo "Next steps:"
echo "1) Copy your logo files into $ROOT/public/logo.png and $ROOT/public/logo-mark.png and push if you want them in repo."
echo "2) Open README_DEPLOY.md for deploy instructions."
EOF