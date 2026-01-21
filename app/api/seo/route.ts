import { NextRequest, NextResponse } from 'next/server';

// Mock data for SEO elements
const mockSeoData = [
  {
    id: 1,
    pagePath: '/',
    title: 'SunHarbor - The World\'s Most Advanced Renewable Energy Intelligence Platform',
    description: 'Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.',
    keywords: ['solar energy', 'renewable energy', 'solar calculator', 'solar installation'],
    canonicalUrl: 'https://sunharbor.energy/',
    ogTitle: 'SunHarbor - The World\'s Most Advanced Renewable Energy Intelligence Platform',
    ogDescription: 'Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.',
    ogImage: 'https://sunharbor.energy/og-image.jpg',
    ogUrl: 'https://sunharbor.energy/',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'SunHarbor - The World\'s Most Advanced Renewable Energy Intelligence Platform',
    twitterDescription: 'Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.',
    twitterImage: 'https://sunharbor.energy/twitter-image.jpg',
    schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "SunHarbor",
      "description": "The World's Most Advanced Renewable Energy Intelligence Platform",
      "url": "https://sunharbor.energy",
      "logo": "https://sunharbor.energy/logo.png",
      "sameAs": [
        "https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr",
        "https://instagram.com/sunharbor.energy",
        "https://www.linkedin.com/company/109394659/admin/dashboard/"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+92-335-390-3791",
        "contactType": "customer service",
        "areaServed": "Worldwide",
        "availableLanguage": "English"
      }
    },
    isIndexed: true,
    lastIndexedAt: '2026-01-15T10:00:00Z',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 2,
    pagePath: '/calculator',
    title: 'Solar Calculator - SunHarbor Renewable Energy Intelligence',
    description: 'Calculate your solar potential, system size, costs, and ROI with our advanced solar calculator.',
    keywords: ['solar calculator', 'solar potential', 'roi calculator', 'solar estimation'],
    canonicalUrl: 'https://sunharbor.energy/calculator',
    ogTitle: 'Solar Calculator - SunHarbor Renewable Energy Intelligence',
    ogDescription: 'Calculate your solar potential, system size, costs, and ROI with our advanced solar calculator.',
    ogImage: 'https://sunharbor.energy/images/calculator-og.jpg',
    ogUrl: 'https://sunharbor.energy/calculator',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Solar Calculator - SunHarbor Renewable Energy Intelligence',
    twitterDescription: 'Calculate your solar potential, system size, costs, and ROI with our advanced solar calculator.',
    twitterImage: 'https://sunharbor.energy/images/calculator-twitter.jpg',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Solar Calculator",
      "description": "Calculate your solar potential, system size, costs, and ROI with our advanced solar calculator.",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    },
    isIndexed: true,
    lastIndexedAt: '2026-01-14T14:30:00Z',
    createdAt: '2025-02-20T14:30:00Z',
    updatedAt: '2026-01-14T14:30:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const pagePath = searchParams.get('pagePath');
    const isIndexed = searchParams.get('isIndexed');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    let filteredSeoData = mockSeoData;

    if (pagePath) {
      filteredSeoData = filteredSeoData.filter(seo => seo.pagePath === pagePath);
    }

    if (isIndexed !== null) {
      const indexedStatus = isIndexed === 'true';
      filteredSeoData = filteredSeoData.filter(seo => seo.isIndexed === indexedStatus);
    }

    // Sort by last indexed date (most recent first)
    filteredSeoData.sort((a, b) => new Date(b.lastIndexedAt).getTime() - new Date(a.lastIndexedAt).getTime());

    // Apply pagination
    const paginatedSeoData = filteredSeoData.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedSeoData,
      count: filteredSeoData.length,
      total: mockSeoData.length
    });
  } catch (error) {
    console.error('SEO API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch SEO data'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new SEO entry to mock database
    const newSeoEntry = {
      id: mockSeoData.length + 1,
      ...body,
      isIndexed: false,
      lastIndexedAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockSeoData.push(newSeoEntry);
    
    return NextResponse.json({
      success: true,
      data: newSeoEntry
    });
  } catch (error) {
    console.error('Add SEO data error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add SEO data'
    }, { status: 500 });
  }
}