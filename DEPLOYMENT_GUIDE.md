# SunHarbor Deployment Guide

## Overview
This guide provides instructions for deploying the SunHarbor renewable energy intelligence platform to production.

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git version control
- Vercel account (for frontend hosting)
- Supabase account (for database hosting)
- Google AdSense account (for monetization)
- Domain name registered

## Local Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/sunharbor.git
cd sunharbor
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Set Up Environment Variables
Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Google AdSense (Optional)
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=your_adsense_publisher_id

# Other API Keys (if needed)
NEWS_API_KEY=your_news_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://sunharbor.energy
NEXT_PUBLIC_SITE_NAME="SunHarbor"
```

### 4. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

The development server will start on http://localhost:3000

## Database Setup with Supabase

### 1. Create Supabase Project
- Go to https://supabase.io
- Create a new project
- Note your Project URL and API keys

### 2. Set Up Database Schema
Run the SQL commands from `database-schema.md` in your Supabase SQL editor:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and paste the schema definitions from the database-schema.md file
4. Execute each table creation statement

### 3. Configure Row Level Security (RLS)
For sensitive tables, enable RLS:

```sql
-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Enable RLS on leads table
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own leads" ON leads
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own leads" ON leads
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## RSS & AI Pipeline Setup

### 1. Cron Job for RSS Ingestion
Set up a cron job to periodically fetch RSS feeds:

```javascript
// lib/rss-fetcher.js
import Parser from 'rss-parser';

const parser = new Parser();

export async function fetchRssFeeds() {
  const feeds = [
    'https://renewableenergyworld.com/feed',
    'https://www.greentechmedia.com/feed',
    'https://www.energy.gov/eere/solar/solar-energy-feed'
  ];
  
  for (const feedUrl of feeds) {
    try {
      const feed = await parser.parseURL(feedUrl);
      for (const item of feed.items) {
        // Process and store the article
        await processArticle(item);
      }
    } catch (error) {
      console.error(`Error fetching feed ${feedUrl}:`, error);
    }
  }
}

async function processArticle(item) {
  // Normalize, deduplicate, and save to database
  // Implementation depends on your specific requirements
}
```

### 2. Schedule the Cron Job
Using a service like Vercel Cron Jobs or a dedicated scheduler:

```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron/rss-fetch",
      "schedule": "0 */6 * * *"  // Every 6 hours
    }
  ]
}
```

## Google AdSense Integration

### 1. Create AdSense Account
- Sign up at https://www.google.com/adsense/
- Get approval for your domain
- Note your publisher ID (ca-pub-XXXXXXXXXX)

### 2. Add AdSense Code
The AdSense code is already included in the ad placements API. Update the ad code in the database:

```sql
UPDATE ad_placements SET ad_code = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossorigin="anonymous"></script>' WHERE ad_type = 'google_adsense';
```

## Social Links Integration

All social links are already configured in the footer and contact sections according to the requirements:
- Phone: +92-335-390-3791
- WhatsApp: https://wa.me/923039240414
- Facebook: https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr
- Instagram: https://instagram.com/sunharbor.energy
- LinkedIn: https://www.linkedin.com/company/109394659/admin/dashboard/

## SEO Configuration

### 1. Sitemap Generation
Create a dynamic sitemap at `/sitemap.xml`:

```javascript
// app/sitemap.ts
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://sunharbor.energy',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://sunharbor.energy/calculator',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Add more pages as needed
  ]
}
```

### 2. Robots.txt
Create `/public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /private/

Sitemap: https://sunharbor.energy/sitemap.xml
```

## Backlink System

### 1. Directory Submission Engine
The backlink system is implemented in the `/api/backlinks` endpoint. You can submit new backlinks programmatically:

```javascript
// Submit a new backlink
fetch('/api/backlinks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sourceUrl: 'https://example.com',
    targetUrl: 'https://sunharbor.energy',
    anchorText: 'solar energy platform',
    domainAuthority: 75
  })
});
```

### 2. Backlink Tracking
Monitor your backlink profile using the API:

```javascript
// Get all active backlinks
fetch('/api/backlinks?linkStatus=active&domainAuthorityMin=50')
  .then(res => res.json())
  .then(data => console.log(data));
```

## Monetization Setup

### 1. Google AdSense Ads
Configure ad placements in the database:

```sql
INSERT INTO ad_placements (name, placement_location, ad_type, ad_code, is_active, priority) VALUES
('Homepage Header', 'header', 'google_adsense', '<your_adsense_code>', true, 1),
('Calculator Sidebar', 'sidebar', 'google_adsense', '<your_adsense_code>', true, 2);
```

### 2. Affiliate Links
Add affiliate links for products:

```sql
INSERT INTO affiliate_links (product_id, retailer, affiliate_url, commission_rate, is_active) VALUES
('product-uuid', 'Amazon', 'https://amazon-affiliate-link', 5.0, true);
```

## Production Deployment

### 1. Build the Application
```bash
npm run build
```

### 2. Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### 3. Environment Variables in Production
Set these environment variables in your Vercel project settings:

```
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=your_production_adsense_id
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Monitoring & Scaling

### 1. Analytics
- Integrate Google Analytics 4
- Set up custom events for calculator usage, lead generation, etc.

### 2. Performance Monitoring
- Monitor LCP, FID, CLS scores
- Target Lighthouse score of 90+ across all metrics

### 3. Scaling Considerations
- Implement caching strategies
- Use CDN for static assets
- Optimize database queries with proper indexing
- Set up auto-scaling based on traffic

## Maintenance Tasks

### 1. Regular Updates
- Update dependencies regularly
- Refresh SSL certificates
- Update content and news regularly

### 2. Database Maintenance
- Clean up old logs
- Archive old data
- Update search indexes

### 3. SEO Maintenance
- Monitor backlink profile
- Update meta descriptions
- Add new content regularly
- Track rankings and adjust strategy

## Troubleshooting

### Common Issues
1. **Database Connection Errors**: Check Supabase credentials and network connectivity
2. **AdSense Not Loading**: Verify AdSense approval status and ad code implementation
3. **Slow Page Loads**: Check image optimization and implement lazy loading
4. **API Rate Limits**: Implement caching and request throttling

### Logs and Debugging
- Check Vercel logs for runtime errors
- Monitor database performance
- Use browser dev tools for frontend issues