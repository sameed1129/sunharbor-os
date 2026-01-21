# 🛠️ SUNHARBOR TECHNICAL IMPLEMENTATION GUIDE

## 🎯 OVERVIEW

This document outlines the technical implementation plan for SunHarbor, focusing specifically on the two core products: the Solar Calculator and the Roof Design Tool. These products will drive user engagement and lead generation.

## 🏗️ ARCHITECTURE STACK

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom glass-morphism theme
- **State Management**: Zustand
- **Forms**: React Hook Form
- **Animations**: Framer Motion

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **APIs**: Next.js API Routes

### Third-party Integrations
- **Maps**: Leaflet with OpenStreetMap
- **RSS Feeds**: RSS Parser
- **AI Processing**: Open-source/Native solutions (to avoid costs)
- **Analytics**: Google Analytics
- **Ads**: Google AdSense

## 🧮 SOLAR CALCULATOR IMPLEMENTATION

### Component Structure
```
app/calculator/
├── page.tsx
├── steps/
│   ├── RegionSelection.tsx
│   ├── PropertyType.tsx
│   ├── CalculationMode.tsx
│   ├── QuickSmartMode.tsx
│   ├── ApplianceMode.tsx
│   ├── SystemType.tsx
│   ├── EquipmentSelection.tsx
│   ├── StructureSelection.tsx
│   └── FinalQuote.tsx
├── components/
│   ├── ProgressBar.tsx
│   ├── Tile.tsx
│   ├── NeonButton.tsx
│   ├── GlassCard.tsx
│   └── LeadForm.tsx
└── hooks/
    ├── useCalculatorStore.ts
    └── useRegionLogic.ts
```

### Core Logic Implementation

#### 1. Calculator State Management (Zustand Store)
```typescript
interface CalculatorState {
  // Step tracking
  currentStep: number;
  totalSteps: number;
  
  // Region data
  region: Region | null;
  currency: string;
  voltage: number;
  frequency: number;
  
  // Property details
  propertyType: 'home' | 'shop' | 'office' | 'plaza' | 'factory' | 'warehouse' | 'farm';
  
  // Calculation mode
  calculationMode: 'quick' | 'appliance' | 'bill';
  
  // Quick mode data
  monthlyBillRange: string;
  backupNeed: boolean;
  roofSize: number;
  gridReliability: 'excellent' | 'good' | 'poor';
  expansionPlans: boolean;
  budgetComfort: 'low' | 'medium' | 'high';
  daytimeUsage: number;
  
  // Appliance mode data
  appliances: {
    ac: { count: number; hours: number };
    fans: { count: number; hours: number };
    lights: { count: number; hours: number };
    refrigerator: { count: number; hours: number };
    freezer: { count: number; hours: number };
    waterMotor: { count: number; hours: number };
    ups: { count: number; hours: number };
    computers: { count: number; hours: number };
    industrialMotors: { count: number; hours: number };
    machinery: { count: number; hours: number };
  };
  
  // System configuration
  systemType: 'on-grid' | 'hybrid' | 'off-grid';
  hasBattery: boolean;
  panels: Panel[];
  inverter: Inverter | null;
  batteries: Battery[];
  
  // Structure details
  structureType: 'ground_aluminum' | 'elevated_ms' | 'other';
  
  // Results
  systemSizeKw: number;
  estimatedSavings: number;
  costBreakdown: CostBreakdown;
  roi: ROI;
  
  // Methods
  nextStep: () => void;
  prevStep: () => void;
  updateRegion: (region: Region) => void;
  updatePropertyType: (type: string) => void;
  // ... other methods
}
```

