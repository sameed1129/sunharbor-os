import { NextRequest, NextResponse } from 'next/server';

// Mock data for ad placements
const mockAds = [
  {
    id: 1,
    name: 'Homepage Header Ad',
    placementLocation: 'header',
    adType: 'google_adsense',
    adCode: '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456" crossorigin="anonymous"></script>',
    isActive: true,
    priority: 1,
    impressionsCount: 12500,
    clicksCount: 42,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2026-01-10T14:30:00Z'
  },
  {
    id: 2,
    name: 'Calculator Sidebar Ad',
    placementLocation: 'sidebar',
    adType: 'affiliate',
    adCode: '<a href="https://affiliate.example.com/tracking-link" target="_blank"><img src="https://example.com/affiliate-banner.jpg" /></a>',
    isActive: true,
    priority: 2,
    impressionsCount: 8700,
    clicksCount: 31,
    createdAt: '2025-03-22T09:15:00Z',
    updatedAt: '2026-01-08T11:20:00Z'
  },
  {
    id: 3,
    name: 'News Footer Ad',
    placementLocation: 'footer',
    adType: 'promoted',
    adCode: '<div class="promoted-content">Promoted: Premium Solar Equipment</div>',
    isActive: true,
    priority: 3,
    impressionsCount: 15600,
    clicksCount: 18,
    createdAt: '2025-05-10T14:45:00Z',
    updatedAt: '2026-01-05T16:15:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const placementLocation = searchParams.get('placementLocation');
    const adType = searchParams.get('adType');
    const isActive = searchParams.get('isActive');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    let filteredAds = mockAds;

    if (placementLocation) {
      filteredAds = filteredAds.filter(ad => ad.placementLocation === placementLocation);
    }

    if (adType) {
      filteredAds = filteredAds.filter(ad => ad.adType === adType);
    }

    if (isActive !== null) {
      const activeStatus = isActive === 'true';
      filteredAds = filteredAds.filter(ad => ad.isActive === activeStatus);
    }

    // Sort by priority (lower numbers are higher priority)
    filteredAds.sort((a, b) => a.priority - b.priority);

    // Apply pagination
    const paginatedAds = filteredAds.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedAds,
      count: filteredAds.length,
      total: mockAds.length
    });
  } catch (error) {
    console.error('Ads API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch ads'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new ad to mock database
    const newAd = {
      id: mockAds.length + 1,
      ...body,
      impressionsCount: 0,
      clicksCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockAds.push(newAd);
    
    return NextResponse.json({
      success: true,
      data: newAd
    });
  } catch (error) {
    console.error('Add ad error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add ad'
    }, { status: 500 });
  }
}