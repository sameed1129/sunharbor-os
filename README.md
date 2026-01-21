# 🌞 SUNHARBOR — Global Solar Intelligence & Monetization Platform

Welcome to SunHarbor, the world's most trusted solar decision platform! This project combines a professional-grade solar calculator, global renewable energy intelligence, product knowledge base, lead-generation engine, and future SaaS tools for EPCs and installers.

## 🎯 Project Vision

SunHarbor is designed to become the world's most trusted solar decision platform, helping users understand solar correctly, providing accurate system sizing, generating high-quality leads, and monetizing traffic ethically and aggressively while scaling globally.

## 🏗️ Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom glass-morphism design
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **APIs**: REST APIs with free services
- **Maps**: Leaflet with OpenStreetMap integration
- **AI**: Used for content summarization and recommendations
- **Analytics**: Google AdSense integration

## 📁 Project Structure

```
sunharbor-os/
├── app/                    # Next.js app router pages
│   ├── calculator/         # Solar calculator wizard
│   ├── roof/              # Roof design tool
│   ├── products/          # Product information hub
│   ├── projects/          # Project showcase
│   ├── news/              # News center with RSS feeds
│   ├── solutions/         # Solutions pages
│   ├── about/             # About page
│   ├── contact/           # Contact form
│   └── ...                # Other pages
├── components/            # Reusable UI components
├── lib/                   # Utility functions and libraries
├── api/                   # API routes
├── seeds/                 # Database seeding files
├── public/                # Static assets
└── styles/                # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Vercel account (for deployment)
- Supabase project (for database)

### Local Development

1. Clone the repository
```bash
git clone https://github.com/sameed1129/sunharbor-os.git
cd sunharbor-os
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

4. Fill in your environment variables:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Run the development server
```bash
npm run dev
```

6. Visit `http://localhost:3000` in your browser

## 🎨 Design Principles

- **Clean Corporate Style**: Inspired by Apple/Tesla design language
- **Premium but Approachable**: Professional look with user-friendly interface
- **Trust-Driven**: Focused on credibility and reliability
- **Engineering-Focused**: Technical accuracy and precision
- **Minimal Design**: Clean, subtle depth with cards and soft shadows
- **Mobile-First**: Responsive design optimized for all devices

## 📊 Key Features

### Solar Calculator (Star Product)
- Interactive step-by-step wizard
- Multiple calculation modes (Quick Smart Estimate, Appliance-based, Bill-based)
- Regional pricing and specifications
- Lead generation through gated results
- PDF quote generation

### Roof Design Tool
- Manual roof size input
- Orientation and tilt configuration
- Shading factor assessment
- Panel layout visualization
- Structure comparison visuals

### News Center
- Automated RSS feed ingestion
- AI-powered content summarization
- Hourly update cycle
- Original source attribution

### Product Hub
- Comprehensive product database
- Specifications and warranties
- Error codes and solutions
- Installation guides
- Affiliate integration

## 🗂️ Database Schema

The application uses a PostgreSQL database via Supabase with the following main tables:
- `regions` - Geographic and pricing information
- `appliances` - Load calculation presets
- `products` - Equipment catalog
- `leads` - Generated leads
- `quotes` - System proposals
- `news_articles` - Processed news content
- `ai_cache` - Cached AI responses

## 📈 SEO & Performance

- Every page is SEO-optimized
- Schema markup implementation
- Dynamic meta titles and descriptions
- FAQ schema integration
- Clean URL structures
- Optimized images and assets
- Fast loading times

## 💰 Monetization Strategy

- Google AdSense integration
- High-quality solar lead generation
- Affiliate product partnerships
- Future white-label calculator licensing
- SaaS subscriptions for EPCs/installers

## 🌍 Global Coverage

Starting with Pakistan market logic but designed for international expansion:
- Multi-region support
- Currency conversion
- Local pricing models
- Regulatory compliance information
- Regional equipment availability

## 🤖 AI Integration

AI is strategically used for:
- News content summarization
- Product explanations
- Calculator guidance
- Recommendations

AI is NOT used for:
- Load calculations
- Pricing math
- System sizing logic
- Critical decision-making

## 🚧 Roadmap

### Phase 1 (Current)
- Complete solar calculator
- Basic roof design tool
- News aggregation
- Product database
- Lead generation

### Phase 2 (Future)
- White-label calculator solution
- EPC SaaS subscriptions
- Advanced 3D roof modeling
- Installer dashboards
- Community discussion forums

### Phase 3 (Long-term)
- Investor tools
- Data monetization
- International pricing engines
- Advanced analytics dashboard

## 📄 Documentation

For complete technical and business specifications, please refer to the [SUNHARBOR_MASTER_PLAN.md](./SUNHARBOR_MASTER_PLAN.md) file.

## 🤝 Contributing

We welcome contributions to SunHarbor! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📞 Contact Information

- 📞 Call: +92-335-3903791
- 💬 WhatsApp: https://wa.me/923039240414 
- 📘 Facebook: https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr
- 📸 Instagram: https://instagram.com/sunharbor.energy 
- 💼 LinkedIn: https://www.linkedin.com/company/109394659/admin/dashboard/ 
- 🌐 Website: https://thesunharbor.com 
- ✉️ Email: info@thesunharbor.com

---

*Built with ❤️ for a sustainable future*