#### 2. Load Calculation Logic
```typescript
// Apply diversity factors and peak load calculations
const calculateTotalLoad = (appliances: any, propertyType: string) => {
  let totalConnectedLoad = 0;
  let peakLoad = 0;
  
  // Apply appliance-specific factors
  Object.entries(appliances).forEach(([appliance, config]) => {
    const baseLoad = getApplianceWattage(appliance);
    const connectedLoad = baseLoad * config.count;
    totalConnectedLoad += connectedLoad;
    
    // Apply diversity factor based on appliance type and usage pattern
    const diversityFactor = getDiversityFactor(appliance, propertyType);
    peakLoad += connectedLoad * diversityFactor;
  });
  
  // Apply property-type specific adjustments
  const propertyFactor = getPropertyLoadFactor(propertyType);
  peakLoad *= propertyFactor;
  
  // Ensure realistic ranges based on property type
  const maxLoad = getMaxLoadForProperty(propertyType);
  peakLoad = Math.min(peakLoad, maxLoad);
  
  return { totalConnectedLoad, peakLoad };
};
```

#### 3. Equipment Selection Logic
```typescript
// Auto-select equipment based on system type and region
const selectEquipment = (systemType: string, region: Region, peakLoad: number) => {
  // Calculate minimum system size
  const minSystemSize = peakLoad / getSolarIrradiance(region) * 1.2; // 20% buffer
  
  // Select panels
  const panels = selectPanels(minSystemSize, region);
  
  // Select inverter based on system type
  let inverter;
  if (systemType === 'on-grid') {
    inverter = selectInverter('on-grid', panels.totalWattage);
  } else if (systemType === 'hybrid') {
    if (region.hasNetMetering) {
      inverter = selectInverter('hybrid-net-metering', panels.totalWattage);
    } else {
      inverter = selectInverter('hybrid-no-net', panels.totalWattage);
    }
  } else { // off-grid
    inverter = selectInverter('off-grid', panels.totalWattage);
  }
  
  // Select batteries if required
  const batteries = systemType !== 'on-grid' ? selectBatteries(peakLoad) : [];
  
  return { panels, inverter, batteries };
};
```

#### 4. Pricing Calculation
```typescript
// Calculate total system cost
const calculateSystemCost = (equipment: Equipment, structureType: string, region: Region) => {
  const panelCost = equipment.panels.count * equipment.panels.unitPrice;
  const inverterCost = equipment.inverter.unitPrice;
  const batteryCost = equipment.batteries.reduce((sum, b) => sum + (b.count * b.unitPrice), 0);
  
  // Structure costs based on region
  let structureCost = 0;
  if (region.slug === 'pakistan') {
    switch (structureType) {
      case 'ground_aluminum':
        structureCost = equipment.panels.totalWattage * 18; // 18 PKR/W
        break;
      case 'elevated_ms':
        structureCost = equipment.panels.totalWattage * 23; // 23 PKR/W
        break;
    }
  } else {
    // For other regions, provide informational estimates
    structureCost = estimateStructureCost(equipment.panels.totalWattage, region);
  }
  
  // Additional costs
  const electricalCost = (panelCost + inverterCost) * 0.15; // 15% of equipment cost
  const laborCost = structureCost * 0.10; // 10% of structure cost
  
  const subtotal = panelCost + inverterCost + batteryCost + structureCost + electricalCost + laborCost;
  const taxes = subtotal * region.taxRate;
  const total = subtotal + taxes;
  
  return {
    panelCost,
    inverterCost,
    batteryCost,
    structureCost,
    electricalCost,
    laborCost,
    taxes,
    total,
    perWatt: total / equipment.panels.totalWattage
  };
};
```

## 🏠 ROOF DESIGN TOOL IMPLEMENTATION

### Design Inspiration from Open Solar
The roof design tool will incorporate similar functionality to Open Solar with the following features:

#### Component Structure
```
app/roof-tool/
├── page.tsx
├── components/
│   ├── RoofCanvas.tsx
│   ├── RoofControls.tsx
│   ├── PanelPreview.tsx
│   ├── AngleViewSelector.tsx
│   └── StructureComparison.tsx
├── hooks/
│   ├── useRoofGeometry.ts
│   └── usePanelPlacement.ts
└── utils/
    ├── geometry.ts
    └── solarCalculations.ts
```

#### Core Features Implementation

##### 1. Interactive Roof Canvas
```typescript
// Using Leaflet with custom SVG overlay for roof design
const RoofCanvas = ({ onRoofChange }) => {
  const [roofDimensions, setRoofDimensions] = useState({
    length: 20, // meters
    width: 15,  // meters
    orientation: 0, // degrees from north
    tilt: 15 // degrees
  });
  
  const [shadingFactor, setShadingFactor] = useState(0.8); // 0-1 scale
  
  // Handle roof dimension changes
  const handleDimensionChange = (dimension, value) => {
    setRoofDimensions(prev => ({
      ...prev,
      [dimension]: parseFloat(value)
    }));
    
    onRoofChange(roofDimensions);
  };
  
  // Render roof visualization
  const renderRoofVisualization = () => {
    // Calculate optimal panel placement based on dimensions
    const panelLayout = calculatePanelLayout(roofDimensions, shadingFactor);
    
    return (
      <div className="relative w-full h-96 bg-slate-800 rounded-2xl overflow-hidden">
        {/* Roof visualization */}
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {/* Roof outline */}
          <rect x="50" y="50" width="300" height="200" fill="#4B5563" stroke="#9CA3AF" strokeWidth="2"/>
          
          {/* Panel placements */}
          {panelLayout.panels.map((panel, index) => (
            <rect 
              key={index}
              x={panel.x} 
              y={panel.y} 
              width={panel.width} 
              height={panel.height}
              fill="#1E40AF"
              stroke="#3B82F6"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>
    );
  };
  
  return (
    <div className="space-y-6">
      {renderRoofVisualization()}
      <RoofControls 
        dimensions={roofDimensions}
        onDimensionChange={handleDimensionChange}
        shadingFactor={shadingFactor}
        onShadingChange={setShadingFactor}
      />
    </div>
  );
};
```

##### 2. Panel Placement Algorithm
```typescript
const calculatePanelLayout = (roofDimensions, shadingFactor) => {
  // Standard panel dimensions (in meters)
  const panelLength = 2.0;  // ~6.5 feet
  const panelWidth = 1.0;   // ~3.2 feet
  
  // Calculate available area considering orientation and tilt
  const effectiveArea = roofDimensions.length * roofDimensions.width * shadingFactor;
  
  // Determine panel orientation based on roof orientation
  const isPortrait = roofDimensions.orientation % 180 !== 0;
  const panelEffectiveLength = isPortrait ? panelLength : panelWidth;
  const panelEffectiveWidth = isPortrait ? panelWidth : panelLength;
  
  // Calculate maximum possible panels
  const panelsAlongLength = Math.floor(roofDimensions.length / panelEffectiveLength);
  const panelsAlongWidth = Math.floor(roofDimensions.width / panelEffectiveWidth);
  
  const totalPanels = panelsAlongLength * panelsAlongWidth;
  
  // Calculate positions for each panel
  const panels = [];
  for (let i = 0; i < panelsAlongLength; i++) {
    for (let j = 0; j < panelsAlongWidth; j++) {
      panels.push({
        x: 60 + j * (panelEffectiveWidth * 15 + 5),
        y: 60 + i * (panelEffectiveLength * 15 + 5),
        width: panelEffectiveWidth * 15,
        height: panelEffectiveLength * 15,
        row: i,
        col: j
      });
    }
  }
  
  return {
    panels,
    totalPanels,
    totalWattage: totalPanels * 610, // Assuming 610W panels
    coverageRatio: (totalPanels * panelEffectiveLength * panelEffectiveWidth) / effectiveArea
  };
};
```

##### 3. Multiple View Angles
```typescript
const AngleViewSelector = ({ roofDimensions, panelLayout }) => {
  const [currentView, setCurrentView] = useState('top'); // 'top', 'side', 'angle'
  
  const renderView = () => {
    switch (currentView) {
      case 'top':
        return <TopView roofDimensions={roofDimensions} panelLayout={panelLayout} />;
      case 'side':
        return <SideView roofDimensions={roofDimensions} panelLayout={panelLayout} />;
      case 'angle':
        return <AngleView roofDimensions={roofDimensions} panelLayout={panelLayout} />;
      default:
        return <TopView roofDimensions={roofDimensions} panelLayout={panelLayout} />;
    }
  };
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {['top', 'side', 'angle'].map(view => (
          <button
            key={view}
            onClick={() => setCurrentView(view)}
            className={`px-4 py-2 rounded-lg ${
              currentView === view 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-700 text-slate-200'
            }`}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)} View
          </button>
        ))}
      </div>
      <div className="h-80">
        {renderView()}
      </div>
    </div>
  );
};
```

## 📊 DATA FLOW & INTEGRATION

### API Structure
```
api/
├── calculator/
│   ├── start/route.ts
│   ├── region/[slug]/route.ts
│   ├── validate-appliances/route.ts
│   ├── recommend-equipment/route.ts
│   ├── calculate-costs/route.ts
│   └── generate-quote/route.ts
├── roof/
│   ├── analyze/route.ts
│   ├── optimize-layout/route.ts
│   └── estimate-production/route.ts
├── products/
│   ├── list/route.ts
│   ├── [category]/[slug]/route.ts
│   └── compare/route.ts
├── regions/
│   ├── list/route.ts
│   └── [slug]/route.ts
├── news/
│   ├── feed/route.ts
│   └── latest/route.ts
└── leads/
    ├── create/route.ts
    └── qualify/route.ts
```

### Database Schema (Supabase)
```sql
-- Regions table
create table regions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  country_code text not null,
  currency_code text not null,
  currency_symbol text,
  voltage int default 230,
  frequency int default 50,
  phases_supported int default 1,
  pricing_model text check (pricing_model in ('fixed','estimated')),
  structure_rates jsonb, -- { ground_aluminum_per_watt: 18, elevated_ms_per_watt: 23 }
  net_metering_rules jsonb,
  solar_irradiance_avg numeric,
  created_at timestamp with time zone default now()
);

-- Appliances table
create table appliances (
  id uuid primary key default gen_random_uuid(),
  category text not null, -- 'ac', 'fan', 'light', etc.
  preset_wattage int not null,
  hours_min int default 0,
  hours_max int default 24,
  notes text,
  regional_variants jsonb, -- { pakistan: { adjustment_factor: 1.1 }, us: { adjustment_factor: 0.9 } }
  diversity_factor numeric default 1.0,
  created_at timestamp with time zone default now()
);

-- Products table
create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  type text not null, -- 'panel', 'inverter', 'battery', 'charge_controller', etc.
  brand text not null,
  model text not null,
  wattage int,
  efficiency numeric,
  capacity_kwh numeric,
  tier text check (tier in ('entry', 'mid', 'premium')),
  price_per_unit numeric,
  warranty_years int,
  datasheet_url text,
  error_codes jsonb,
  install_guides jsonb,
  compatibility jsonb,
  affiliate_links jsonb,
  region_availability jsonb,
  created_at timestamp with time zone default now()
);

-- Leads table
create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  city text,
  country text,
  timeline text, -- 'immediate', '1-3 months', '3-6 months', 'researching'
  calculator_data jsonb, -- Store the calculator inputs
  quote_value numeric, -- Estimated system value
  status text default 'new' check (status in ('new', 'contacted', 'qualified', 'converted')),
  source text, -- 'calculator', 'roof-tool', 'contact-page'
  created_at timestamp with time zone default now()
);

-- Quotes table
create table quotes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id),
  system_specifications jsonb, -- { panels_count, inverter_model, battery_config, etc. }
  cost_breakdown jsonb, -- { panel_cost, inverter_cost, structure_cost, etc. }
  roi_calculations jsonb, -- { payback_period, 25_year_savings, etc. }
  created_at timestamp with time zone default now()
);
```

## 🔌 FREE API INTEGRATIONS

### Solar Irradiance Data
- **API**: PVGIS (Photovoltaic Geographical Information System)
- **Endpoint**: `https://re.jrc.ec.europa.eu/api/v5_2/seriescalc`
- **Usage**: Get solar irradiance data by coordinates

### Geographic Data
- **API**: Nominatim (OpenStreetMap)
- **Endpoint**: `https://nominatim.openstreetmap.org/search`
- **Usage**: Convert addresses to coordinates for region detection

### Weather Data
- **API**: Open-Meteo
- **Endpoint**: `https://api.open-meteo.com/v1/forecast`
- **Usage**: Get historical weather data for solar calculations

### News Aggregation
- **Source**: RSS feeds from renewable energy publications
- **Processing**: Server-side parsing and AI summarization
- **Storage**: Cached in Supabase for performance

## 🎨 UI/UX DESIGN SPECIFICATIONS

### Color Palette (from provided images)
- **Primary Background**: Deep navy (#0B1220)
- **Secondary Background**: Dark blue-gray (#142037)
- **Text Primary**: Light blue-white (#E4F1FF)
- **Text Secondary**: Muted blue (#8FA6C9)
- **Accent/Neon**: Bright blue (#2BD2FF)
- **Action Blue**: Medium blue (#0077FF)
- **Glass Effect**: Semi-transparent blue (#142037 with opacity)

### Typography
- **Primary Font**: Inter or similar modern sans-serif
- **Headings**: Bold weights for hierarchy
- **Body Text**: Regular weights for readability
- **Code/UI**: Mono-spaced for technical elements

### Component Library
- **Glass Cards**: Frosted glass effect with borders
- **Neon Buttons**: Glowing effect for primary actions
- **Tiles**: Selection cards for options
- **Progress Bars**: Gradient-filled indicators
- **Modals**: Glass-morphism overlays

## 📱 MOBILE RESPONSIVENESS

### Breakpoints
- **Mobile**: Up to 768px
- **Tablet**: 768px to 1024px
- **Desktop**: 1024px and above

### Mobile-First Considerations
- Touch-friendly button sizes (min 44px)
- Swipe gestures for step navigation
- Collapsible sections for complex forms
- Optimized input fields for mobile keyboards
- Fast loading times for slower connections

## 🔒 SECURITY MEASURES

### Data Protection
- Input validation and sanitization
- Rate limiting for API endpoints
- Secure environment variable handling
- SQL injection prevention with Supabase
- XSS protection with proper escaping

### Privacy Compliance
- GDPR-compliant data handling
- Clear privacy policy implementation
- Cookie consent management
- Data retention policies
- Secure lead data processing

## 🚀 PERFORMANCE OPTIMIZATION

### Loading Strategies
- Code splitting for calculator steps
- Lazy loading for news content
- Image optimization with WebP format
- CDN for static assets
- Database query optimization

### Caching
- API response caching
- Component memoization
- Browser caching headers
- Service worker implementation
- Database query result caching

## 🧪 TESTING STRATEGY

### Unit Tests
- Calculator logic validation
- Load calculation algorithms
- Equipment selection rules
- Pricing calculations
- Form validation

### Integration Tests
- API endpoint functionality
- Database operations
- Third-party API integrations
- User flow completion
- Lead generation process

### End-to-End Tests
- Complete calculator workflow
- Roof tool functionality
- Lead submission process
- Page navigation
- Cross-browser compatibility

## 📈 ANALYTICS & TRACKING

### Key Metrics
- Calculator completion rate
- Lead generation conversion
- Page load times
- User engagement in tools
- Bounce rates by entry page

### Tracking Implementation
- Google Analytics 4
- Custom event tracking
- User flow analysis
- A/B testing framework
- Heatmap integration

## 🔄 MAINTENANCE & UPDATES

### Automated Processes
- Daily news feed updates
- Weekly performance reports
- Monthly database cleanup
- Quarterly content audits
- Annual security reviews

### Monitoring
- Uptime monitoring
- Performance alerts
- Error tracking
- Database health checks
- API rate limit monitoring

---

This technical implementation ensures that both the Solar Calculator and Roof Design Tool are built with scalability, performance, and user experience as priorities, while maintaining the premium design aesthetic and functionality required for SunHarbor's success.